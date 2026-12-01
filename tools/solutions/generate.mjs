// Drafts a reference solution and grading rubric for every exercise and project
// that has none yet, into solutions/<file>.md. Usage: node tools/solutions/generate.mjs [fileId...]
import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const root = path.resolve(import.meta.dirname, "../..");
const only = new Set(process.argv.slice(2));
const client = new Anthropic();
const book = YAML.parse(fs.readFileSync(path.join(root, "book/book.yaml"), "utf8"));
const files = [...book.front, ...book.parts.flatMap((p) => p.files)].filter((f) => !only.size || only.has(f));

const system = `You are writing the instructor's manual for the book "${book.title}: ${book.subtitle}", a rigorous introduction for readers who know single-variable calculus. For one exercise or project you write a reference solution and a grading rubric. An AI grader will use both to judge readers' answers, and the author will review them.

Write in Pandoc Markdown with TeX math ($…$ inline, $$…$$ displays on their own lines). Use only results proved earlier in the book or standard facts the exercise allows; cite the book's numbering (Theorem 5.3, §3.6) where you use it. Be correct above all: check every step and every number; for numerical claims, compute carefully and say what you computed. If the exercise as stated is false, ambiguous or needs an extra hypothesis, say so at the top of the solution in a line starting "**Note for the author:**".

Reply with exactly two parts and nothing else:

<solution>
The complete reference solution, as a reader at this point of the book could write it. For an "explore" exercise or a computational project there is no single answer: describe what a good response finds, with the key facts, numbers or plots it should arrive at.
</solution>
<rubric>
A Markdown list a grader applies to an answer: the essential steps or facts each correct answer must contain, acceptable alternative approaches, common mistakes and what they cost, and what counts as "correct", "partly correct" and "incorrect". For explore exercises and projects, list what good feedback should look for instead of a verdict.
</rubric>`;

function blocks(body) {
  const out = [];
  const re = /^::: \{\.(exercise|project) #([^\s}]+)([^}]*)\}\n([\s\S]*?)\n:::$/gm;
  for (const m of body.matchAll(re)) {
    out.push({ kind: m[1], id: m[2], level: m[3].match(/level=(\w+)/)?.[1], source: m[4] });
  }
  return out;
}

function existing(file) {
  const p = path.join(root, "solutions", `${file}.md`);
  if (!fs.existsSync(p)) return new Map();
  const text = fs.readFileSync(p, "utf8");
  return new Map([...text.matchAll(/^:::: \{\.solution for="([^"]+)"[^}]*\}\n[\s\S]*?\n::::$/gm)].map((m) => [m[1], m[0]]));
}

async function draft(file, chapter, b) {
  const what = b.kind === "project"
    ? `Computational project P${b.id.slice(5)}`
    : `Exercise ${b.id.slice(3)} (${{ routine: "◦ routine", idea: "• needs an idea", explore: "★ explore" }[b.level]})`;
  for (let attempt = 1; ; attempt++) {
    try {
      const msg = await client.messages
        .stream({
          model: "claude-opus-5-5",
          max_tokens: 64000,
          thinking: { type: "adaptive" },
          output_config: { effort: process.env.EFFORT ?? "high" },
          system,
          messages: [{
            role: "user",
            content: [
              { type: "text", text: `The chapter, in full:\n\n<chapter>\n${chapter}\n</chapter>`, cache_control: { type: "ephemeral" } },
              { type: "text", text: `${what}:\n\n<exercise>\n${b.source}\n</exercise>${process.env.EXTRA ? `\n\n${process.env.EXTRA}` : ""}` },
            ],
          }],
        })
        .finalMessage();
      const text = msg.content.filter((c) => c.type === "text").map((c) => c.text).join("");
      const sol = text.match(/<solution>\n?([\s\S]*?)\n?<\/solution>/)?.[1].trim();
      const rub = text.match(/<rubric>\n?([\s\S]*?)\n?<\/rubric>/)?.[1].trim();
      if (!sol || !rub) throw new Error(`missing solution or rubric (${msg.stop_reason})`);
      return `:::: {.solution for="${b.id}" status="draft"}\n${sol}\n\n::: rubric\n${rub}\n:::\n::::`;
    } catch (e) {
      console.error("fail", b.id, attempt, e.message);
      if (attempt >= 4 || e.status === 400) return null;
      await new Promise((r) => setTimeout(r, 5000 * attempt));
    }
  }
}

function save(file) {
  const { have, out } = results[file];
  const text = fs.readFileSync(path.join(root, "book", `${file}.md`), "utf8");
  const ordered = blocks(text).map((b) => have.get(b.id) ?? out.get(b.id)).filter(Boolean);
  fs.mkdirSync(path.join(root, "solutions"), { recursive: true });
  fs.writeFileSync(path.join(root, "solutions", `${file}.md`), `---\nfile: ${file}\n---\n\n${ordered.join("\n\n")}\n`);
}

const N = Number(process.env.CONCURRENCY ?? 12);
const jobs = [];
const results = {};
for (const file of files) {
  const text = fs.readFileSync(path.join(root, "book", `${file}.md`), "utf8");
  const have = existing(file);
  results[file] = { have, out: new Map() };
  for (const b of blocks(text)) {
    if (have.has(b.id)) continue;
    jobs.push(async () => {
      const d = await draft(file, text, b);
      if (d) {
        results[file].out.set(b.id, d);
        save(file);
      }
      console.log(d ? "done" : "gave up", b.id);
    });
  }
}
// One chapter at a time keeps its cached prefix warm.
const queue = [...jobs];
await Promise.all(Array.from({ length: N }, async () => { while (queue.length) await queue.shift()(); }));
console.log("jobs", jobs.length);
