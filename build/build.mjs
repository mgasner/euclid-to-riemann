#!/usr/bin/env node
// node build/build.mjs pdf [--files all|ch13-ch15|ch03,appK] [--select all|exercises|ex-3.1,ex-3.5] [--title T] [-o out/book.pdf]
// node build/build.mjs web [-o out/web]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import katex from "katex";
import YAML from "yaml";

const root = path.resolve(import.meta.dirname, "..");
const bookDir = path.join(root, "book");
const filter = path.join(root, "build", "book.lua");

const [cmd, ...rest] = process.argv.slice(2);
const { values: opts } = parseArgs({
  args: rest,
  options: {
    files: { type: "string", default: "all" },
    select: { type: "string", default: "all" },
    title: { type: "string" },
    out: { type: "string", short: "o" },
  },
});

const book = YAML.parse(fs.readFileSync(path.join(bookDir, "book.yaml"), "utf8"));
const order = [...book.front, ...book.parts.flatMap((p) => p.files)];

function readFile(id) {
  const text = fs.readFileSync(path.join(bookDir, `${id}.md`), "utf8");
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  return { ...YAML.parse(m[1]), body: text.slice(m[0].length) };
}
const files = Object.fromEntries(order.map((id) => [id, readFile(id)]));

function chapterRef(f) {
  if (!f.number) return null;
  return f.id.startsWith("app")
    ? { id: `app-${f.number}`, label: `Appendix ${f.number}` }
    : { id: `ch-${f.number}`, label: `Chapter ${f.number}` };
}

function heading(f) {
  const ref = chapterRef(f);
  return ref ? `# ${ref.label}. ${f.title} {#${ref.id}}` : `# ${f.title} {#${f.id}}`;
}

const LABELS = {
  thm: "Theorem", lem: "Lemma", cor: "Corollary", prop: "Proposition",
  def: "Definition", ax: "Axiom", ex: "Exercise",
};

// Every referenceable id, its label and its file.
function refIndex() {
  const refs = {};
  for (const f of Object.values(files)) {
    const ref = chapterRef(f);
    if (ref) refs[ref.id] = { label: ref.label, num: f.number, file: f.id };
    for (const [, id] of f.body.matchAll(/\{[^}]*#([a-z]+-[0-9A-L][^\s}]*)/g)) {
      const [, kind, num] = id.match(/^([a-z]+)-(.+)$/);
      const label =
        kind === "sec" ? `§${num}`
        : kind === "proj" ? `Project P${num}`
        : kind === "fig" ? "the figure"
        : kind === "projects" ? "Computational projects"
        : `${LABELS[kind]} ${num}`;
      if (refs[id]) throw new Error(`duplicate id ${id} in ${f.id}`);
      refs[id] = { label, num, file: f.id };
    }
  }
  return refs;
}

function selectFiles(spec) {
  if (spec === "all") return order;
  const out = [];
  for (const part of spec.split(",")) {
    const [a, b] = part.split("-");
    const i = order.indexOf(a);
    const j = b ? order.indexOf(b) : i;
    if (i < 0 || j < 0) throw new Error(`unknown file in --files ${part}`);
    out.push(...order.slice(i, j + 1));
  }
  return out;
}

function pandoc(args, input) {
  return execFileSync("pandoc", args, { input, cwd: root, maxBuffer: 1 << 28 }).toString();
}

function partPage(p) {
  if (p.unnumbered) {
    return "```{=latex}\n\\part*{" + p.title + "}\\addcontentsline{toc}{part}{" + p.title + "}\n```\n";
  }
  const intro = p.intro.replace(/–/g, "--");
  return (
    "```{=latex}\n\\part[" + p.title + "]{" + p.title +
    "\\\\[2.5em]\\parbox{0.8\\textwidth}{\\normalfont\\normalsize\\itshape\\raggedright " +
    intro + "}}\n```\n"
  );
}

function buildPdf() {
  const ids = selectFiles(opts.files);
  const whole = opts.files === "all" && opts.select === "all";
  const out = path.resolve(opts.out ?? path.join(root, "out", whole ? "book.pdf" : "selection.pdf"));
  const work = path.join(root, "out", "tex", path.basename(out, ".pdf"));
  fs.mkdirSync(work, { recursive: true });
  fs.writeFileSync(path.join(work, "refs.json"), JSON.stringify(refIndex()));

  const firstOfPart = new Map(book.parts.map((p) => [p.files[0], p]));
  const pieces = [];
  for (const id of ids) {
    if (opts.select === "all" && firstOfPart.has(id) && ids.length > 1) {
      pieces.push(partPage(firstOfPart.get(id)));
    }
    pieces.push(heading(files[id]) + "\n\n" + files[id].body);
  }

  const title = opts.title ?? (whole ? book.title : `${book.title}: ${describe(ids)}`);
  const meta = {
    title,
    subtitle: whole ? book.subtitle : undefined,
    date: book.date,
    documentclass: "book",
    classoption: ["11pt", "openany"],
    geometry: ["letterpaper", "margin=1.1in"],
    mainfont: "Latin Modern Roman",
    mathfont: "Latin Modern Math",
    monofont: "DejaVu Sans Mono",
    monofontoptions: "Scale=0.85",
    toc: ids.length > 1 && opts.select === "all",
    "toc-depth": 1,
    colorlinks: true,
    linkcolor: "black",
    urlcolor: "blue!50!black",
    refindex: path.join(work, "refs.json"),
    included: ids,
    select: opts.select,
  };
  const metaFile = path.join(work, "meta.yaml");
  fs.writeFileSync(metaFile, YAML.stringify(meta));

  let tex = pandoc(
    [
      "-f", "markdown", "-t", "latex", "--standalone", "--top-level-division=chapter",
      "--metadata-file", metaFile, "--lua-filter", filter,
      "-H", path.join(root, "build", "header.tex"), "--resource-path", root,
    ],
    pieces.join("\n\n"),
  );
  tex = tex.replace(/^\\usepackage\{lmodern\}$/m, "");
  const at = tex.indexOf("\\maketitle", tex.indexOf("\\begin{document}"));
  const page = whole
    ? fs.readFileSync(path.join(root, "build", "title.tex"), "utf8")
    : `{\\centering{\\LARGE ${escapeTex(title)}\\par}\\vspace{0.5em}{\\small\\itshape ${book.date}\\par}}\\vspace{2em}`;
  tex = tex.slice(0, at) + page + tex.slice(at + "\\maketitle".length);
  if (!whole) {
    // Selections run on: chapters do not start new pages.
    tex = tex
      .replace("\\begin{document}", "\\titleclass{\\chapter}{straight}\n\\begin{document}")
      .replace(/^\\(front|main|back)matter$/gm, "");
  }
  fs.writeFileSync(path.join(work, "book.tex"), tex);
  for (let pass = 0; pass < 2; pass++) {
    try {
      execFileSync("xelatex", ["-interaction=nonstopmode", "-halt-on-error", "book.tex"], {
        cwd: work, stdio: "pipe", maxBuffer: 1 << 28, env: { ...process.env, TEXINPUTS: `${root}:` },
      });
    } catch (e) {
      const log = fs.readFileSync(path.join(work, "book.log"), "utf8");
      const err = log.split("\n").findIndex((l) => l.startsWith("!"));
      throw new Error(`xelatex failed:\n${log.split("\n").slice(err, err + 12).join("\n")}`);
    }
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.copyFileSync(path.join(work, "book.pdf"), out);
  console.log(out);
}

function escapeTex(s) {
  return s.replace(/[&%#_{}]/g, (c) => `\\${c}`);
}

function describe(ids) {
  const name = (id) => chapterRef(files[id])?.label ?? files[id].title;
  const range = ids.length === 1 ? name(ids[0]) : `${name(ids[0])} to ${name(ids.at(-1))}`;
  return opts.select === "all" ? range : opts.select === "exercises" ? `Exercises, ${range}` : `Problems, ${range}`;
}

// The web build: one JSON file per chapter with KaTeX-rendered HTML, plus the
// table of contents and every block's source for the AI features.
function buildWeb() {
  const out = path.resolve(opts.out ?? path.join(root, "out", "web"));
  const work = path.join(root, "out", "webwork");
  fs.mkdirSync(path.join(out, "chapters"), { recursive: true });
  fs.mkdirSync(path.join(out, "figures"), { recursive: true });
  fs.mkdirSync(work, { recursive: true });
  const refs = refIndex();
  fs.writeFileSync(path.join(work, "refs.json"), JSON.stringify(refs));
  const metaFile = path.join(work, "meta.yaml");
  fs.writeFileSync(metaFile, YAML.stringify({ refindex: path.join(work, "refs.json"), included: order, select: "all" }));

  const toc = { title: book.title, subtitle: book.subtitle, front: [], parts: [] };
  const entry = (id) => {
    const f = files[id];
    const ref = chapterRef(f);
    return { id, number: f.number ?? null, label: ref?.label ?? null, title: f.title };
  };
  toc.front = book.front.map(entry);
  toc.parts = book.parts.map((p) => ({ title: p.title, intro: p.intro ?? null, files: p.files.map(entry) }));

  const blocks = {};
  for (const id of order) {
    const f = files[id];
    const html = pandoc(
      ["-f", "markdown", "-t", "html", "--metadata-file", metaFile, "--lua-filter", filter, "--katex"],
      heading(f) + "\n\n" + f.body,
    );
    const rendered = renderMath(html, id);
    const sections = [...f.body.matchAll(/^## (.*?) \{#((?:sec|projects)-[^}\s]+)\}/gm)].map((m) => ({
      id: m[2], title: m[1], label: refs[m[2]].label,
    }));
    fs.writeFileSync(
      path.join(out, "chapters", `${id}.json`),
      JSON.stringify({ ...entry(id), sections, html: rendered }),
    );
    Object.assign(blocks, sourceBlocks(f, refs));
  }
  fs.writeFileSync(path.join(out, "toc.json"), JSON.stringify(toc));
  fs.writeFileSync(path.join(out, "blocks.json"), JSON.stringify(blocks));
  fs.writeFileSync(path.join(out, "solutions.json"), JSON.stringify(solutions()));
  for (const pdf of fs.readdirSync(path.join(root, "figures")).filter((n) => n.endsWith(".pdf"))) {
    const svg = path.join(out, "figures", pdf.replace(/\.pdf$/, ".svg"));
    if (!fs.existsSync(svg)) execFileSync("pdftocairo", ["-svg", path.join(root, "figures", pdf), svg]);
  }
  console.log(out, Object.keys(blocks).length, "blocks");
}

// Reference solutions and rubrics for the grader. Server-only: never ship to the browser.
function solutions() {
  const dir = path.join(root, "solutions");
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".md"))) {
    const text = fs.readFileSync(path.join(dir, name), "utf8");
    const re = /^:::: \{\.solution for="([^"]+)" status="(\w+)"\}\n([\s\S]*?)\n::: rubric\n([\s\S]*?)\n:::\n::::$/gm;
    for (const m of text.matchAll(re)) {
      out[m[1]] = { status: m[2], solution: m[3].trim(), rubric: m[4].trim() };
    }
  }
  return out;
}

function renderMath(html, file) {
  return html.replace(
    /<span\s+class="math (inline|display)">(?:\\[([])?(.*?)(?:\\[)\]])?<\/span>/gs,
    (_, mode, tex) => {
      const src = tex.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
      try {
        return katex.renderToString(src, { displayMode: mode === "display", throwOnError: true, strict: "ignore" });
      } catch (e) {
        console.error(`${file}: ${e.message}`);
        return katex.renderToString(src, { displayMode: mode === "display", throwOnError: false, strict: "ignore" });
      }
    },
  );
}

// Markdown source of every numbered block, with its section, for AI prompts.
function sourceBlocks(f, refs) {
  const out = {};
  const lines = f.body.split("\n");
  let section = null;
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^## .*\{#([^}\s]+)\}/);
    if (h) section = h[1];
    const open = lines[i].match(/^::: \{\.(\w+) #([^\s}]+)(.*)\}$/);
    if (!open) continue;
    let j = i + 1;
    let depth = 1;
    for (; j < lines.length; j++) {
      if (/^:::+\s*\{|^:::+\s+\w/.test(lines[j])) depth++;
      else if (/^:::+\s*$/.test(lines[j]) && --depth === 0) break;
    }
    const level = open[3].match(/level=(\w+)/)?.[1];
    const title = open[3].match(/title="((?:[^"\\]|\\.)*)"/)?.[1];
    out[open[2]] = {
      kind: open[1], label: refs[open[2]].label, file: f.id, section,
      ...(level && { level }), ...(title && { title }),
      source: lines.slice(i + 1, j).join("\n").trim(),
    };
  }
  return out;
}

if (cmd === "pdf") buildPdf();
else if (cmd === "web") buildWeb();
else throw new Error("usage: build.mjs pdf|web [options]");
