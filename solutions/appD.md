---
file: appD
---

:::: {.solution for="ex-D.1" status="draft"}
**Setup.** The curve is $E: y^2 = x^3 - x$ over $\mathbb{F}_p$. We count:

- the affine solutions $(x,y)\in\mathbb{F}_p^2$, and
- the points at infinity.

For the points at infinity, the projective closure is $y^2z = x^3 - xz^2$. Setting $z=0$ forces $x^3=0$, so there is exactly one point at infinity, $[0:1:0]$.

For each $x\in\mathbb{F}_p$, put $f(x)=x^3-x$. The value $x$ contributes:

- one point if $f(x)=0$,
- two points $(x,\pm y)$ if $f(x)$ is a non-zero square,
- no points if $f(x)$ is a non-square.

Since $f(x)=x(x-1)(x+1)$, the values $x=0,1,-1$ always give the three points with $y=0$.

Then $a = p+1-N_1$ (§D.2), and we check that $|a|=2u$ where $p=u^2+v^2$ with $u$ odd, and that $|a|\le 2\sqrt p$.

---

**$p=5$.** The non-zero squares mod 5 are $1^2=1$ and $2^2=4$, so they are $\{1,4\}$, with $\pm1$ the roots of 1 and $\pm2$ the roots of 4.

| $x$ | $x^3-x \bmod 5$ | square? | points |
|---|---|---|---|
| 0 | 0 | — | $(0,0)$ |
| 1 | 0 | — | $(1,0)$ |
| 2 | $6\equiv 1$ | yes | $(2,1),(2,4)$ |
| 3 | $24\equiv 4$ | yes | $(3,2),(3,3)$ |
| 4 | $60\equiv 0$ | — | $(4,0)$ |

- There are 7 affine points; adding $\infty$ gives $N_1=8$.
- Hence $a=5+1-8=-2$.
- $5=1^2+2^2$, so $u=1$, $v=2$, and $|a|=2=2u$.
- $2\sqrt5\approx 2\times 2.2361=4.47$, and $2\le 4.47$.

This matches the table row $(5,\,8,\,-2,\,1^2+2^2,\,4.47)$.

---

**$p=13$.** The squares mod 13 are:

- $1^2=1$, $2^2=4$, $3^2=9$, $4^2=16\equiv3$, $5^2=25\equiv12$, $6^2=36\equiv10$.
- So the non-zero squares are $\{1,3,4,9,10,12\}$.
- The non-squares are $\{2,5,6,7,8,11\}$.

| $x$ | $x^3-x \bmod 13$ | square? | points |
|---|---|---|---|
| 0 | 0 | — | $(0,0)$ |
| 1 | 0 | — | $(1,0)$ |
| 2 | 6 | no | — |
| 3 | $24\equiv 11$ | no | — |
| 4 | $60\equiv 8$ | no | — |
| 5 | $120\equiv 3$ | yes ($\pm4$) | $(5,4),(5,9)$ |
| 6 | $210\equiv 2$ | no | — |
| 7 | $336\equiv 11$ | no | — |
| 8 | $504\equiv 10$ | yes ($\pm6$) | $(8,6),(8,7)$ |
| 9 | $720\equiv 5$ | no | — |
| 10 | $990\equiv 2$ | no | — |
| 11 | $1320\equiv 7$ | no | — |
| 12 | $1716\equiv 0$ | — | $(12,0)$ |

A consistency check: $f(-x)=-f(x)$, and $-1\equiv 12$ is a square mod 13. So $x$ and $-x$ must have the same square status. This holds for the pairs $\{2,11\},\{3,10\},\{4,9\},\{6,7\}$ (both non-squares) and $\{5,8\}$ (both squares). One can also check the points directly: $4^2=16\equiv3$ and $6^2=36\equiv10$.

- There are $3+2+2=7$ affine points; adding $\infty$ gives $N_1=8$.
- Hence $a=13+1-8=6$.
- $13=3^2+2^2$, so $u=3$, $v=2$, and $|a|=6=2u$.
- $2\sqrt{13}\approx 2\times3.6056=7.21$, and $6\le 7.21$.

This matches the table row $(13,\,8,\,6,\,3^2+2^2,\,7.21)$.

**Conclusion.** Both rows of the table are correct:

- $N_1=8$ in both cases.
- $a=-2$ for $p=5$ and $a=6$ for $p=13$.
- $|a|=2u$ in both cases.
- Hasse's bound $|a|\le2\sqrt p$ (§D.2) holds strictly.

::: rubric
- **Essential facts a correct answer must contain:**
  - The single point at infinity is counted, giving $N_1 = (\text{affine count}) + 1$.
  - The three points with $y=0$ at $x=0,\pm1$ are counted once each, not twice.
  - The correct set of squares is used: $\{1,4\}$ mod 5 and $\{1,3,4,9,10,12\}$ mod 13. Equivalently, Euler's criterion or a Legendre-symbol computation is applied correctly.
  - $p=5$: the affine points are $(0,0),(1,0),(4,0),(2,\pm1),(3,\pm2)$. This gives $N_1=8$ and $a=-2$.
  - $p=13$: the affine points are $(0,0),(1,0),(12,0),(5,\pm4),(8,\pm6)$. This gives $N_1=8$ and $a=6$.
  - $a=p+1-N_1$ is computed with the correct sign.
  - The answer checks $|a|=2u$ using $5=1^2+2^2$ and $13=3^2+2^2$.
  - The answer checks $|a|\le 2\sqrt p$, with $2\sqrt5\approx4.47$ and $2\sqrt{13}\approx7.21$.
- **Acceptable alternatives:**
  - Writing $y=4$ as $y=-1$, and so on.
  - Using the symmetry $f(-x)=-f(x)$ to halve the work. This is valid because $-1$ is a square for $p\equiv1\pmod4$.
  - Counting via $N_1 = p+1+\sum_x \left(\frac{x^3-x}{p}\right)$, provided the individual values are shown.
  - An explicit point list is requested by the exercise. An answer giving only the counts per $x$ with the correct values of $x^3-x$ is a minor omission.
- **Common mistakes:**
  - Forgetting the point at infinity, which gives $N_1=7$ and $a=-1$ or $7$. This is a significant error, though the answer is still partly correct if the affine work is right.
  - Wrong reductions mod 13, or a wrong list of squares. This leads to extra or missing points and is significant.
  - Counting $y=0$ points twice. This is significant.
  - A sign error writing $a=N_1-p-1$. This is minor if $|a|$ and the bound are still verified correctly.
  - Omitting the $u^2+v^2$ or $2\sqrt p$ check. This is minor.
- **Verdicts:**
  - **Correct:** both point lists are right; $N_1=8$, $a=-2$ and $N_1=8$, $a=6$ are obtained; the two-squares relation and the bound are checked.
  - **Partly correct:** one prime is done correctly, or both are done with a single systematic slip (for example, the missing point at infinity) and otherwise sound work.
  - **Incorrect:** the points are not listed or computed, the counts are wrong for both primes, or the table values are merely asserted without verification.
:::
::::

:::: {.solution for="ex-D.2" status="draft"}
**Note for the author:** the statement contains a typo: "the closed points of $C$ of degree $d$ number $M_{n}$" should read "number $M_{d}$". The chapter also defines closed points only informally ("orbits under the Frobenius map", §D.1). The solution below makes that definition precise. It treats the curve projectively, so that points at infinity are included as in §D.1.

**Setup and definitions.**

Fix an algebraic closure $\overline{\mathbb{F}}_q$ of $\mathbb{F}_q$. We use two standard facts about finite fields:

- $\mathbb{F}_{q^n}=\{x\in\overline{\mathbb{F}}_q : x^{q^n}=x\}$.
- $\mathbb{F}_{q^d}\subseteq\mathbb{F}_{q^n}$ whenever $d\mid n$.

Let $C$ be cut out of projective space $\mathbb{P}^m$ by homogeneous polynomials $f_1,\dots,f_k$ with coefficients in $\mathbb{F}_q$. Its points are the points $P=[x_0:\dots:x_m]$ with $x_i\in\overline{\mathbb{F}}_q$ and all $f_j(P)=0$. $N_n$ counts those having a representative with coordinates in $\mathbb{F}_{q^n}$.

The **Frobenius map** is $\varphi[x_0:\dots:x_m]=[x_0^q:\dots:x_m^q]$. It has three basic properties.

1. *$\varphi$ is well defined and maps $C$ to $C$.* Scaling by $\lambda$ changes $\varphi(P)$ by $\lambda^q$, so $\varphi$ is well defined. In characteristic $p$ we have $(a+b)^q=a^q+b^q$, and $c^q=c$ for $c\in\mathbb{F}_q$. Hence $f_j(\varphi P)=f_j(P)^q=0$.

2. *$\varphi$ is injective on points.* This holds because $x\mapsto x^q$ is injective on $\overline{\mathbb{F}}_q$.

3. *$P$ is defined over $\mathbb{F}_{q^n}$ if and only if $\varphi^n(P)=P$.* Scale $P$ so that its first nonzero coordinate is $1$. Then $\varphi^n(P)=P$ means each coordinate satisfies $x_i^{q^n}=x_i$, that is, $x_i\in\mathbb{F}_{q^n}$.

Every point of $C$ is defined over some $\mathbb{F}_{q^n}$. Its $\varphi$-orbit is therefore finite.

- A **closed point of degree $d$** is a $\varphi$-orbit of size $d$.
- Its **norm** is $N(\mathfrak{P})=q^{d}$.
- $M_d$ denotes the number of closed points of degree $d$.

**Step 1: orbits and fields.** Let $P$ have orbit of size $d$. Since $\varphi$ is injective, $d$ is the least $d\ge1$ with $\varphi^d(P)=P$. We claim that $\varphi^n(P)=P$ if and only if $d\mid n$.

- If $d\mid n$, then clearly $\varphi^n(P)=P$.
- Conversely, suppose $\varphi^n(P)=P$. Write $n=kd+r$ with $0\le r<d$. Then $P=\varphi^n(P)=\varphi^r(\varphi^{kd}(P))=\varphi^r(P)$. Minimality of $d$ forces $r=0$.

The orbit size is the same for every point of the orbit, since $\varphi^d(\varphi P)=\varphi(\varphi^dP)$. So by fact 3, the points of a closed point of degree $d$ are defined over $\mathbb{F}_{q^n}$ exactly when $d\mid n$.

In particular every closed point of degree $d$ lies inside $C(\mathbb{F}_{q^d})$. That is a finite set, so $M_d\le N_d<\infty$.

**Step 2: the counting formula.** The set $C(\mathbb{F}_{q^n})$ is $\varphi$-stable. By Step 1 it is the disjoint union of the orbits of size $d$ for $d\mid n$, and each such orbit contributes exactly $d$ points. Hence

$$
N_n=\sum_{d\mid n} d\,M_d .
$$

*Check with $\mathbb{P}^1$:* $N_1=q+1$ gives $M_1=q+1$. Then $N_2=q^2+1=M_1+2M_2$ gives $M_2=(q^2-q)/2$. This is indeed the number of monic irreducible quadratics over $\mathbb{F}_q$, each giving a conjugate pair of points.

**Step 3: the Euler product.** First we need convergence. The set $\mathbb{P}^m(\mathbb{F}_{q^n})$ has $(q^{n(m+1)}-1)/(q^n-1)\le 2q^{nm}$ elements. So $N_n\le 2Q^n$ with $Q=q^m$, and the series $\sum N_nT^n/n$ converges absolutely for $|T|<1/Q$. Take $0\le T<1/Q$.

Substitute Step 2 and write $n=dk$:

$$
\sum_{n\ge1}\frac{N_n}{n}T^n=\sum_{n\ge1}\sum_{d\mid n}\frac{d\,M_d}{n}T^n
=\sum_{d\ge1}M_d\sum_{k\ge1}\frac{d}{dk}\,T^{dk}
=\sum_{d\ge1}M_d\sum_{k\ge1}\frac{(T^d)^k}{k}
=\sum_{d\ge1}M_d\bigl(-\log(1-T^d)\bigr).
$$

The rearrangement is legitimate because all terms are non-negative and the original series converges. The last equality is the series $-\log(1-w)=\sum_{k\ge1}w^k/k$ for $0\le w<1$.

Now exponentiate. The exponential of a convergent sum is the limit of the products of the exponentials of the partial sums, by continuity of $\exp$. Therefore

$$
Z(C,T)=\prod_{d\ge1}(1-T^d)^{-M_d}=\prod_{\mathfrak{P}}\frac{1}{1-T^{\deg\mathfrak{P}}},
$$

where the last product runs over all closed points $\mathfrak{P}$ of $C$.

Putting $T=q^{-s}$ gives $T^{\deg\mathfrak P}=(q^{\deg\mathfrak P})^{-s}=N(\mathfrak P)^{-s}$. Hence

$$
\zeta_C(s)=\prod_{\mathfrak{P}}\frac{1}{1-N(\mathfrak{P})^{-s}}\qquad(s>m),
$$

which is the exact analogue of Euler's product for $\zeta$.

The same identity holds for complex $|T|<1/Q$, by the same argument with absolute convergence and the principal branch of $\log(1-w)$. It also holds as an identity of formal power series. With the crude bound used here, the region for $\zeta_C$ is $\operatorname{Re}s>m$.

Möbius inversion of Step 2 also gives $M_n=\frac1n\sum_{d\mid n}\mu(n/d)N_d$. This is not required by the exercise.

::: rubric
- **Typo handling:** an answer that reads $M_n$ as $M_d$ (or silently uses $M_d$) is fine. No penalty either way.
- **Essential facts for the counting formula** (all needed for "correct"):
  1. A closed point of degree $d$ is a Frobenius orbit of size $d$ ($d$ points), or an equivalent definition such as the minimal field of definition of its points being $\mathbb{F}_{q^d}$.
  2. A point is defined over $\mathbb{F}_{q^n}$ if and only if $\varphi^n$ fixes it. Equivalently, an orbit of size $d$ lies in $C(\mathbb{F}_{q^n})$ exactly when $d\mid n$. The divisibility should be justified, by the division-algorithm argument or by "$\mathbb{F}_{q^d}\subseteq\mathbb{F}_{q^n}$ iff $d\mid n$".
  3. $C(\mathbb{F}_{q^n})$ is a disjoint union of such orbits, each contributing $d$ points, so $N_n=\sum_{d\mid n}dM_d$.
- **Essential steps for the Euler product:**
  - Substitute the formula and reindex $n=dk$.
  - Recognise $\sum_k w^k/k=-\log(1-w)$.
  - Exponentiate to get $Z=\prod_d(1-T^d)^{-M_d}=\prod_{\mathfrak P}(1-T^{\deg\mathfrak P})^{-1}$.
  - State the form in $s$: factors $(1-N(\mathfrak P)^{-s})^{-1}$ with $N(\mathfrak P)=q^{\deg\mathfrak P}$.
- **Acceptable alternatives:**
  - Start from the product and take the logarithm, or take the logarithmic derivative: show that $T\frac{d}{dT}\log\prod_d(1-T^d)^{-M_d}=\sum_n\bigl(\sum_{d\mid n}dM_d\bigr)T^n$ and compare with $T\,Z'/Z=\sum N_nT^n$.
  - Work purely with formal power series.
  - Work with the finite set $C(\mathbb{F}_{q^n})$ and the permutation $\varphi$ on it, without an algebraic closure.
- **Minor omissions** (at most a small deduction; the answer can still be "correct"):
  - Not checking that $\varphi$ maps $C$ to itself.
  - Not treating points at infinity separately.
  - No convergence discussion, or only a remark that the identity is formal or holds for $|T|$ small.
  - Not noting that $M_d$ is finite.
- **Serious errors:**
  - Omitting the factor $d$, i.e. $N_n=\sum_{d\mid n}M_d$. This is confusing closed points with points; the product then comes out wrong.
  - Summing over all $d\le n$ instead of $d\mid n$.
  - Asserting that every orbit inside $C(\mathbb{F}_{q^n})$ has size exactly $n$.
  - Reindexing errors that give $\prod(1-T^d)^{-dM_d}$ or similar.
  - Claiming the Euler product without deriving it from the counting formula.
- **Verdicts:**
  - **Correct:** both parts proved with the essential facts above; at most minor omissions.
  - **Partly correct:** the counting formula proved but the product derivation flawed or missing; or the product derived correctly from an asserted but unjustified counting formula (for example, the divisibility $d\mid n$ not justified at all).
  - **Incorrect:** a wrong counting formula (missing $d$, wrong index set), or no real argument for either part.
:::
::::

:::: {.solution for="ex-D.3" status="draft"}
**Step 1: the formula.** From the table in §D.3 (and Exercise D.1), $N_1 = 8$ for $E: y^2 = x^3 - x$ over $\mathbb{F}_5$. Recall why: $f(x) = x^3 - x$ takes the values $f(0)=f(1)=f(4)=0$, $f(2)=6\equiv 1$ and $f(3)=24\equiv 4$. The squares mod 5 are $\{1,4\}$, so the affine points number $1+1+1+2+2 = 7$. Adding the point at infinity gives $N_1 = 8$.

So $a = q + 1 - N_1 = 6 - 8 = -2$. By §D.2 the numerator of $Z(E,T)$ is

$$
1 - aT + qT^2 = 1 + 2T + 5T^2 = (1-\alpha T)(1-\bar\alpha T), \qquad \alpha + \bar\alpha = -2,\quad \alpha\bar\alpha = 5 .
$$

Hence $\alpha,\bar\alpha$ are the roots of $z^2 + 2z + 5 = 0$, namely $\alpha = -1 + 2i$ and $\bar\alpha = -1 - 2i$. This is a Gaussian integer of norm $5 = 1^2 + 2^2$, as §D.3 predicts. Then

$$
\alpha^2 + \bar\alpha^2 = (\alpha+\bar\alpha)^2 - 2\alpha\bar\alpha = 4 - 10 = -6
$$

(directly: $\alpha^2 = (-1+2i)^2 = -3 - 4i$). So

$$
N_2 = 5^2 + 1 - (\alpha^2 + \bar\alpha^2) = 26 + 6 = 32 .
$$

As a sanity check, the Riemann Hypothesis over $\mathbb{F}_{25}$ predicts $|N_2 - 26| \le 2\sqrt{25} = 10$, and indeed $|32 - 26| = 6$, with $|\alpha^2| = |{-3-4i}| = 5 = \sqrt{25}$.

**Step 2: a model of $\mathbb{F}_{25}$.** The field with 25 elements is *not* $\mathbb{Z}/25\mathbb{Z}$. Note also that $x^2+1$ is reducible mod 5, since $2^2 = -1$, so "$\mathbb{F}_5(i)$" does not work. The squares mod 5 are $1,4$, so $2$ is a non-square, $s^2 - 2$ is irreducible, and

$$
\mathbb{F}_{25} = \{\,a + bs : a,b \in \mathbb{F}_5\,\}, \qquad s^2 = 2 .
$$

**Step 3: a squareness test.** For $z = c + ds$ put $N(z) = (c+ds)(c-ds) = c^2 - 2d^2 \in \mathbb{F}_5$. This norm is multiplicative.

*Claim:* a nonzero $z\in\mathbb{F}_{25}$ is a square in $\mathbb{F}_{25}$ if and only if $N(z) \in \{1,4\}$.

*Proof.* Conjugation $c+ds \mapsto c-ds$ is the Frobenius map $z \mapsto z^5$: we have $(c+ds)^5 = c + d\,s^5$, and $s^5 = s\cdot 2^2 = 4s = -s$. So $N(z) = z\cdot z^5 = z^6$.
- If $z = w^2$, then $N(z) = N(w)^2$ is a square in $\mathbb{F}_5$.
- Conversely, $N:\mathbb{F}_{25}^*\to\mathbb{F}_5^*$ is a homomorphism whose kernel consists of roots of $z^6 = 1$, so it has at most 6 elements. The image therefore has at least $24/6 = 4$ elements, so $N$ is onto with kernel of size exactly 6.
- The preimage of the squares $\{1,4\}$ thus has $2\cdot 6 = 12$ elements. The nonzero squares of $\mathbb{F}_{25}$ also number $24/2 = 12$, and they lie in this preimage. So the two sets coincide. $\square$

One could instead test $z^{12} = \pm 1$ directly.

In particular every element of $\mathbb{F}_5$ is a square in $\mathbb{F}_{25}$: for $c\in\mathbb{F}_5^*$, $N(c) = c^2$.

**Step 4: count.** Each $x\in\mathbb{F}_{25}$ contributes 1 point if $f(x)=0$, 2 points if $f(x)$ is a nonzero square, and 0 otherwise.

*$x\in\mathbb{F}_5$:* For $x = 0,1,4$ we have $f(x)=0$, giving 3 points. For $x = 2,3$, $f(x) \in \{1,4\}$ is a nonzero square, giving 4 points. Total: 7, the same 7 affine points as over $\mathbb{F}_5$.

*$x = a+bs$ with $b\neq 0$ (20 values):* Expanding with $s^2 = 2$,

$$
x^3 - x = \underbrace{a(a^2+b^2-1)}_{c} + \underbrace{b(3a^2+2b^2-1)}_{d}\,s .
$$

$f$ has no roots outside $\{0,\pm1\}$, so $f(x)\ne 0$ here. Two symmetries cut the work:
- $f(\bar x) = \overline{f(x)}$ has the same norm.
- $f(-x) = -f(x)$ has norm $N(-f(x)) = N(f(x))$.

So squareness depends only on $(\pm a, \pm b)$. That leaves six classes:

| class of $x$ | # of $x$ | $f(x)=c+ds$ (for rep.) | $N = c^2-2d^2$ | square? | points |
|---|---|---|---|---|---|
| $\pm s$ | 2 | $s$ | $3$ | no | 0 |
| $\pm 2s$ | 2 | $4s$ | $3$ | no | 0 |
| $\pm1\pm s$ | 4 | $1+4s$ | $4$ | yes | 8 |
| $\pm1\pm 2s$ | 4 | $4$ | $1$ | yes | 8 |
| $\pm2\pm s$ | 4 | $3+3s$ | $1$ | yes | 8 |
| $\pm2\pm 2s$ | 4 | $4+3s$ | $3$ | no | 0 |

Here are two of these values expanded directly as spot checks:
- $x=1+2s$: $x^2 = 4+4s$, $x^3 = 2s$, so $f(x) = -1 = 4 = 2^2$.
- $x = 2+2s$: $x^2 = 2+3s$, $x^3 = 1$, so $f(x) = 4+3s$.

The non-$\mathbb{F}_5$ abscissas contribute $24$ points.

**Total:** $N_2 = 7 + 24 + 1\ (\text{point at infinity}) = 32$, agreeing with the formula.

Remark (connecting to Exercise D.2): $N_2 = M_1 + 2M_2$ gives $32 = 8 + 2M_2$. So $E$ has $M_2 = 12$ closed points of degree 2. These are the 24 points with $x \notin\mathbb{F}_5$, paired by Frobenius.

::: rubric
- **Essential facts (formula part):**
  - $N_1 = 8$, either quoted from the table or recounted.
  - $a = q+1-N_1 = -2$.
  - Characteristic polynomial $1+2T+5T^2$, giving $\alpha+\bar\alpha = -2$, $\alpha\bar\alpha = 5$.
  - $\alpha^2+\bar\alpha^2 = -6$, either via $(\alpha+\bar\alpha)^2 - 2\alpha\bar\alpha$ or via the explicit $\alpha = -1\pm 2i$.
  - $N_2 = 26+6 = 32$.
- **Essential facts (counting part):**
  - A correct model of $\mathbb{F}_{25}$ as a quadratic extension $\mathbb{F}_5[t]/(g)$ with $g$ irreducible. Examples: $t^2=2$, $t^2=3$, $t^2+t+1$, or any irreducible quadratic.
  - A valid way to decide which values $x^3-x$ are squares in $\mathbb{F}_{25}$. Acceptable methods:
    - the norm criterion;
    - $z^{12}=\pm1$;
    - an explicit list of the 12 nonzero squares;
    - brute-force enumeration of $y^2$.
  - The correct breakdown, which is the same in any model:
    - 3 points with $y=0$;
    - 4 further points over $x\in\{2,3\}$ (these values are squares already in $\mathbb{F}_5$);
    - 24 points with $x\notin\mathbb{F}_5$, i.e. 12 of those 20 abscissas give nonzero squares;
    - 1 point at infinity.
  - Final count 32, matching the formula.
- **Acceptable alternatives:**
  - Using $\alpha = -1-2i$ instead, or writing $N_2 = q^2+1-(a^2-2q)$ without naming $\alpha$.
  - Expanding $\log Z$ to second order.
  - A computer enumeration, provided the field construction is stated and the per-$x$ or summary counts are reported.
  - Symmetry shortcuts such as conjugation and $x\mapsto -x$. They must be justified, at least by noting $f(\bar x)=\overline{f(x)}$ and that $-1$ is a square.
- **Common mistakes and their cost:**
  - Treating $\mathbb{F}_{25}$ as $\mathbb{Z}/25\mathbb{Z}$, or adjoining $i$ (but $x^2+1$ is reducible mod 5): the counting part is invalid → at best partly correct.
  - Forgetting the point at infinity (getting 31): minor error if the rest is right.
  - Sign error $a=+2$: this leaves $N_2$ unchanged, since $\alpha^2+\bar\alpha^2=a^2-2q$, but gives the wrong $\alpha$. Deduct lightly.
  - $\alpha^n+\bar\alpha^n$ miscomputed, e.g. $(\alpha+\bar\alpha)^2 = 4$ used directly, giving $N_2=22$: the formula part is wrong.
  - Testing squareness of $f(x)$ only in $\mathbb{F}_5$, e.g. claiming that $x\in\{2,3\}$ or $f(x)\in\{2,3\}$ give no points. Note that every element of $\mathbb{F}_5$ is a square in $\mathbb{F}_{25}$.
  - Counting only $\mathbb{F}_5$-rational $x$.
  - Asserting "32" in the count without showing how squares were decided: the count is not verified → partly correct.
- **Verdicts:**
  - **Correct:** both parts done, both give 32, with a valid field model and a justified squareness test.
  - **Partly correct:** the formula part is correct but the count is missing, unjustified, or off by a small error such as the point at infinity; or the count is right but the formula computation has an error.
  - **Incorrect:** wrong field, a wrong $N_2$ from both methods, or no real computation.
:::
::::

:::: {.solution for="ex-D.4" status="draft"}
**Note for the author:** Three small points about the statement.

1. **Bad primes.** The discriminant of $y^2=x^3+x+1$ is $-16(4\cdot1^3+27\cdot1^2)=-16\cdot 31=-496$. The reduction is therefore singular at $p=2$ and $p=31$, and §D.2 and Hasse's theorem do not apply there. Mod 31 we have $x^3+x+1\equiv(x-14)^2(x-3)$. The curve has a node at $(14,0)$ whose tangent slopes are the square roots of $11$, a non-residue mod 31. Counting directly gives $N_1=33$ and $a(31)=-1$. At $p=2$, $N_1=3$ and $a(2)=0$. Both values lie in $[-1,1]$ trivially, but they should be excluded. The exercise could say "for all primes $5\le p\le 10^5$, $p\ne 31$" or "$p\nmid 496$". Including $p=3$ is fine, since the curve is smooth there.
2. **CM hypothesis.** Sato–Tate needs the curve to have no complex multiplication. This curve has $j=1728\cdot\frac{4}{4+27}=\frac{6912}{31}$. That is not an integer, so there is no CM and the conjecture applies. The hypothesis matters: the curve of §D.3 has CM and does *not* follow the semicircle law (see below).
3. **The date 2011.** This is the standard date for the general non-CM case (Barnet-Lamb–Geraghty–Harris–Taylor). Curves with non-integral $j$, such as this one, were covered earlier by Clozel–Harris–Shepherd-Barron–Taylor (published 2008). This is a nicety, not an error.

---

**Counting points.** For an odd prime $p$, let $\chi(\cdot)=\left(\frac{\cdot}{p}\right)$ be the Legendre symbol, with $\chi(0)=0$. Put $f(x)=x^3+x+1$. For each $x\in\mathbb{F}_p$, the equation $y^2=f(x)$ has $1+\chi(f(x))$ solutions. Adding the point at infinity,

$$
N_1 = 1+\sum_{x\in\mathbb{F}_p}\bigl(1+\chi(f(x))\bigr)=p+1+\sum_{x}\chi(f(x)),
\qquad
a(p)=p+1-N_1=-\sum_{x\in\mathbb{F}_p}\chi(x^3+x+1).
$$

(This formula is wrong for $p=2$, where each element has only one square root. That is another reason to exclude $p=2$.) The quantity to plot is $x_p=a(p)/(2\sqrt p)$.

**Why the values lie in $[-1,1]$.** This is Hasse's theorem, $|a(p)|\le 2\sqrt p$, from §D.2. It is the Riemann Hypothesis for the curve over $\mathbb{F}_p$. Since $a(p)$ is an integer and $2\sqrt p$ is irrational, the inequality is in fact strict: $-1<x_p<1$. A correct computation never violates it, which makes it a built-in check on the code.

**Algorithm and cost.** For each prime $p$:

- build a table of squares mod $p$ by marking $t^2 \bmod p$ for $t=0,\dots,p-1$;
- run over $x$ and look up $f(x)\bmod p$ in the table.

This takes $O(p)$ operations per prime. There are $\pi(10^5)=9592$ primes, 9590 after removing 2 and 31. The total work is proportional to $\sum_{p\le 10^5}p\approx 4.5\times10^8$, which is a few seconds in C or vectorized NumPy. A pure-Python double loop is slow, of the order of tens of minutes. Euler's criterion $f^{(p-1)/2}\bmod p$ also works, at an extra factor of $\log p$. A NumPy sketch:

```python
import numpy as np
def a(p):
    x  = np.arange(p, dtype=np.int64)
    sq = np.zeros(p, dtype=bool); sq[(x*x) % p] = True
    f  = ((x*x % p)*x + x + 1) % p
    chi = np.where(f == 0, 0, np.where(sq[f], 1, -1))
    return -int(chi.sum())
```

**Checks on small primes** (computed by hand from the formula above):

| $p$ | 3 | 5 | 7 | 11 | 13 | 17 | 19 | 23 |
|---|---|---|---|---|---|---|---|---|
| $N_1$ | 4 | 9 | 5 | 14 | 18 | 18 | 21 | 28 |
| $a(p)$ | 0 | $-3$ | 3 | $-2$ | $-4$ | 0 | $-1$ | $-4$ |

For example, over $\mathbb{F}_7$ the points are $(0,\pm1)$, $(2,\pm2)$ and $\infty$, so $N_1=5$ and $a(7)=3$.

There is also a parity check. $N_1\equiv 1+\#\{\text{roots of }f\bmod p\}\pmod 2$, and the number of roots is 0, 1 or 3. So $a(p)$ is even exactly when $x^3+x+1$ has a root mod $p$. The table agrees:

- no roots for $p=5,7,19$, where $a(p)$ is odd;
- the roots $x=1,2,7,11,4$ for $p=3,11,13,17,23$, where $a(p)$ is even.

**What the plots show.**

*Scatter plot of $x_p$ against $p$.* The points fill the band $(-1,1)$ with no trend in $p$. They are densest near $0$ and thin out near $\pm1$. The extreme values come close to $\pm1$ but never reach it.

*Histogram, normalized as a density.* This should match the semicircle

$$
\rho(x)=\frac{2}{\pi}\sqrt{1-x^2},\qquad -1\le x\le 1,
$$

which integrates to 1 because $\int_{-1}^1\sqrt{1-x^2}\,dx=\pi/2$. The histogram is clearly not uniform, and it is not concentrated at the endpoints.

*Expected counts.* The semicircle mass of $[0,x]$ is $G(x)=\frac1\pi\bigl(x\sqrt{1-x^2}+\arcsin x\bigr)$. With $n=9590$ values and bins of width $0.2$, each half of the range should contain approximately:

| bin | $[0,.2]$ | $[.2,.4]$ | $[.4,.6]$ | $[.6,.8]$ | $[.8,1]$ |
|---|---|---|---|---|---|
| mass | 0.1265 | 0.1212 | 0.1099 | 0.0903 | 0.0520 |
| expected count | ≈1213 | ≈1162 | ≈1054 | ≈866 | ≈499 |

Fluctuations of order $\sqrt{\text{count}}$, roughly $\pm 20$ to $\pm35$, are normal.

*Summary statistics* for the semicircle:

- mean $0$;
- $E[x^2]=1/4$ and $E[x^4]=1/8$, i.e. $E[(a/\sqrt p)^2]=1$ and $E[(a/\sqrt p)^4]=2$;
- $P(|x|\le\tfrac12)=\frac13+\frac{\sqrt3}{2\pi}\approx 0.609$, against $0.5$ for a uniform distribution.

With about $10^4$ values the sampling errors are small. The standard error of the mean is about $0.005$, and that of the empirical $E[x^2]$ about $0.0025$. A good computation should therefore give

- a sample mean within about $\pm0.015$ of $0$;
- $E[x^2]$ near $0.25$ and $E[x^4]$ near $0.125$, each to about $\pm0.01$;
- a fraction near $0.61$ with $|x_p|\le 1/2$.

Optionally, plot the empirical distribution function against $\tfrac12+G(x)$. A Kolmogorov–Smirnov distance of order $1/\sqrt n\approx0.01$ is expected.

**Interpretation.** Write $\alpha_p=\sqrt p\,e^{i\theta_p}$ with $\theta_p\in[0,\pi]$. This is possible because $|\alpha_p|=\sqrt p$ by the Riemann Hypothesis for the curve over $\mathbb{F}_p$. Then $a(p)=\alpha_p+\bar\alpha_p=2\sqrt p\cos\theta_p$, so $x_p=\cos\theta_p$.

Sato–Tate asserts that for a non-CM curve over $\mathbb{Q}$ the angles $\theta_p$ are equidistributed with respect to $\frac{2}{\pi}\sin^2\theta\,d\theta$. Substituting $x=\cos\theta$ gives $\sin^2\theta\,d\theta=\sqrt{1-x^2}\,dx$, which is the semicircle. So the two statements play different roles:

- the Riemann Hypothesis for each curve puts the zeros of $\zeta_E$ on the critical line;
- Sato–Tate describes how their positions *on* that line (the angles $\theta_p$) are spread out as $p$ varies.

**Contrast (good responses may include this).** For the CM curve $y^2=x^3-x$ of §D.3, $a(p)=0$ for every $p\equiv3\pmod4$, which is half of all primes. The histogram then has a spike at $0$ holding half the mass, and the remaining values are not semicircular. This shows why the non-CM hypothesis is essential.

::: rubric
This is an explore exercise, so there is no single verdict. Feedback should check the following.

**Core content a good response contains**

- **Correct counting formula.**
  - It uses $N_1=p+1+\sum_x\chi(x^3+x+1)$, including the point at infinity, so that $a(p)=-\sum_x\chi(x^3+x+1)$.
  - Or it uses an equivalent direct count of the solutions $(x,y)$ plus $\infty$.
  - Using a library routine such as PARI `ellap` or Sage `E.ap(p)` is acceptable, but less in the spirit of "count points". Feedback should suggest implementing the count, at least for verification.
- **Small-prime values that agree with the reference:** $a(3)=0$, $a(5)=-3$, $a(7)=3$, $a(11)=-2$, $a(13)=-4$, $a(17)=0$, $a(19)=-1$, $a(23)=-4$. Any disagreement points to a bug.
- **Bad primes handled.** The response excludes or flags $p=2$ and $p=31$ (discriminant $-496$), or at least notices that they are special. Silently including them barely changes the plot, so it is a minor point. Give credit if the reader spots it.
- **About 9590 data points** (9592 primes up to $10^5$). A count far off, such as stopping at $10^4$ (1229 primes), means the task was not fully done, though the qualitative picture still holds.
- **The two plots.**
  - A scatter plot or equivalent showing all values strictly inside $(-1,1)$.
  - A histogram *normalized as a density* and overlaid with $\frac{2}{\pi}\sqrt{1-x^2}$, or an empirical distribution function compared with the semicircle distribution function.
- **Stated comparison.** The fit is good. Bins near $0$ hold about 0.126 of the mass per 0.2-wide bin, and the end bins $[0.8,1]$ and $[-1,-0.8]$ hold about 0.052 each. Quantitative checks earn extra credit:
  - $E[x^2]\approx 1/4$ and $E[x^4]\approx1/8$;
  - $P(|x|\le 1/2)\approx 0.61$;
  - sample mean $\approx0$.

**Signs of a strong response**

- It explains why $|x_p|\le1$ is Hasse's theorem (§D.2), i.e. the curve-RH. It may also note that the inequality is strict because $a(p)\in\mathbb{Z}$.
- It states Sato–Tate correctly: the angles $\theta_p$ have density $\frac{2}{\pi}\sin^2\theta$, and the response derives the semicircle by the substitution $x=\cos\theta$.
- It mentions the non-CM hypothesis. It might check $j=6912/31$, or contrast with $y^2=x^3-x$, where half the values are $0$.
- It notes that the sampling fluctuations are of order $1/\sqrt{n}$.
- It comments on efficiency: an $O(p)$ table per prime gives about $4.5\times10^8$ total operations.

**Common mistakes, roughly from most to least serious**

- **Normalization errors.**
  - Plotting raw counts against an unnormalized curve.
  - Using the density $\frac1\pi\sqrt{1-x^2}$ (total mass $1/2$) or $\frac{1}{\pi\sqrt{1-x^2}}$, which is the arcsine law and not Sato–Tate.
  - Comparing with a uniform distribution.

  This is a substantive error in the comparison.
- **Values outside $[-1,1]$.** These always indicate a bug, for example a wrong count, a missing factor 2, or using $\sqrt p$ instead of $2\sqrt p$. The response is incorrect until fixed. If the reader instead claims to have found counterexamples to Hasse, that is a serious misunderstanding.
- **Off-by-one counts.**
  - Forgetting the point at infinity shifts every $a(p)$ by $+1$.
  - Counting one point instead of two when $f(x)$ is a non-zero square ruins the values.
  - Counting two points when $f(x)=0$ is the opposite error.

  The parity check (whether $a(p)$ is even exactly when $f$ has a root mod $p$) catches these. A missing $\infty$ is nearly invisible in the plot for large $p$, but it makes the small-prime values wrong, which is a moderate error.
- **Claiming the semicircle holds for every elliptic curve,** for instance $y^2=x^3-x$. This is a conceptual slip, minor unless the reader builds an argument on it.
- **Mistaking a fit for a proof.** Statements such as "the data prove Sato–Tate" or "the fit is exact" overclaim. The agreement is statistical, within fluctuations of order $1/\sqrt n$.
- **Quoting a wrong date.** Small variations in the date of the Sato–Tate theorem, for example 2008 versus 2011, are not errors.

**Overall judgement**

- **Fully satisfactory:**
  - correct values of $a(p)$, spot-checkable against the table;
  - all primes in range, with the bad primes noted;
  - a normalized histogram with the correct semicircle overlaid;
  - a sentence linking $|x_p|<1$ to Hasse/RH and the shape to Sato–Tate.
- **Partly satisfactory:**
  - qualitatively right plots with normalization flaws or missing explanation;
  - a smaller range of primes;
  - a library routine used without any independent check.
- **Unsatisfactory:**
  - wrong counts, visible as values outside $(-1,1)$ or disagreement with the small-prime table;
  - comparison with the wrong density;
  - no comparison at all.
:::
::::
