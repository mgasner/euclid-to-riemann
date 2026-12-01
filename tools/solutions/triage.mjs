// Sorts solutions/NOTES.md into severity groups. Usage: node tools/solutions/triage.mjs
import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const notes = fs.readFileSync(path.join(root, "solutions/NOTES.md"), "utf8");
const items = notes.split("\n").filter((l) => l.startsWith("- **@"));
const client = new Anthropic();

const msg = await client.messages
  .stream({
    model: "claude-opus-5-5",
    max_tokens: 32000,
    system: `You triage notes that solution writers left for the author of a mathematics book. Classify each note into exactly one group:
A: the book's text (not just the exercise) states something false or historically wrong.
B: the exercise or project is false, unsolvable or materially ambiguous as stated, so a careful reader could not answer it as written.
C: a minor precision issue (rounding, an edge case like n = 1, a missing "for x large", naming a library function) that a reader would work around.
Reply with one line per note, in order: the id, a space, the letter. Nothing else.`,
    messages: [{ role: "user", content: items.join("\n") }],
  })
  .finalMessage();
const grade = new Map(
  msg.content.map((c) => (c.type === "text" ? c.text : "")).join("").trim().split("\n")
    .map((l) => l.trim().match(/^@?([\w.-]+)\s+([ABC])$/)).filter(Boolean).map((m) => [m[1], m[2]]),
);
const groups = { A: [], B: [], C: [] };
for (const item of items) {
  const id = item.match(/^- \*\*@([^*]+)\*\*/)[1];
  (groups[grade.get(id)] ?? groups.C).push(item);
}
const head = notes.slice(0, notes.indexOf("- **@"));
fs.writeFileSync(
  path.join(root, "solutions/NOTES.md"),
  `${head}## Errors in the text (${groups.A.length})\n\n${groups.A.join("\n")}\n\n` +
    `## Exercises that cannot be answered as stated (${groups.B.length})\n\n${groups.B.join("\n")}\n\n` +
    `## Minor precision issues (${groups.C.length})\n\n${groups.C.join("\n")}\n`,
);
console.log(items.length, grade.size, groups.A.length, groups.B.length, groups.C.length);
