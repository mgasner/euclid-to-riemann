# Appendix E. Small Gaps Between Primes

In 2013 Yitang Zhang proved that infinitely many pairs of consecutive primes differ by at most 70,000,000; within a year the bound was 246. This appendix explains the ideas, which combine the sieves of Chapter 6 with information about primes in arithmetic progressions from Appendix C, and explains why the same ideas stop short of the twin prime conjecture.

## E.1 The question

By the Prime Number Theorem, the average gap between consecutive primes near x is log x. The **twin prime conjecture** says gaps of size 2 occur infinitely often; more generally, the Hardy–Littlewood conjecture (§1.6) says every admissible pattern n + h₁, …, n + hₖ (Definition 1.17) is all prime infinitely often. Until 2005, the best result was that gaps smaller than about a quarter of the average occur infinitely often.

## E.2 Goldston, Pintz and Yıldırım

Fix an admissible pattern H = {h₁, …, hₖ}. The idea is to compare two weighted counts over n in \[x, 2x\]:

```latex
S_1 = \sum_{x \le n < 2x} w(n), \qquad S_2 = \sum_{x \le n < 2x} w(n)\sum_{i=1}^{k}\mathbf{1}\big[n + h_i \text{ is prime}\big],
```

with non-negative weights w(n). If S₂ > S₁, then for some n the inner sum exceeds 1, so at least two of the n + hᵢ are prime, and their difference is at most the width of H. Repeating for larger x gives infinitely many bounded gaps.

The weights are those of Selberg's sieve (§6.4), adapted to the product (n + h₁)⋯(n + hₖ):

```latex
w(n) = \Big(\sum_{d \,\mid\, (n+h_1)\cdots(n+h_k),\ d \le R} \lambda_d\Big)^2, \qquad \lambda_d = \mu(d)\left(\log\frac{R}{d}\right)^{k + \ell}.
```

They make w(n) large when the product has few small prime factors, so when the n + hᵢ are likely to be prime. Computing S₂ requires counting primes in arithmetic progressions with moduli d up to R², and that is where Appendix C enters.

**Level of distribution.** Say the primes have level of distribution θ if the Prime Number Theorem for progressions holds, on average over moduli q up to x to the power θ, with a good error term. The **Bombieri–Vinogradov theorem** (1965) gives every θ < 1/2, as if the Generalized Riemann Hypothesis held on average. The **Elliott–Halberstam conjecture** asserts every θ < 1.

Goldston, Pintz and Yıldırım proved in 2005 that with θ = 1/2 the method gives gaps smaller than any fixed fraction of the average, infinitely often, and that **any θ > 1/2 would give bounded gaps**. The threshold 1/2 is exactly where the Riemann Hypothesis for L-functions stops helping.

## E.3 Zhang and Maynard

Zhang's breakthrough was to prove a level of distribution slightly above 1/2, about 1/2 + 1/584, for moduli without large prime factors, which is enough for the GPY argument after modifications. It used deep bounds for exponential sums coming from Deligne's proof of the Weil conjectures (Appendix D).

James Maynard, and independently Terence Tao, found in late 2013 a different choice of weights: instead of a function of the product of the n + hᵢ, a function of the k divisors separately, optimized as a multidimensional variational problem. With it, Bombieri–Vinogradov alone gives bounded gaps, and more: for every m there are infinitely many intervals of bounded length containing m + 1 primes.

| Result | Bound on infinitely recurring gaps | Who |
| --- | --- | --- |
| 2005 | gap smaller than ε log p, for every ε | Goldston, Pintz, Yıldırım |
| 2013 | 70,000,000 | Zhang |
| 2013 | 600 | Maynard |
| 2014 | 246 | Polymath8b collaboration |
| assuming Elliott–Halberstam | 12 | Maynard |
| assuming a generalized Elliott–Halberstam | 6 | Polymath8b |

## E.4 Why not 2?

The weights w(n) are sieve weights, and the parity barrier of §6.5 applies: no sieve method that uses only the sizes of the sets A(d) can distinguish n + 2 prime from n + 2 a product of two primes. The Polymath project showed that the method, even with every conjecture about levels of distribution, cannot go below 6. Proving the twin prime conjecture will need an idea that breaks parity, as Friedlander and Iwaniec did for x² + y⁴.

At the other extreme, in 2014 Ford, Green, Konyagin, Maynard and Tao showed that gaps can be larger than a constant times log p · log log p · log log log log p / log log log p, settling a problem of Erdős; the conjecture of Cramér that gaps reach (log p)² remains open.

## E.5 Exercises

E.1 ◦ Show that {0, 2, 6, 8, 12} is admissible, and that {0, 2, 4, 6, 8} is not.

E.2 • Find the admissible k-tuple of smallest width for k = 2, 3, 4. (The widths are 2, 6 and 8.)

E.3 • Explain why S₂ > S₁ implies that some n has at least two primes among the n + hᵢ.

E.4 ★ For a 50-tuple of small width (the Polymath project used one of width 246), compute how many n ≤ 10⁸ make at least two of the n + hᵢ prime.

## E.6 Notes

A. Granville, "Primes in intervals of bounded length," *Bulletin of the American Mathematical Society* 52 (2015), is the best expository account of all of this. J. Maynard, "Small gaps between primes," *Annals of Mathematics* 181 (2015), is short and readable for the main theorem.
