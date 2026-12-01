import { db, mutation, query, sql, ToolError } from "@indent-com/nexus-sdk";
import { anchor, book, claude, feedbackOnly, gradable, viewer } from "./book";

const MODEL = "claude-opus-5-5";

export type Verdict = "correct" | "partial" | "incorrect";

export interface Attempt {
  id: number;
  answer: string;
  verdict: Verdict | null;
  feedback: string;
  missing: string;
  reference: number;
  created_at: string;
}

/** The viewer's attempts at one exercise or project, newest first. */
export const attempts = query(async (input: { exercise: string }, { auth }): Promise<Attempt[]> => {
  const [{ rows }] = await db.execute(sql<Attempt>`
    SELECT id, answer, verdict, feedback, missing, reference, created_at FROM attempts
    WHERE viewer = ${viewer(auth)} AND exercise = ${input.exercise} ORDER BY id DESC`);
  return rows;
});

export interface Progress {
  /** Each attempted exercise's latest verdict; "feedback" when it gets feedback only. */
  latest: { exercise: string; file: string; verdict: Verdict | "feedback" }[];
  /** Exercises with a verdict (not ★ explore) in each file. */
  totals: Record<string, number>;
}

export const progress = query(async (_: {}, { auth }): Promise<Progress> => {
  const [{ rows }] = await db.execute(sql<{ exercise: string; file: string; verdict: Verdict | null }>`
    SELECT exercise, file, verdict FROM attempts a
    WHERE viewer = ${viewer(auth)}
      AND id = (SELECT max(id) FROM attempts b WHERE b.viewer = a.viewer AND b.exercise = a.exercise)`);
  const totals: Record<string, number> = {};
  for (const b of Object.values(book.blocks))
    if (b.kind === "exercise" && !feedbackOnly(b)) totals[b.file] = (totals[b.file] ?? 0) + 1;
  return {
    latest: rows.map((r) => ({ exercise: r.exercise, file: r.file, verdict: r.verdict ?? "feedback" })),
    totals,
  };
});

const VERDICTS: Record<string, Verdict> = {
  correct: "correct",
  "partly correct": "partial",
  incorrect: "incorrect",
};

function prompt(id: string, explore: boolean, reference: boolean): string {
  return [
    `You grade a reader's answer to an exercise from the book "${book.title}: ${book.subtitle}". ` +
      `Read the exercise, the section it comes from (which shows what the reader may assume), ` +
      (reference ? `the reference solution and the grading rubric, ` : "") +
      `and the answer, and check every step of the answer yourself.`,
    explore
      ? `This exercise is open-ended exploration, so it gets feedback only: set "verdict" to null.`
      : `Verdicts:\n` +
        `- "correct": complete and valid. Slips in notation that don't affect the argument are fine. ` +
        `A different method from the reference is fine.\n` +
        `- "partly correct": the right idea or real progress, but a step is missing, unjustified ` +
        `or wrong.\n` +
        `- "incorrect": wrong, or no real progress.`,
    `Address the reader as "you". Write Markdown with TeX in $…$ and $$…$$. Name each gap or ` +
      `error precisely enough to act on, but don't fill it: the reader wants to finish the ` +
      `proof themselves, so never write out the missing argument or the solution.`,
    `Reply with only a JSON object:\n` +
      `{"verdict": ${explore ? "null" : `"correct" | "partly correct" | "incorrect"`}, ` +
      `"feedback": "2 to 6 sentences: what is right and what is wrong", ` +
      `"missing": "a Markdown list naming what a complete answer still needs, or an empty string"}`,
    `Exercise ${id}:`,
  ].join("\n\n");
}

/** Grades an answer to an exercise or project, stores the attempt, and returns it. */
export const submit = mutation(
  async (input: { exercise: string; answer: string }, { auth }): Promise<Attempt> => {
    const me = viewer(auth);
    const answer = input.answer.trim();
    if (answer === "") throw new ToolError("invalid_arguments", "Write an answer first");
    const a = anchor(input.exercise);
    if (!gradable(a.block)) throw new ToolError("invalid_arguments", `${a.label} is not an exercise`);
    const explore = feedbackOnly(a.block!);
    const ref = book.solutions[a.id];
    const context = [
      `<exercise>\n${a.block!.source}\n</exercise>`,
      `<section>\n${a.section.text}\n</section>`,
      ref && `<reference_solution>\n${ref.solution}\n</reference_solution>`,
      ref && `<rubric>\n${ref.rubric}\n</rubric>`,
      `<answer>\n${answer}\n</answer>`,
    ];
    const text = await claude({
      model: MODEL,
      system: prompt(a.label, explore, !!ref),
      messages: [{ role: "user", content: context.filter(Boolean).join("\n\n") }],
      maxTokens: 8000,
      effort: "medium",
    });
    let graded: { verdict: string | null; feedback: string; missing: string };
    try {
      graded = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
    } catch {
      console.log(`grade ${a.id}: unparsable reply ${text.slice(0, 300)}`);
      throw new ToolError("model_failed", "The grader's reply wasn't readable; submit again", {
        retryable: true,
      });
    }
    const verdict = explore ? null : (VERDICTS[graded.verdict ?? ""] ?? null);
    if (!explore && !verdict) throw new ToolError("model_failed", "The grader gave no verdict; submit again");
    const [{ rows }] = await db.execute(sql<Attempt>`
      INSERT INTO attempts (viewer, exercise, file, answer, verdict, feedback, missing, reference, created_at)
      VALUES (${me}, ${a.id}, ${a.file}, ${answer}, ${verdict}, ${graded.feedback ?? ""},
        ${graded.missing ?? ""}, ${ref ? 1 : 0}, ${new Date().toISOString()})
      RETURNING id, answer, verdict, feedback, missing, reference, created_at`);
    return rows[0]!;
  },
);
