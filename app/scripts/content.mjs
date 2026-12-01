// Builds the book's web output, then splits it: content/web is what the browser loads,
// content/server.json is what only server code reads (block and section sources for prompts,
// and the reference solutions and rubrics, which must never reach the browser).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const app = path.resolve(import.meta.dirname, "..");
const root = path.resolve(app, "..");
const web = path.join(root, "out", "web");
const out = path.join(app, "content");

execFileSync("node", ["build/build.mjs", "web"], { cwd: root, stdio: "inherit" });

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "web"), { recursive: true });
for (const name of ["chapters", "figures"]) {
  fs.cpSync(path.join(web, name), path.join(out, "web", name), { recursive: true });
}

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const toc = read(path.join(web, "toc.json"));
const files = [...toc.front, ...toc.parts.flatMap((p) => p.files)];

// Every anchor a note or discussion can attach to, besides numbered blocks: each file's
// opening (keyed by its h1 id) and each section, with its Markdown source.
const sections = {};
const openings = {};
for (const f of files) {
  const chapter = read(path.join(web, "chapters", `${f.id}.json`));
  const body = fs
    .readFileSync(path.join(root, "book", `${f.id}.md`), "utf8")
    .replace(/^---\n[\s\S]*?\n---\n/, "");
  const parts = body.split(/^(?=## )/m);
  const opening = f.label ? `${f.label.startsWith("Appendix") ? "app" : "ch"}-${f.number}` : f.id;
  openings[f.id] = opening;
  sections[opening] = {
    file: f.id,
    label: f.label ?? f.title,
    title: f.title,
    text: parts[0].startsWith("## ") ? "" : parts.shift().trim(),
  };
  f.sections = chapter.sections;
  for (const part of parts) {
    const id = part.match(/^## .*\{#([^}\s]+)\}/)?.[1];
    const s = chapter.sections.find((x) => x.id === id);
    if (!s) continue;
    sections[id] = { file: f.id, label: s.label, title: s.title, text: part.trim() };
  }
}

const blocks = read(path.join(web, "blocks.json"));

// The browser's table of contents also lists each file's sections, and the ★ exercises,
// which get feedback without a verdict.
toc.explore = Object.keys(blocks).filter((id) => blocks[id].level === "explore");
fs.writeFileSync(path.join(out, "web", "toc.json"), JSON.stringify(toc));
for (const b of Object.values(blocks)) b.section ??= openings[b.file];

const solutionsFile = path.join(web, "solutions.json");
const server = {
  title: toc.title,
  subtitle: toc.subtitle,
  blocks,
  sections,
  solutions: fs.existsSync(solutionsFile) ? read(solutionsFile) : {},
};
fs.writeFileSync(path.join(out, "server.json"), JSON.stringify(server));
console.log(
  `content: ${files.length} files, ${Object.keys(sections).length} sections, ` +
    `${Object.keys(server.blocks).length} blocks, ${Object.keys(server.solutions).length} solutions`,
);
