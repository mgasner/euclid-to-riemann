# From Euclid to Riemann

*The Prime Numbers, the Zeta Function, and the Riemann Hypothesis.* Preface, 22 chapters in six parts, and Appendices A–L.

`book/` is the master copy. The PDF and the website are both built from it. [FORMAT.md](FORMAT.md) describes the source format.

| Path | What it holds |
| --- | --- |
| `book/` | One Pandoc Markdown file per chapter, and `book.yaml` with the parts and their order. |
| `figures/` | The print figures (vector PDF). The web build converts them to SVG. |
| `build/` | `build.mjs` (PDF and web builds), `book.lua` (numbering, labels, cross-references, selections), and the LaTeX header and title page. |
| `original/` | The November 2026 export from the Claude Doc, kept for reference: its PDF, LaTeX, Markdown, data, code and figure scripts. |
| `tools/migrate/` | The scripts that converted `original/` into `book/`. |

## Building

Requirements: Node 22 or newer, pnpm, pandoc 3, XeLaTeX with the Latin Modern and DejaVu fonts, and `pdftocairo` (poppler) for the web figures.

```sh
pnpm install
pnpm pdf                                                    # out/book.pdf, the whole book
pnpm pdf --files ch13-ch15 -o out/part5.pdf                 # a range of chapters
pnpm pdf --files ch13-ch15 --select exercises -o out/p5.pdf # their exercises and projects only
pnpm pdf --files ch03 --select ex-3.4,ex-3.7,proj-3.1 --title "Problem set 1" -o out/ps1.pdf
pnpm web                                                    # out/web: JSON chapters with KaTeX HTML
```

`--files` takes file ids (`preface`, `ch01`…`ch22`, `appA`…`appL`), ranges and comma lists. `--select` takes `all`, `exercises`, or a comma list of block ids.

## The migration

The Claude Doc exported inline mathematics as Unicode text and theorem structure as bold labels. `tools/migrate` split `original/markdown/book-assembled.md` by section, had Claude convert each section's markup (math to TeX, statements, proofs, exercises and projects to fenced divs), and checked every section with `verify.py`. That script compares the letters and digits of each section before and after, with labels and TeX rendered back to text. The only remaining differences are notation (`ĝ` → `\hat{g}`). Cross-references were then linked by `assemble.py`.

Deliberate changes from the original:

- About 80 exponents that the export spelled out ("$x$ to the power $\rho$") are now superscripts ($x^{\rho}$).
- The three over-wide displays that `fixwide.py` split at build time are split in the source with `aligned`.
- Inline math that `mathify.py` mis-parsed (for example Exercise 3.1, "§$3.1 (x/\pi (x)$") is correct.
