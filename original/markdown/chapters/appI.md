# Appendix I. The Elementary Proof of the Prime Number Theorem

For half a century after 1896, every proof of the Prime Number Theorem used complex analysis, and it was widely believed that none could avoid it. In 1948 Atle Selberg and Paul Erdős found a proof using only real numbers, sums and elementary estimates. This appendix outlines it, explains what "elementary" means here, and recounts the dispute that followed.

## I.1 Why it was thought impossible

The Prime Number Theorem is equivalent to the absence of zeros of ζ on the line σ = 1 (§14.1), a statement about a complex function. Hardy remarked in 1921 that an elementary proof, if found, would show that "the theory is far more superficial than we have supposed," and that he thought it unlikely. The elementary proof does not refute the equivalence; it proves the non-vanishing indirectly, by establishing the conclusion first.

## I.2 Selberg's symmetry formula

The key identity is a weighted version of Chebyshev's estimates in which the error is of the same size as the main term's correction, not larger.

**Theorem I.1 (Selberg, 1948).** For x ≥ 2,

```latex
\theta(x)\log x + \sum_{p \le x}\log p\;\theta\!\left(\frac{x}{p}\right) = 2x\log x + O(x).
```

*Idea of the proof.* Define Λ₂ = μ \* (log)², the Dirichlet convolution of μ with the square of the logarithm. From log = 1 \* Λ one finds Λ₂(n) = Λ(n) log n + Σ Λ(d)Λ(n/d) over d | n, so the sum of Λ₂(n) over n ≤ x is essentially the left side of the formula. On the other hand, writing it as the sum over d ≤ x of μ(d) times the sum of (log m)² over m ≤ x/d, and using Euler–Maclaurin for the inner sums together with the elementary estimates of Chapter 5 for sums of μ(d)/d and μ(d) log d/d, the main terms collapse to 2x log x. Only real-variable bounds are used. ∎

The formula says that primes, weighted by log p, and products of two primes, weighted by log p log q, together have density exactly 2 log x. It cannot separate the two contributions, which is the parity phenomenon of §6.5. If one ignores the second sum, it says θ(x) is at most about 2x, which is Chebyshev's bound; the content lies in the interaction of the two terms.

## I.3 From the symmetry formula to θ(x) \~ x

Write θ(x) = x + R(x). Substituting into Theorem I.1 and using Mertens' theorem (the sum of log p/p over p ≤ x is log x + O(1)) gives

```latex
R(x)\log x = -\sum_{p \le x}\log p\;R\!\left(\frac{x}{p}\right) + O(x).
```

Taking absolute values and iterating the formula once, Selberg obtained an inequality expressing |R(x)| log x as an average of values |R(x/n)| over a range of n, weighted so that the total weight is log x. Erdős's contribution was an elementary argument showing that the primes cannot cluster too much at any scale: there are primes in (x, (1 + δ)x\] for every δ > 0 and large x. Combined, these show that if the lim sup of |R(x)|/x were some positive α, the averaging would produce values below α on a set of positive logarithmic density, and the inequality would force the lim sup to be strictly smaller than α. So α = 0, and θ(x) \~ x. ∎

Selberg soon found a way to avoid Erdős's lemma, and the published proofs differ in this step. Later simplifications, by Wright, Levinson and others, reduced the argument to about ten pages; it remains longer than Newman's proof of Chapter 15.

## I.4 The dispute

Selberg found the symmetry formula in March 1948 at the Institute for Advanced Study. He mentioned it to Paul Turán, who presented it, with Selberg's permission, in a seminar that Erdős attended. Erdős used it to prove his lemma on primes in short intervals, and Selberg, using Erdős's result, completed a proof of the Prime Number Theorem; within days each had also found a way to the theorem. The two disagreed about whether to publish jointly. They published separately in 1949, Selberg in the *Annals of Mathematics* and Erdős in the *Proceedings of the National Academy of Sciences*, and the episode left lasting bitterness. Selberg received the Fields Medal in 1950, in part for this work; Erdős received the Wolf Prize in 1983.

The historical accounts, by Goldfeld (2004) and by Baas and Skau (2008), drawing on letters, agree on the sequence of events and differ in emphasis. Both mathematicians' contributions are part of the proof that is taught today.

## I.5 What the elementary proof teaches

The elementary proof gives no information about zeros, error terms or the Riemann Hypothesis, and its error terms are much weaker than those from complex analysis. Its importance lies elsewhere. It showed that the Prime Number Theorem is a consequence of multiplicative structure alone; it gave a model for later elementary methods, including Selberg's sieve (§6.4) and the work of Granville and Soundararajan on "pretentious" multiplicative functions, which re-derives much of analytic number theory without zeros; and it settled Hardy's question in the opposite direction to his guess.

## I.6 Exercises

I.1 • Show that Λ₂(n) = Λ(n) log n + Σ Λ(d)Λ(n/d), starting from log = 1 \* Λ and differentiating Dirichlet series.

I.2 • Show that Λ₂(n) is non-zero only when n has at most two distinct prime factors.

I.3 ★ Compute both sides of Selberg's formula for x up to 10⁷ and plot their ratio.

## I.7 Notes

A. Selberg, "An elementary proof of the prime-number theorem," *Annals of Mathematics* 50 (1949). H. G. Diamond, "Elementary methods in the study of the distribution of prime numbers," *Bulletin of the AMS* 7 (1982), surveys the subject. D. Goldfeld, "The elementary proof of the prime number theorem: an historical perspective," in *Number Theory: New York Seminar 2003* (2004); N. A. Baas and C. F. Skau, "The lord of the numbers, Atle Selberg," *Bulletin of the AMS* 45 (2008).
