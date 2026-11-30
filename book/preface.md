---
id: preface
title: "Preface"
---
This book starts from three facts that a good student knows at the end of a first calculus course (that there are infinitely many primes, how to differentiate and integrate, and what the complex plane is) and ends with a complete proof of the Prime Number Theorem, a precise statement of the Riemann Hypothesis, and an explanation of why that hypothesis is the same as the statement that Gauss's 1792 guess about the primes is as accurate as it could possibly be.

The book is organized around a single question, asked in @ch-3 and answered in stages: how many primes are there up to $x$? Euclid showed that the answer is not finite. Gauss guessed that it is about $\operatorname{li}(x)$. Chebyshev showed that it is of the right order of magnitude. Riemann showed that the question is controlled by the zeros of a function of a complex variable. Hadamard and de la Vallée Poussin proved Gauss right. And whether the error in his guess is as small as the data suggest is the Riemann Hypothesis, still open after more than a century and a half.

## What you need

Single-variable calculus, including improper integrals and Taylor series; complex numbers as points in the plane; and the habit of following a proof. Everything else, including all the complex analysis, Fourier analysis and real analysis that the book uses, is developed in the text. @ch-4 reviews series carefully, and Part III is a short course in complex analysis aimed at exactly what Parts IV–VI need.

## How the book is organized

- **Part I, Counting Primes (Chapters 1–3)**, sets the question: Euclid's theorem and its descendants, sieves, and Gauss's guess.
- **Part II, Series and Products (Chapters 4–6)**, develops the elementary analytic tools: convergence, Euler's product, Mertens' theorems, and what sieves can and cannot do.
- **Part III, The Complex-Analysis Toolkit (Chapters 7–10)**: holomorphic functions, Cauchy's theorem, analytic continuation and the Gamma function.
- **Part IV, The Zeta Function (Chapters 11–12)**: Dirichlet series and the continuation of $\zeta$ across the line $\sigma = 1$.
- **Part V, The Prime Number Theorem (Chapters 13–15)**: Chebyshev's bounds, the absence of zeros on $\sigma = 1$, and Newman's proof.
- **Part VI, The Riemann Hypothesis (Chapters 16–22)**: the functional equation, the statement of the hypothesis, the explicit formula, its equivalents and consequences, counting zeros, and computing them.

A reader in a hurry to reach the Prime Number Theorem can read Chapters 1, 3, 4, 5, 7, 8 (@sec-8.1–8.4), 12 (@sec-12.1), 13, 14 and 15. A reader who wants the shortest correct statement of the Riemann Hypothesis needs only @sec-7.1, @sec-9.1–9.2 and @sec-12.2.

## Exercises

Each chapter ends with exercises in three grades: **◦** routine checks of the text, **•** problems that need an idea, and **\symstar{}** explorations, often computational or historical, with no single right answer. Readers with a computer are strongly encouraged to try the \symstar{} problems: the subject was built on calculation, from Gauss's tables to the twelve trillion zeros checked today. Each chapter also ends with Computational Projects, which build cumulatively on the reference code of @app-K: by the end of the book, a reader who does them has a small working toolkit for primes and the zeta function.

## Computations

Every numerical value in the book was computed for it, mostly in Python with the mpmath and sympy libraries, and can be reproduced. Where a value comes from the literature (records for $\pi(x)$, counts of verified zeros), the source is given in the Notes.

## Conventions

Throughout, $p$ denotes a prime and $\log$ the natural logarithm. A complex variable is written $s = \sigma + it$, with $\sigma = \operatorname{Re} s$ and $t = \operatorname{Im} s$, following Riemann. We write $f(x) \sim g(x)$ when $f(x)/g(x) \to 1$, $f(x) = O(g(x))$ when $|f(x)| \le C g(x)$ for some constant $C$ and all large $x$, and $f(x) = o(g(x))$ when $f(x)/g(x) \to 0$.
