import { db, mutation, query, sql, ToolError } from "@indent-com/nexus-sdk";
import { anchor, book, claude, gradable, viewer, type Message } from "./book";

const MODEL = "claude-sonnet-5-5";

export interface Turn {
  id: number;
  role: "user" | "assistant";
  body: string;
  created_at: string;
}

/** The viewer's discussion of one block or section, oldest first. */
export const thread = query(async (input: { anchor: string }, { auth }): Promise<Turn[]> => {
  const [{ rows }] = await db.execute(sql<Turn>`
    SELECT id, role, body, created_at FROM messages
    WHERE viewer = ${viewer(auth)} AND anchor = ${input.anchor} ORDER BY id`);
  return rows;
});

function system(id: string, notes: string[]): string {
  const a = anchor(id);
  const where = a.block
    ? `${a.block.label}${a.block.title ? ` (${a.block.title})` : ""}, in ${a.section.label} ${a.section.title}`
    : `${a.section.label} ${a.section.title}`;
  const parts = [
    `You are discussing the book "${book.title}: ${book.subtitle}" with one of its readers, ` +
      `who is reading ${where}. Answer their questions about it as a patient, exact ` +
      `mathematician would: short, direct, and correct, using the book's own notation and ` +
      `numbering. Write Markdown, with TeX in $…$ and $$…$$ (never \\( \\) or \\[ \\]).`,
  ];
  if (gradable(a.block)) {
    parts.push(
      `This is an exercise. Never give away its solution, or the idea that cracks it, unless the ` +
        `reader explicitly asks for the solution (such as "show me the solution" or "just tell me ` +
        `the answer"). Until then, help with hints, the lightest first, stronger only when they ` +
        `ask for more, and by checking the reader's own ideas. Once they ask for the solution, ` +
        `give it in full.`,
    );
    const ref = book.solutions[id];
    if (ref)
      parts.push(
        `A reference solution, to make your hints accurate. Never quote or reveal it before the ` +
          `reader asks for the solution:\n<reference_solution>\n${ref.solution}\n</reference_solution>`,
      );
  }
  if (a.block) parts.push(`<${a.block.kind} id="${id}">\n${a.block.source}\n</${a.block.kind}>`);
  parts.push(`The section it is in, in Pandoc Markdown:\n<section>\n${a.section.text}\n</section>`);
  if (notes.length)
    parts.push(`The reader's own notes on it:\n${notes.map((n) => `<note>\n${n}\n</note>`).join("\n")}`);
  return parts.join("\n\n");
}

/** Asks the next question in a discussion and returns the reply. */
export const ask = mutation(
  async (input: { anchor: string; text: string }, { auth }): Promise<Turn> => {
    const me = viewer(auth);
    const text = input.text.trim();
    if (text === "") throw new ToolError("invalid_arguments", "Ask something first");
    anchor(input.anchor);
    const [history, notes] = await db.execute(
      sql<Turn>`SELECT id, role, body, created_at FROM messages
        WHERE viewer = ${me} AND anchor = ${input.anchor} ORDER BY id`,
      sql<{ quote: string | null; body: string }>`SELECT quote, body FROM notes
        WHERE viewer = ${me} AND anchor = ${input.anchor} ORDER BY id`,
    );
    const messages: Message[] = [
      ...history.rows.map((t) => ({ role: t.role, content: t.body })),
      { role: "user", content: text },
    ];
    const reply = await claude({
      model: MODEL,
      system: system(
        input.anchor,
        notes.rows.map((n) => (n.quote ? `> ${n.quote.replace(/\n/g, "\n> ")}\n\n${n.body}` : n.body)),
      ),
      messages,
      maxTokens: 4000,
      effort: "low",
    });
    const at = new Date().toISOString();
    const [, { rows }] = await db.execute(
      sql`INSERT INTO messages (viewer, anchor, role, body, created_at)
        VALUES (${me}, ${input.anchor}, 'user', ${text}, ${at})`,
      sql<Turn>`INSERT INTO messages (viewer, anchor, role, body, created_at)
        VALUES (${me}, ${input.anchor}, 'assistant', ${reply}, ${new Date().toISOString()})
        RETURNING id, role, body, created_at`,
    );
    return rows[0]!;
  },
);

export const clearThread = mutation(
  async (input: { anchor: string }, { auth }): Promise<{ deleted: number }> => {
    const [{ changes }] = await db.execute(
      sql`DELETE FROM messages WHERE viewer = ${viewer(auth)} AND anchor = ${input.anchor}`,
    );
    return { deleted: changes };
  },
);
