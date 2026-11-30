---
id: appG
number: "G"
title: "Approaches to the Riemann Hypothesis"
---
Serious attempts on the Riemann Hypothesis share a pattern: each finds a reformulation in which the hypothesis looks like an instance of a known, provable kind of statement, and then finds that the reformulation is exactly as hard as the original. This appendix describes five of them in a page or so each. None is close to a proof; each has taught something real about $\zeta$.

## Hilbert–Pólya: zeros as eigenvalues {#sec-G.1}

If the nontrivial zeros could be written as $1/2 + i\gamma$ with the $\gamma$ the eigenvalues of a self-adjoint operator on a Hilbert space, they would be real, and the hypothesis would follow, since self-adjoint operators have real spectra. The idea is attributed to Hilbert and Pólya in the 1910s, though neither published it. Three developments make it more than a slogan:

- **A proven analogue.** For a compact surface of constant negative curvature, Selberg (1956) defined a zeta function whose nontrivial zeros are given exactly by the eigenvalues of the Laplacian. The Riemann Hypothesis for it holds, apart from finitely many exceptions, *because* the Laplacian is self-adjoint. Selberg's trace formula, which relates eigenvalues to lengths of closed geodesics, has exactly the shape of the explicit formula of @ch-19, with primes playing the role of geodesics.
- **The statistics.** The random-matrix statistics of the zeros (@app-H) are those of eigenvalues of Hermitian matrices that are not invariant under time reversal, which constrains what the operator could be.
- **Candidates.** Berry and Keating (1999) suggested a quantization of the classical Hamiltonian $xp$, which reproduces the smoothed zero count of @thm-21.1 to leading order. Alain Connes (1999) constructed a spectral interpretation using the adèles, in which the hypothesis becomes a trace formula with a positivity condition that has not been established.

## Weil's positivity criterion {#sec-G.2}

In 1952 Weil recast the explicit formula as an identity, for suitable test functions $h$, between a sum of $h$ over the zeros and a sum over primes plus terms from the gamma factor. He showed that the Riemann Hypothesis is equivalent to the positivity of a quadratic form: for every test function $f$, the explicit-formula sum applied to $f$ convolved with its reflected conjugate is non-negative. This is precisely the shape of the statement proved by Weil himself for curves over finite fields (@app-D), where the positivity comes from the geometry of a surface. Over $\mathbb{Q}$, no geometric source for the positivity is known.

## Li's criterion {#sec-G.3}

Xian-Jin Li showed in 1997 that the Riemann Hypothesis is equivalent to the non-negativity of the sequence

$$
\lambda_n = \sum_{\rho}\left(1 - \left(1 - \frac{1}{\rho}\right)^{n}\right), \qquad n = 1, 2, 3, \ldots,
$$

the sum taken over nontrivial zeros, paired with their conjugates. Each $\lambda_{n}$ can also be written through the Taylor coefficients of $\log \xi$ at $s = 1$, so it is computable without knowing the zeros. The first is $\lambda_{1} = 1 + \gamma/2 - (1/2) \log 4\pi \approx 0.0231$, and every $\lambda_{n}$ computed so far (into the hundreds of thousands) is positive. If the hypothesis is false, some $\lambda_{n}$ is negative, but possibly only for enormous $n$, so the criterion is a test rather than a proof strategy.

## Nyman and Beurling: approximation by fractional parts {#sec-G.4}

B. Nyman (1950) and A. Beurling (1955) showed that the Riemann Hypothesis is equivalent to a statement of approximation theory: the constant function 1 on the interval $(0, 1)$ can be approximated arbitrarily well, in the mean-square sense, by finite combinations of the functions $x \mapsto \{\theta/x\}$, the fractional parts of $\theta/x$ for $0 < \theta \le 1$. Báez-Duarte (2003) showed that $\theta$ can be restricted to the reciprocals $1/n$. The connection is the integral formula of @sec-12.1, which ties $\zeta$ to the fractional part; Beurling's theorem identifies the closure of these functions through the zeros of $\zeta$ in the half-plane $\sigma > 1/2$. The reformulation is attractive because approximation problems often have constructive solutions, but nobody has found the approximating combinations.

## The de Bruijn–Newman constant {#sec-G.5}

Riemann's function $\xi(1/2 + iz)$ is the Fourier transform of an explicit rapidly decreasing function $\Phi(u)$. Inserting a heat-flow factor gives a family

$$
H_t(z) = \int_0^{\infty} e^{t u^2}\,\Phi(u)\cos(zu)\,du,
$$

with $H_{0}$ a multiple of $\xi(1/2 + iz/2)$. De Bruijn (1950) showed that if $H_t$ has only real zeros, so does $H_{t'}$ for $t' > t$, and Newman (1976) showed there is a constant $\Lambda$ such that $H_t$ has only real zeros exactly when $t \ge \Lambda$. The Riemann Hypothesis is the statement **$\Lambda \le 0$**. Newman conjectured $\Lambda \ge 0$, saying the hypothesis, if true, is "barely true"; Rodgers and Tao proved this in 2018, and a Polymath project showed $\Lambda \le 0.22$. So the hypothesis is equivalent to $\Lambda = 0$. Close pairs of zeros (Lehmer's phenomenon, @sec-22.4) are what force $\Lambda$ to be at least 0: under backward heat flow they would collide and leave the real line.

## What the attempts show {#sec-G.6}

Each approach converts the hypothesis into a positivity statement, an eigenvalue statement or an approximation statement. Each is beautiful, and each is equivalent to the original by an argument that passes through the zeros, so that none supplies the missing ingredient. The proved analogues, for curves (@app-D) and for Selberg's zeta function, succeed because a geometric object supplies the positivity. The most widely shared view is that a proof for $\zeta$ will need a geometric or spectral structure over the integers that has not yet been found.

## Exercises {#sec-G.7}

::: {.exercise #ex-G.1 level=idea}
Show that if the $\gamma$ are eigenvalues of a self-adjoint operator, they are real, and explain why that implies the Riemann Hypothesis.
:::

::: {.exercise #ex-G.2 level=idea}
Show that if $\rho = 1/2 + i\gamma$, then $|1 - 1/\rho| = 1$, so the terms of $\lambda_{n}$ for zeros on the line are $1 - \cos(n\theta) \ge 0$ for some angle $\theta$. Why might a zero off the line make some $\lambda_{n}$ negative?
:::

::: {.exercise #ex-G.3 level=explore}
Compute $\lambda_{1}$ through $\lambda_{10}$ from the first 1,000 zeros and compare with the closed form for $\lambda_{1}$.
:::

## Notes {#sec-G.8}

E. Bombieri's Clay problem description and P. Sarnak's essay (@ch-18, Notes) survey these approaches. J. B. Conrey, "The Riemann Hypothesis," *Notices of the AMS* 50 (2003), and the collection by Borwein and others (@ch-20, Notes) give details and references for each.
