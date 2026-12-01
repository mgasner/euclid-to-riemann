---
id: appE
number: "E"
title: "Small Gaps Between Primes"
---
In 2013 Yitang Zhang proved that infinitely many pairs of consecutive primes differ by at most 70,000,000; within a year the bound was 246. This appendix explains the ideas, which combine the sieves of @ch-6 with information about primes in arithmetic progressions from @app-C, and explains why the same ideas stop short of the twin prime conjecture.

## The question {#sec-E.1}

By the Prime Number Theorem, the average gap between consecutive primes near $x$ is $\log x$. The **twin prime conjecture** says gaps of size 2 occur infinitely often; more generally, the Hardy–Littlewood conjecture (@sec-1.6) says every admissible pattern $n + h_{1}, \ldots, n + h_{k}$ (@def-1.17) is all prime infinitely often. Until 2005, the best result was that gaps smaller than about a quarter of the average occur infinitely often.

## Goldston, Pintz and Yıldırım {#sec-E.2}

Fix an admissible pattern $H = \{h_{1}, \ldots, h_{k}\}$. The idea is to compare two weighted counts over $n$ in $[x, 2x]$:

$$
S_1 = \sum_{x \le n < 2x} w(n), \qquad S_2 = \sum_{x \le n < 2x} w(n)\sum_{i=1}^{k}\mathbf{1}\big[n + h_i \text{ is prime}\big],
$$

with non-negative weights $w(n)$. If $S_{2} > S_{1}$, then for some $n$ the inner sum exceeds 1, so at least two of the $n + h_{i}$ are prime, and their difference is at most the width of $H$. Repeating for larger $x$ gives infinitely many bounded gaps.

The weights are those of Selberg's sieve (@sec-6.4), adapted to the product $(n + h_{1})\cdots(n + h_{k})$:

$$
w(n) = \Big(\sum_{d \,\mid\, (n+h_1)\cdots(n+h_k),\ d \le R} \lambda_d\Big)^2, \qquad \lambda_d = \mu(d)\left(\log\frac{R}{d}\right)^{k + \ell}.
$$

They make $w(n)$ large when the product has few small prime factors, so when the $n + h_{i}$ are likely to be prime. Computing $S_{2}$ requires counting primes in arithmetic progressions with moduli $d$ up to $R^{2}$, and that is where @app-C enters.

**Level of distribution.** Say the primes have level of distribution $\theta$ if the Prime Number Theorem for progressions holds, on average over moduli $q$ up to $x^{\theta}$, with a good error term. The **Bombieri–Vinogradov theorem** (1965) gives every $\theta < 1/2$, as if the Generalized Riemann Hypothesis held on average. The **Elliott–Halberstam conjecture** asserts every $\theta < 1$.

Goldston, Pintz and Yıldırım proved in 2005 that with $\theta = 1/2$ the method gives gaps smaller than any fixed fraction of the average, infinitely often, and that **any $\theta > 1/2$ would give bounded gaps**. The threshold 1/2 is exactly where the Riemann Hypothesis for $L$-functions stops helping.

## Zhang and Maynard {#sec-E.3}

Zhang's breakthrough was to prove a level of distribution slightly above $1/2$, about $1/2 + 1/584$, for moduli without large prime factors, which is enough for the GPY argument after modifications. It used deep bounds for exponential sums coming from Deligne's proof of the Weil conjectures (@app-D).

James Maynard, and independently Terence Tao, found in late 2013 a different choice of weights: instead of a function of the product of the $n + h_{i}$, a function of the $k$ divisors separately, optimized as a multidimensional variational problem. With it, Bombieri–Vinogradov alone gives bounded gaps, and more: for every $m$ there are infinitely many intervals of bounded length containing $m + 1$ primes.

| Result | Bound on infinitely recurring gaps | Who |
| --- | --- | --- |
| 2005 | gap smaller than $\varepsilon \log p$, for every $\varepsilon$ | Goldston, Pintz, Yıldırım |
| 2013 | 70,000,000 | Zhang |
| 2013 | 600 | Maynard |
| 2014 | 246 | Polymath8b collaboration |
| assuming Elliott–Halberstam | 12 | Maynard |
| assuming a generalized Elliott–Halberstam | 6 | Polymath8b |

## Why not 2? {#sec-E.4}

The weights $w(n)$ are sieve weights, and the parity barrier of @sec-6.5 applies: no sieve method that uses only the sizes of the sets $A(d)$ can distinguish $n + 2$ prime from $n + 2$ a product of two primes. The Polymath project showed that the method, even with every conjecture about levels of distribution, cannot go below 6. Proving the twin prime conjecture will need an idea that breaks parity, as Friedlander and Iwaniec did for $x^{2} + y^{4}$.

At the other extreme, in 2014 Ford, Green, Konyagin, Maynard and Tao showed that gaps can be larger than a constant times $\log p \cdot \log\log p \cdot \log\log\log\log p / \log\log\log p$, settling a problem of Erdős; the conjecture of Cramér that gaps reach $(\log p)^{2}$ remains open.

## Exercises {#sec-E.5}

::: {.exercise #ex-E.1 level=routine}
Show that $\{0, 2, 6, 8, 12\}$ is admissible, and that $\{0, 2, 4, 6, 8\}$ is not.
:::

::: {.exercise #ex-E.2 level=idea}
Find the admissible $k$-tuple of smallest width for $k = 2, 3, 4$. (The widths are 2, 6 and 8.)
:::

::: {.exercise #ex-E.3 level=idea}
Explain why $S_{2} > S_{1}$ implies that some $n$ has at least two primes among the $n + h_{i}$.
:::

::: {.exercise #ex-E.4 level=explore}
For a 50-tuple of small width (the Polymath project used one of width 246), compute how many $n \le 10^{8}$ make at least two of the $n + h_{i}$ prime.
:::

## Notes {#sec-E.6}

A. Granville, "Primes in intervals of bounded length," *Bulletin of the American Mathematical Society* 52 (2015), is the best expository account of all of this. J. Maynard, "Small gaps between primes," *Annals of Mathematics* 181 (2015), is short and readable for the main theorem.
