---
id: appD
number: "D"
title: "The Riemann Hypothesis for Curves"
---
@ch-18 asserted that the analogue of the Riemann Hypothesis for curves over finite fields is a theorem. This appendix makes that concrete. It defines the zeta function of a curve, shows that it has an Euler product, a functional equation and a critical line, and works out one example completely by hand, where the Riemann Hypothesis reduces to a fact about sums of two squares.

## The zeta function of a curve {#sec-D.1}

Let $p$ be a prime and $\mathbb{F}_q$ a finite field with $q = p^{r}$ elements. For a curve $C$ defined by polynomial equations with coefficients in $\mathbb{F}_q$, let $N_{n}$ be the number of its points with coordinates in the field with $q^{n}$ elements, including points at infinity. The **zeta function** of $C$ packages these counts:

$$
Z(C, T) = \exp\!\left(\sum_{n=1}^{\infty}\frac{N_n}{n}\,T^n\right), \qquad \zeta_C(s) = Z(C, q^{-s}).
$$

Grouping points into orbits under the Frobenius map $x \mapsto x^{q}$ gives an Euler product over "closed points" of $C$, the analogues of primes, each with a norm equal to $q$ to the power of its degree (@ex-D.2). So $\zeta_C$ is built exactly like $\zeta$: a product over primes of $1/(1 - N(P)^{-s})$.

**The simplest example.** For the projective line, $N_{n} = q^{n} + 1$, and summing the series,

$$
Z(\mathbb{P}^1, T) = \frac{1}{(1 - T)(1 - qT)}.
$$

It has poles at $T = 1$ and $T = 1/q$, that is at $s = 0$ and $s = 1$, like $\zeta$, and no zeros at all.

## Elliptic curves and Hasse's theorem {#sec-D.2}

For an elliptic curve $E$ over $\mathbb{F}_q$, a smooth curve $y^{2} = x^{3} + ax + b$, the zeta function is a rational function:

$$
Z(E, T) = \frac{1 - a\,T + q\,T^2}{(1 - T)(1 - qT)}, \qquad a = q + 1 - N_1.
$$

Factor the numerator as $(1 - \alpha T)(1 - \bar\alpha T)$, with $\alpha + \bar\alpha = a$ and $\alpha\bar\alpha = q$. Then every count is determined by $\alpha$:

$$
N_n = q^n + 1 - \alpha^n - \bar\alpha^n.
$$

The substitution $T \mapsto 1/(qT)$ leaves $Z$ unchanged, which in the variable $s$ is the symmetry $s \mapsto 1 - s$: a functional equation with critical line $\operatorname{Re} s = 1/2$. The zeros of $\zeta_E$ occur where $q^{s} = \alpha$ or $\bar\alpha$. They lie on the critical line exactly when $|\alpha| = \sqrt{q}$, which (since $\alpha\bar\alpha = q$) happens exactly when $\alpha$ is not real, that is when

$$
|a| = |q + 1 - N_1| \le 2\sqrt{q}.
$$

This is **Hasse's theorem** (1933), and it is the Riemann Hypothesis for $E$. Its arithmetic meaning: the number of points on the curve deviates from the naive $q + 1$ by at most $2\sqrt{q}$, a square-root error term exactly as in von Koch's form of the classical hypothesis (@sec-20.1).

## A worked example {#sec-D.3}

Take $E: y^{2} = x^{3} - x$ over $\mathbb{F}_p$ for an odd prime $p$.

**When $p \equiv 3 \pmod{4}$.** The map $x \mapsto -x$ changes the sign of $x^{3} - x$, and $-1$ is not a square mod $p$. So for each $x \ne 0, \pm 1$, exactly one of $x$ and $-x$ makes $x^{3} - x$ a non-zero square, giving two points; together with the three points with $y = 0$ and the point at infinity, $N_{1} = p + 1$, so $a = 0$. The Riemann Hypothesis holds trivially, as $|0| \le 2\sqrt{p}$.

**When $p \equiv 1 \pmod{4}$.** By Fermat's two-squares theorem, $p = u^{2} + v^{2}$ with $u$ odd, and Gauss proved that $a = \pm 2u$, the sign fixed by a congruence. Then $|a| = 2u < 2\sqrt{u^{2} + v^{2}} = 2\sqrt{p}$, so the Riemann Hypothesis follows from the fact that $v \ne 0$. Computing the counts directly:

| $p$ | $N_{1}$ | $a$ | $p = u^{2} + v^{2}$ | $2\sqrt{p}$ |
| --- | --- | --- | --- | --- |
| 5 | 8 | $-2$ | $1^{2} + 2^{2}$ | 4.47 |
| 7 | 8 | 0 | ($p \equiv 3 \bmod 4$) | 5.29 |
| 13 | 8 | 6 | $3^{2} + 2^{2}$ | 7.21 |
| 17 | 16 | 2 | $1^{2} + 4^{2}$ | 8.25 |
| 29 | 40 | $-10$ | $5^{2} + 2^{2}$ | 10.77 |
| 41 | 32 | 10 | $5^{2} + 4^{2}$ | 12.81 |
| 101 | 104 | $-2$ | $1^{2} + 10^{2}$ | 20.10 |

In every case $|a| = 2u$ when $p \equiv 1 \pmod{4}$, and the bound holds. For this curve the zeros of the zeta function can be written down exactly: $\alpha = \pm(u \pm iv) \cdot (\text{a unit})$, a Gaussian integer of norm $p$. The Riemann Hypothesis for the curve is the statement that the Gaussian prime above $p$ has absolute value $\sqrt{p}$, which is obvious once $\alpha$ has been identified.

## Weil, Deligne, and the integers {#sec-D.4}

André Weil proved the Riemann Hypothesis for every smooth projective curve over a finite field in 1948, and conjectured analogues for varieties of any dimension. Pierre Deligne proved them in 1974, using Grothendieck's étale cohomology. In each case the proof expresses the zeros as eigenvalues of the Frobenius map acting on a cohomology group, and bounds them using a positivity property.

Nothing of this is known over $\mathbb{Q}$. There is no finite field underneath the integers, no Frobenius map acting on $\zeta$, and no cohomology in which the zeros of $\zeta$ appear as eigenvalues. Many proposed approaches to the classical hypothesis, including the search for a "field with one element" and Connes's work (@app-G), aim to construct such a structure. The finite-field theorem is the strongest evidence that the hypothesis is a natural statement, and the clearest hint at what a proof might look like.

## Exercises {#sec-D.5}

::: {.exercise #ex-D.1 level=routine}
Verify the table above for $p = 5$ and $p = 13$ by listing the points.
:::

::: {.exercise #ex-D.2 level=idea}
Show that if the closed points of $C$ of degree $d$ number $M_{n}$, then $N_{n}$ is the sum of $d \cdot M_d$ over the divisors $d$ of $n$, and deduce the Euler product for $Z(C, T)$.
:::

::: {.exercise #ex-D.3 level=idea}
For $E: y^{2} = x^{3} - x$ over $\mathbb{F}_{5}$, compute $N_{2}$ from the formula $N_{n} = q^{n} + 1 - \alpha^{n} - \overline{\alpha}^{n}$, and check it by counting points over the field with 25 elements.
:::

::: {.exercise #ex-D.4 level=explore}
Count points on $y^{2} = x^{3} + x + 1$ (@sec-18.5) for all primes $p$ up to $10^{5}$ and plot $a(p)/(2\sqrt{p})$. The values all lie in $[-1, 1]$. Compare their distribution with the semicircle law predicted by the Sato–Tate conjecture, proved in 2011.
:::

## Notes {#sec-D.6}

K. Ireland and M. Rosen, *A Classical Introduction to Modern Number Theory*, Chapters 8, 10 and 11, compute zeta functions of curves like those of @sec-D.3 using Gauss and Jacobi sums, and prove the Riemann Hypothesis in those cases. J. H. Silverman and J. Tate, *Rational Points on Elliptic Curves* (2nd ed., 2015), is a gentle introduction to elliptic curves over finite fields.
