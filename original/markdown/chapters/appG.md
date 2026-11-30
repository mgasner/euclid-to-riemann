# Appendix G. Approaches to the Riemann Hypothesis

Serious attempts on the Riemann Hypothesis share a pattern: each finds a reformulation in which the hypothesis looks like an instance of a known, provable kind of statement, and then finds that the reformulation is exactly as hard as the original. This appendix describes five of them in a page or so each. None is close to a proof; each has taught something real about ζ.

## G.1 Hilbert–Pólya: zeros as eigenvalues

If the nontrivial zeros could be written as 1/2 + iγ with the γ the eigenvalues of a self-adjoint operator on a Hilbert space, they would be real, and the hypothesis would follow, since self-adjoint operators have real spectra. The idea is attributed to Hilbert and Pólya in the 1910s, though neither published it. Three developments make it more than a slogan:

- **A proven analogue.** For a compact surface of constant negative curvature, Selberg (1956) defined a zeta function whose nontrivial zeros are given exactly by the eigenvalues of the Laplacian. The Riemann Hypothesis for it holds, apart from finitely many exceptions, *because* the Laplacian is self-adjoint. Selberg's trace formula, which relates eigenvalues to lengths of closed geodesics, has exactly the shape of the explicit formula of Chapter 19, with primes playing the role of geodesics.
- **The statistics.** The random-matrix statistics of the zeros (Appendix H) are those of eigenvalues of Hermitian matrices that are not invariant under time reversal, which constrains what the operator could be.
- **Candidates.** Berry and Keating (1999) suggested a quantization of the classical Hamiltonian xp, which reproduces the smoothed zero count of Theorem 21.1 to leading order. Alain Connes (1999) constructed a spectral interpretation using the adèles, in which the hypothesis becomes a trace formula with a positivity condition that has not been established.

## G.2 Weil's positivity criterion

In 1952 Weil recast the explicit formula as an identity, for suitable test functions h, between a sum of h over the zeros and a sum over primes plus terms from the gamma factor. He showed that the Riemann Hypothesis is equivalent to the positivity of a quadratic form: for every test function f, the explicit-formula sum applied to f convolved with its reflected conjugate is non-negative. This is precisely the shape of the statement proved by Weil himself for curves over finite fields (Appendix D), where the positivity comes from the geometry of a surface. Over ℚ, no geometric source for the positivity is known.

## G.3 Li's criterion

Xian-Jin Li showed in 1997 that the Riemann Hypothesis is equivalent to the non-negativity of the sequence

```latex
\lambda_n = \sum_{\rho}\left(1 - \left(1 - \frac{1}{\rho}\right)^{n}\right), \qquad n = 1, 2, 3, \ldots,
```

the sum taken over nontrivial zeros, paired with their conjugates. Each λₙ can also be written through the Taylor coefficients of log ξ at s = 1, so it is computable without knowing the zeros. The first is λ₁ = 1 + γ/2 − (1/2) log 4π ≈ 0.0231, and every λₙ computed so far (into the hundreds of thousands) is positive. If the hypothesis is false, some λₙ is negative, but possibly only for enormous n, so the criterion is a test rather than a proof strategy.

## G.4 Nyman and Beurling: approximation by fractional parts

B. Nyman (1950) and A. Beurling (1955) showed that the Riemann Hypothesis is equivalent to a statement of approximation theory: the constant function 1 on the interval (0, 1) can be approximated arbitrarily well, in the mean-square sense, by finite combinations of the functions x ↦ {θ/x}, the fractional parts of θ/x for 0 < θ ≤ 1. Báez-Duarte (2003) showed that θ can be restricted to the reciprocals 1/n. The connection is the integral formula of §12.1, which ties ζ to the fractional part; Beurling's theorem identifies the closure of these functions through the zeros of ζ in the half-plane σ > 1/2. The reformulation is attractive because approximation problems often have constructive solutions, but nobody has found the approximating combinations.

## G.5 The de Bruijn–Newman constant

Riemann's function ξ(1/2 + iz) is the Fourier transform of an explicit rapidly decreasing function Φ(u). Inserting a heat-flow factor gives a family

```latex
H_t(z) = \int_0^{\infty} e^{t u^2}\,\Phi(u)\cos(zu)\,du,
```

with H₀ a multiple of ξ(1/2 + iz/2). De Bruijn (1950) showed that if H\_t has only real zeros, so does H\_{t′} for t′ > t, and Newman (1976) showed there is a constant Λ such that H\_t has only real zeros exactly when t ≥ Λ. The Riemann Hypothesis is the statement **Λ ≤ 0**. Newman conjectured Λ ≥ 0, saying the hypothesis, if true, is "barely true"; Rodgers and Tao proved this in 2018, and a Polymath project showed Λ ≤ 0.22. So the hypothesis is equivalent to Λ = 0. Close pairs of zeros (Lehmer's phenomenon, §22.4) are what force Λ to be at least 0: under backward heat flow they would collide and leave the real line.

## G.6 What the attempts show

Each approach converts the hypothesis into a positivity statement, an eigenvalue statement or an approximation statement. Each is beautiful, and each is equivalent to the original by an argument that passes through the zeros, so that none supplies the missing ingredient. The proved analogues, for curves (Appendix D) and for Selberg's zeta function, succeed because a geometric object supplies the positivity. The most widely shared view is that a proof for ζ will need a geometric or spectral structure over the integers that has not yet been found.

## G.7 Exercises

G.1 • Show that if the γ are eigenvalues of a self-adjoint operator, they are real, and explain why that implies the Riemann Hypothesis.

G.2 • Show that if ρ = 1/2 + iγ, then |1 − 1/ρ| = 1, so the terms of λₙ for zeros on the line are 1 − cos(nθ) ≥ 0 for some angle θ. Why might a zero off the line make some λₙ negative?

G.3 ★ Compute λ₁ through λ₁₀ from the first 1,000 zeros and compare with the closed form for λ₁.

## G.8 Notes

E. Bombieri's Clay problem description and P. Sarnak's essay (Chapter 18, Notes) survey these approaches. J. B. Conrey, "The Riemann Hypothesis," *Notices of the AMS* 50 (2003), and the collection by Borwein and others (Chapter 20, Notes) give details and references for each.
