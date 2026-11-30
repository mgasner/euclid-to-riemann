# From Euclid to Riemann — source package

*The Prime Numbers, the Zeta Function, and the Riemann Hypothesis.* Complete draft, November 2026.
Preface, 22 chapters in six parts, Appendices A–L; 290 pages.

The editable master copy is the Claude Doc:
https://claude.ai/artifact/NKvB6ooR9yUFhW1KLi2SR4

## Contents

| Folder | What it holds |
| --- | --- |
| `pdf/` | The typeset book. |
| `latex/` | `book.tex`, the complete LaTeX source that produced the PDF, with its figures, `header.tex`, `title.tex` and `meta.yaml`. Compiles on its own. |
| `markdown/book-assembled.md` | The whole book as one Markdown file, matching the PDF exactly (front matter, part introductions, all chapters and appendices). |
| `markdown/book-assembled-mathified.md` | The same, after inline mathematics has been converted to TeX; this is what pandoc reads. |
| `markdown/chapters/` | One Markdown file per tab as exported from the doc (`preface.md`, `ch01.md` … `ch22.md`, `appA.md` … `appL.md`). These were exported just before the final round of edits; the part introductions and the 17 cross-reference fixes accepted afterwards are in `book-assembled.md` and in the doc, not here. |
| `figures/` | The 20 print figures (vector PDF). |
| `build/` | The scripts that turn the exports into the PDF (see below), and the figure scripts. |
| `data/` | Computed data behind the charts and tables (prime races, ψ(x)/x, M(x)/√x, S(T), zeros up to height 5,000, explicit-formula waves, Hasse counts, spacing histogram) and the scripts that generated it. |
| `code/` | `zetakit.py`, the reference module of Appendix K, and `test.py`, which reproduces the test values of §K.2. |

## Rebuilding the PDF

Requirements: Python 3 with `matplotlib`, `numpy`, `mpmath`, `sympy`; pandoc ≥ 3; XeLaTeX with the Latin Modern and DejaVu fonts.

Quickest route, from the LaTeX source:

```
cd latex
xelatex book.tex && xelatex book.tex
```

Full route, from Markdown (in `build/`, with the Markdown and figures alongside):

1. `build3.py` assembles the exported tabs into `bookall.md`, converting Unicode super- and subscripts, display formulas and figure placeholders, and inserting the part pages.
2. `prep.py` fixes special characters (ϑ_RS, 𝔽, fraktur letters, combining accents) and writes `bookall2.md`.
3. `mathify.py bookall2.md book2.md` converts inline mathematics in the prose to TeX.
4. `mk.sh` runs pandoc with `meta.yaml` and `header.tex`, inserts `title.tex`, splits three over-wide displays (`fixwide.py`), and runs XeLaTeX twice.

`figs.py` and `figs2.py` regenerate the figures from the files in `data/`.

## Notes

- Numerical values were computed with mpmath 1.3 and checked against published records where cited.
- Bibliographic entries in the Notes sections were checked for consistency but not all against their sources; a full check is advisable before publication.
