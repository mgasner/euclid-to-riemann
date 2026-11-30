// Converts each section of the split export with Claude. Usage: node convert.mjs <scratch> [fileId...]
import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";

const scratch = process.argv[2];
const only = new Set(process.argv.slice(3));
const system = fs.readFileSync(new URL("./prompt.md", import.meta.url), "utf8");
const { files } = JSON.parse(fs.readFileSync(path.join(scratch, "structure.json"), "utf8"));
const client = new Anthropic();
const MODEL = process.env.MODEL ?? "claude-opus-5-5";

const jobs = [];
for (const f of files) {
  if (only.size && !only.has(f.id)) continue;
  const raw = fs.readFileSync(path.join(scratch, "raw", `${f.id}.md`), "utf8");
  const chunks = raw.split(/^(?=## )/m).filter((c) => c.trim());
  chunks.forEach((text, i) => {
    const out = path.join(scratch, "conv", f.id, `${String(i).padStart(2, "0")}.md`);
    jobs.push({ f, text, out });
  });
}

async function run(job) {
  if (fs.existsSync(job.out)) return;
  const where =
    job.f.id === "preface"
      ? "the Preface"
      : `${job.f.id.startsWith("app") ? "Appendix" : "Chapter"} ${job.f.number}, "${job.f.title}"`;
  for (let attempt = 1; ; attempt++) {
    try {
      const msg = await client.messages
        .stream({
          model: MODEL,
          max_tokens: 64000,
          system,
          messages: [
            {
              role: "user",
              content: `This section is from ${where}.\n\n<section>\n${job.text}</section>`,
            },
          ],
        })
        .finalMessage();
      if (msg.stop_reason !== "end_turn") throw new Error(`stop_reason ${msg.stop_reason}`);
      const text = msg.content.map((b) => (b.type === "text" ? b.text : "")).join("");
      fs.mkdirSync(path.dirname(job.out), { recursive: true });
      fs.writeFileSync(job.out, text.trim() + "\n");
      console.log("done", job.out, msg.usage.output_tokens);
      return;
    } catch (e) {
      console.error("fail", job.out, attempt, e.message);
      if (attempt >= 4) throw e;
      await new Promise((r) => setTimeout(r, 5000 * attempt));
    }
  }
}

const queue = [...jobs];
const N = Number(process.env.CONCURRENCY ?? 10);
await Promise.all(
  Array.from({ length: N }, async () => {
    while (queue.length) await run(queue.shift());
  }),
);
console.log("all done", jobs.length);
