# From Euclid to Riemann

*The Prime Numbers, the Zeta Function, and the Riemann Hypothesis.* Preface, 22 chapters in six parts, and Appendices A–L.

The PDF and the website are both built from `book/`. [FORMAT.md](FORMAT.md) describes the source format.

| Path | What it holds |
| --- | --- |
| `book/` | One Pandoc Markdown file per chapter, and `book.yaml` with the parts and their order. |
| `figures/` | The print figures (vector PDF). The web build converts them to SVG. `figures/src/` has the data behind them and the scripts that draw them. |
| `code/` | `zetakit.py`, the reference module of Appendix K, and `test.py`, which reproduces the test values of §K.2. |
| `solutions/` | Reference solutions and grading rubrics for every exercise and project, used by the reader app's grader. |
| `app/` | The reader web app (see its README). |
| `build/` | `build.mjs` (PDF and web builds), `book.lua` (numbering, labels, cross-references, selections), and the LaTeX header and title page. |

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

## Figures

`figures/src/figs.py` and `figs2.py` redraw the figures from `figures/src/data/` into `figures/`, and `data/data*.py` recompute that data with `code/zetakit.py`. They need Python with matplotlib, numpy and mpmath:

```sh
uv run --with matplotlib --with numpy --with mpmath python3 figures/src/figs.py
```

Figures 22a and 22b have no script yet.
