import katex from "katex";
import tocJson from "../../content/web/toc.json";

export interface TocSection {
  id: string;
  title: string;
  label: string;
}

export interface TocFile {
  id: string;
  number: string | null;
  label: string | null;
  title: string;
  sections: TocSection[];
}

export interface Toc {
  title: string;
  subtitle: string;
  front: TocFile[];
  parts: { title: string; intro: string | null; files: TocFile[] }[];
  explore: string[];
}

export const toc = tocJson;
export const files = [...toc.front, ...toc.parts.flatMap((p) => p.files)];
export const fileById = new Map(files.map((f) => [f.id, f]));
const sectionById = new Map(files.flatMap((f) => f.sections.map((s) => [s.id, s] as const)));
const explore = new Set(toc.explore);

const KINDS: Record<string, string> = {
  thm: "Theorem",
  lem: "Lemma",
  cor: "Corollary",
  prop: "Proposition",
  def: "Definition",
  ax: "Axiom",
  ex: "Exercise",
  proj: "Project P",
  ch: "Chapter ",
  app: "Appendix ",
};

/** What the book calls an anchor, such as "Theorem 3.2", "§3.1 The data" or "Preface". */
export function anchorLabel(id: string): string {
  const section = sectionById.get(id);
  if (section) return section.id.startsWith("sec-") ? `${section.label} ${section.title}` : section.label;
  const file = fileById.get(id);
  if (file) return file.title;
  const [, kind, num] = id.match(/^([a-z]+)-(.+)$/) ?? [];
  const name = KINDS[kind ?? ""];
  return name ? `${name}${name.endsWith(" ") || name.endsWith("P") ? "" : " "}${num}` : id;
}

export const gradable = (id: string) => id.startsWith("ex-") || id.startsWith("proj-");
export const feedbackOnly = (id: string) => id.startsWith("proj-") || explore.has(id);

const chapters = import.meta.glob<string>("../../content/web/chapters/*.json", { import: "html" });
const figures = import.meta.glob<string>("../../content/web/figures/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

export async function loadChapter(id: string): Promise<string> {
  const load = chapters[`../../content/web/chapters/${id}.json`];
  if (!load) throw new Error(`There is no chapter ${id}`);
  const html = await load();
  return html.replace(
    /src="figures\/([^"]+)"/g,
    (_, name: string) => `src="${figures[`../../content/web/figures/${name}`] ?? ""}" loading="lazy"`,
  );
}

const escape = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Plain text with `$…$` TeX, as in chapter and section titles, rendered to HTML. */
export function inlineTex(text: string): string {
  return text
    .split(/(\$[^$]+\$)/)
    .map((part) =>
      part.startsWith("$") && part.endsWith("$") && part.length > 2
        ? katex.renderToString(part.slice(1, -1), { throwOnError: false })
        : escape(part),
    )
    .join("");
}
