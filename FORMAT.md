# Source format

The book's source is Pandoc Markdown, one file per chapter in `book/`. The PDF and the website are both built from these files; nothing else is a master copy.

## Files

- `book/book.yaml`: title, parts (title, introduction, chapters) and the order of files.
- `book/preface.md`, `book/ch01.md` … `book/ch22.md`, `book/appA.md` … `book/appL.md`.
- `figures/<name>.pdf`: print figures; `figures/<name>.svg` is generated for the web.

Each chapter file opens with front matter:

```yaml
---
id: ch03          # appA for appendices, preface for the preface
number: "3"       # "A" for appendices; omitted for the preface
title: Gauss's Guess
---
```

## Headings

Numbered sections carry their number only in the id; the build adds it to the title.

```markdown
## The data {#sec-3.1}
### Density: primes per thousand
## Computational projects {#projects-3}
```

`###` headings are unnumbered and need no id.

## Mathematics

All mathematics is TeX: `$…$` inline and `$$…$$` on their own lines for displays. Plain counts and years in prose ("25 primes", "1859") stay plain text.

## Numbered blocks

Theorem-like statements are fenced divs. The class is the kind and the id is its number; an optional `title` holds the parenthetical attribution.

```markdown
::: {.theorem #thm-3.2 title="Prime Number Theorem; Hadamard and de la Vallée Poussin, 1896"}
$$\pi(x) \sim \frac{x}{\log x}.$$
:::

::: proof
Integrate by parts, …
:::
```

| Kind | Class | Id prefix |
| --- | --- | --- |
| Theorem | `theorem` | `thm-` |
| Lemma | `lemma` | `lem-` |
| Corollary | `corollary` | `cor-` |
| Proposition | `proposition` | `prop-` |
| Definition | `definition` | `def-` |
| Axiom | `axiom` | `ax-` |

A proof is `::: proof`, or `::: {.proof title="Proof of existence"}` when it has its own label. The build adds the end-of-proof mark, so the source never contains ∎.

## Exercises and projects

```markdown
::: {.exercise #ex-3.11 level=idea}
Prove that the Prime Number Theorem is equivalent to $p_n \sim n \log n$.
:::

::: {.project #proj-3.1 title="Gauss's table"}
For $x = 10^k$, …
:::
```

`level` is `routine` (◦), `idea` (•) or `explore` (★).

## Figures

```markdown
![Computed with mpmath 1.3 …](figures/fig3.pdf){#fig-3}
```

The caption is the figure's source note.

## Cross-references

`@thm-3.1`, `@sec-3.2`, `@ex-3.6`, `@ch-15`, `@app-K`, `@fig-3` render as "Theorem 3.1", "§3.2", "Exercise 3.6", "Chapter 15", "Appendix K" and a figure link. Write `[-@thm-3.1]` for the bare number ("3.1"). Plural and range references ("Exercises 3.6–3.8") stay plain text.

Every block id is permanent: notes, discussions and submitted answers on the website attach to it.
