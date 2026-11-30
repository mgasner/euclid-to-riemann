# Appendix D. The Riemann Hypothesis for Curves

Chapter 18 asserted that the analogue of the Riemann Hypothesis for curves over finite fields is a theorem. This appendix makes that concrete. It defines the zeta function of a curve, shows that it has an Euler product, a functional equation and a critical line, and works out one example completely by hand, where the Riemann Hypothesis reduces to a fact about sums of two squares.

## D.1 The zeta function of a curve

Let p be a prime and 𝔽\_q a finite field with q = pʳ elements. For a curve C defined by polynomial equations with coefficients in 𝔽\_q, let Nₙ be the number of its points with coordinates in the field with qⁿ elements, including points at infinity. The **zeta function** of C packages these counts:

```latex
Z(C, T) = \exp\!\left(\sum_{n=1}^{\infty}\frac{N_n}{n}\,T^n\right), \qquad \zeta_C(s) = Z(C, q^{-s}).
```

Grouping points into orbits under the Frobenius map x ↦ x to the power q gives an Euler product over "closed points" of C, the analogues of primes, each with a norm equal to q to the power of its degree (Exercise D.2). So ζ\_C is built exactly like ζ: a product over primes of 1/(1 − N(P)⁻ˢ).

**The simplest example.** For the projective line, Nₙ = qⁿ + 1, and summing the series,

```latex
Z(\mathbb{P}^1, T) = \frac{1}{(1 - T)(1 - qT)}.
```

It has poles at T = 1 and T = 1/q, that is at s = 0 and s = 1, like ζ, and no zeros at all.

## D.2 Elliptic curves and Hasse's theorem

For an elliptic curve E over 𝔽\_q, a smooth curve y² = x³ + ax + b, the zeta function is a rational function:

```latex
Z(E, T) = \frac{1 - a\,T + q\,T^2}{(1 - T)(1 - qT)}, \qquad a = q + 1 - N_1.
```

Factor the numerator as (1 − αT)(1 − ᾱT), with α + ᾱ = a and αᾱ = q. Then every count is determined by α:

```latex
N_n = q^n + 1 - \alpha^n - \bar\alpha^n.
```

The substitution T ↦ 1/(qT) leaves Z unchanged, which in the variable s is the symmetry s ↦ 1 − s: a functional equation with critical line Re s = 1/2. The zeros of ζ\_E occur where qˢ = α or ᾱ. They lie on the critical line exactly when |α| = √q, which (since αᾱ = q) happens exactly when α is not real, that is when

```latex
|a| = |q + 1 - N_1| \le 2\sqrt{q}.
```

This is **Hasse's theorem** (1933), and it is the Riemann Hypothesis for E. Its arithmetic meaning: the number of points on the curve deviates from the naive q + 1 by at most 2√q, a square-root error term exactly as in von Koch's form of the classical hypothesis (§20.1).

## D.3 A worked example

Take E: y² = x³ − x over 𝔽\_p for an odd prime p.

**When p ≡ 3 (mod 4).** The map x ↦ −x changes the sign of x³ − x, and −1 is not a square mod p. So for each x ≠ 0, ±1, exactly one of x and −x makes x³ − x a non-zero square, giving two points; together with the three points with y = 0 and the point at infinity, N₁ = p + 1, so a = 0. The Riemann Hypothesis holds trivially, as |0| ≤ 2√p.

**When p ≡ 1 (mod 4).** By Fermat's two-squares theorem, p = u² + v² with u odd, and Gauss proved that a = ±2u, the sign fixed by a congruence. Then |a| = 2u < 2√(u² + v²) = 2√p, so the Riemann Hypothesis follows from the fact that v ≠ 0. Computing the counts directly:

| p | N₁ | a | p = u² + v² | 2√p |
| --- | --- | --- | --- | --- |
| 5 | 8 | −2 | 1² + 2² | 4.47 |
| 7 | 8 | 0 | (p ≡ 3 mod 4) | 5.29 |
| 13 | 8 | 6 | 3² + 2² | 7.21 |
| 17 | 16 | 2 | 1² + 4² | 8.25 |
| 29 | 40 | −10 | 5² + 2² | 10.77 |
| 41 | 32 | 10 | 5² + 4² | 12.81 |
| 101 | 104 | −2 | 1² + 10² | 20.10 |

In every case |a| = 2u when p ≡ 1 (mod 4), and the bound holds. For this curve the zeros of the zeta function can be written down exactly: α = ±(u ± iv)·(a unit), a Gaussian integer of norm p. The Riemann Hypothesis for the curve is the statement that the Gaussian prime above p has absolute value √p, which is obvious once α has been identified.

## D.4 Weil, Deligne, and the integers

André Weil proved the Riemann Hypothesis for every smooth projective curve over a finite field in 1948, and conjectured analogues for varieties of any dimension. Pierre Deligne proved them in 1974, using Grothendieck's étale cohomology. In each case the proof expresses the zeros as eigenvalues of the Frobenius map acting on a cohomology group, and bounds them using a positivity property.

Nothing of this is known over ℚ. There is no finite field underneath the integers, no Frobenius map acting on ζ, and no cohomology in which the zeros of ζ appear as eigenvalues. Many proposed approaches to the classical hypothesis, including the search for a "field with one element" and Connes's work (Appendix G), aim to construct such a structure. The finite-field theorem is the strongest evidence that the hypothesis is a natural statement, and the clearest hint at what a proof might look like.

## D.5 Exercises

D.1 ◦ Verify the table above for p = 5 and p = 13 by listing the points.

D.2 • Show that if the closed points of C of degree d number Mₙ, then Nₙ is the sum of d·M\_d over the divisors d of n, and deduce the Euler product for Z(C, T).

D.3 • For E: y² = x³ − x over 𝔽₅, compute N₂ from the formula Nₙ = qⁿ + 1 − αⁿ − ᾱⁿ, and check it by counting points over the field with 25 elements.

D.4 ★ Count points on y² = x³ + x + 1 (§18.5) for all primes p up to 10⁵ and plot a(p)/(2√p). The values all lie in \[−1, 1\]. Compare their distribution with the semicircle law predicted by the Sato–Tate conjecture, proved in 2011.

## D.6 Notes

K. Ireland and M. Rosen, *A Classical Introduction to Modern Number Theory*, Chapters 8, 10 and 11, compute zeta functions of curves like those of §D.3 using Gauss and Jacobi sums, and prove the Riemann Hypothesis in those cases. J. H. Silverman and J. Tate, *Rational Points on Elliptic Curves* (2nd ed., 2015), is a gentle introduction to elliptic curves over finite fields.
