---
id: appH
number: "H"
title: "Random Matrices and the Zeros"
---
The zeros of $\zeta$ on the critical line are not spaced like random points. They repel each other, in exactly the way the eigenvalues of large random Hermitian matrices do. This appendix describes that discovery, checks it against 4,490 spacings computed for this book, and explains how random matrix theory now predicts the size of $\zeta$ itself.

## Normalized spacings {#sec-H.1}

Near height $T$ the zeros have average spacing $2\pi/\log(T/2\pi)$ (@sec-21.1). To compare spacings at different heights, rescale: if $\gamma_{n}$ and $\gamma_{n+1}$ are consecutive zeros, set

$$
\delta_n = (\gamma_{n+1} - \gamma_n)\,\frac{1}{2\pi}\log\frac{\gamma_n}{2\pi},
$$

so that the $\delta_{n}$ have average 1. If zeros were independent random points (a Poisson process), the $\delta_{n}$ would follow the exponential distribution, whose density $e^{-x}$ is largest at 0: very close pairs would be common.

## The random matrix prediction {#sec-H.2}

The **Gaussian Unitary Ensemble** (GUE) is the probability distribution on $N \times N$ Hermitian matrices with density proportional to $\exp(-\operatorname{trace} \text{ of } H^{2})$. Its eigenvalues are real, and after the same rescaling, their spacings follow a distribution that vanishes quadratically at 0: eigenvalues repel. A simple and very accurate approximation to the spacing density, the **Wigner surmise**, is

$$
p(x) = \frac{32}{\pi^2}\,x^2\,e^{-4x^2/\pi}.
$$

The zeros of $\zeta$ between heights 100 and 5,000, located for this book by sign changes of the Riemann–Siegel function (there are 4,491 of them, matching $N(5000) - N(100)$ exactly), give spacings whose histogram closely follows this curve, not the exponential:

| spacing $\delta$ | 0–0.2 | 0.2–0.4 | 0.4–0.6 | 0.6–0.8 | 0.8–1.0 | 1.0–1.2 | 1.2–1.4 | 1.4–1.6 | 1.6–1.8 | 1.8–2.0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| zeros of $\zeta$ | 0.024 | 0.187 | 0.529 | 0.921 | 1.051 | 0.852 | 0.651 | 0.392 | 0.217 | 0.118 |
| Wigner surmise | 0.032 | 0.260 | 0.590 | 0.851 | 0.936 | 0.841 | 0.637 | 0.416 | 0.236 | 0.118 |
| Poisson | 0.906 | 0.742 | 0.608 | 0.497 | 0.407 | 0.333 | 0.273 | 0.224 | 0.183 | 0.150 |

![Computed for this book · zeros located by Riemann–Siegel sign changes (@app-K), bins of width 0.2](figures/figH.pdf){#fig-H}

Only 0.5% of the spacings are below 0.2, where a Poisson process would put 18%. The smallest of the 4,490 spacings is 0.089. The agreement improves at greater heights; Odlyzko's computations near the $10^{23}$-rd zero match the exact GUE distribution to within the width of a plotted line.

## Montgomery and Dyson {#sec-H.3}

In 1972 Hugh Montgomery studied the **pair correlation** of the zeros: how often two zeros (not necessarily consecutive) lie at normalized distance $u$. Assuming the Riemann Hypothesis, he proved that, for test functions with restricted Fourier support, the density of such pairs is

$$
1 - \left(\frac{\sin \pi u}{\pi u}\right)^2,
$$

and conjectured it in general. At afternoon tea at the Institute for Advanced Study, Freeman Dyson recognized this as the pair correlation of GUE eigenvalues, which he had computed a decade earlier for models of heavy atomic nuclei. The factor vanishing at $u = 0$ is the repulsion.

Katz and Sarnak (1999) extended the picture: the low-lying zeros of families of $L$-functions follow the statistics of other classical groups of matrices (unitary, symplectic, orthogonal), according to symmetries of the family, and for function fields over finite fields they proved it, using Deligne's work (@app-D).

## Moments of $\zeta$ {#sec-H.4}

Random matrix theory also predicts how large $\zeta$ is on the critical line, on average. For each $k > 0$, it is conjectured that

$$
\frac{1}{T}\int_0^T \left|\zeta\!\left(\tfrac12 + it\right)\right|^{2k}dt \;\sim\; c_k\,(\log T)^{k^2},
$$

with $c_k$ a product of an arithmetic factor and a factor computed by Keating and Snaith (2000) from the characteristic polynomials of random unitary matrices. The cases $k = 1$ (Hardy and Littlewood, 1918) and $k = 2$ (Ingham, 1926) are theorems; for $k = 3$ and 4, the Keating–Snaith formula reproduced the values previously conjectured by Conrey, Ghosh and Gonek by entirely different methods. No case with $k \ge 3$ is proved. The moments control the Lindelöf Hypothesis of @sec-21.4: if the $2k$-th moment grows only like a power of $\log T$ for every $k$, Lindelöf follows.

## Exercises {#sec-H.5}

::: {.exercise #ex-H.1 level=routine}
Check that the Wigner surmise $p(x)$ has total integral 1 and mean 1.
:::

::: {.exercise #ex-H.2 level=idea}
Show that independent uniformly random points with average spacing 1 have spacing density $e^{-x}$, and compute the probability of a spacing below 0.2.
:::

::: {.exercise #ex-H.3 level=explore}
Generate 1,000 random $50 \times 50$ GUE matrices, compute and rescale the spacings of their middle eigenvalues, and compare the histogram with the zeros of $\zeta$.
:::

::: {.exercise #ex-H.4 level=explore}
Using the zeros between heights 100 and 5,000 (Computational Project 22.2), compute the pair correlation and compare with Montgomery's formula.
:::

## Notes {#sec-H.6}

H. L. Montgomery, "The pair correlation of zeros of the zeta function," *Proceedings of Symposia in Pure Mathematics* 24 (1973). N. Katz and P. Sarnak, "Zeroes of zeta functions and symmetry," *Bulletin of the AMS* 36 (1999), is a readable survey. B. Conrey's survey in *Notices of the AMS* 50 (2003) describes the moment conjectures.
