---
file: appH
---

:::: {.solution for="ex-H.1" status="draft"}
**Note for the author:** The exercise assumes, without saying so, that $p$ is a density on $[0,\infty)$. Spacings are nonnegative, so this is the natural reading. Over all of $\mathbb R$ the total integral would be $2$ and the mean $0$. Consider writing "$p(x)=\dots$ for $x\ge 0$" in §H.2.

A side remark on the table in §H.2, outside the exercise. The Wigner row lists the values of $p$ at the bin midpoints; for example $p(0.1)=0.0320$ and $p(0.9)=0.936$. The Poisson row matches the bin averages $(e^{-a}-e^{-b})/0.2$; for example $0.906$ for $[0,0.2]$. These two conventions differ noticeably only in the first bin. There the bin average of $p$ is $\frac{1}{0.2}\int_0^{0.2}p\approx 0.042$, not $0.032$.

---

Throughout, $x\ge 0$ and

$$
p(x)=\frac{32}{\pi^2}\,x^2e^{-ax^2},\qquad a=\frac{4}{\pi}.
$$

Both integrals below are improper at $\infty$. They converge because $x^ne^{-ax^2}\to 0$ faster than any power of $1/x$. For example, $x^ne^{-ax^2}\le C_n/x^2$ for $x\ge1$.

We use one standard fact, the Gaussian integral:

$$
\int_{-\infty}^{\infty}e^{-y^2}\,dy=\sqrt\pi,
\qquad\text{so}\qquad
\int_0^\infty e^{-ax^2}\,dx=\frac12\sqrt{\frac{\pi}{a}}\quad(a>0).
$$

The second form follows from the first by evenness and the substitution $y=\sqrt a\,x$. This is equivalent to $\Gamma(\tfrac12)=\sqrt\pi$. With $a=4/\pi$ we get $\sqrt{\pi/a}=\sqrt{\pi^2/4}=\pi/2$, so

$$
\int_0^\infty e^{-4x^2/\pi}\,dx=\frac{\pi}{4}.
$$

**Total integral.** Integrate by parts with $u=x$ and $dv=xe^{-ax^2}dx$, so that $v=-\dfrac{e^{-ax^2}}{2a}$:

$$
\int_0^\infty x^2e^{-ax^2}\,dx
=\Big[-\frac{x\,e^{-ax^2}}{2a}\Big]_0^\infty+\frac{1}{2a}\int_0^\infty e^{-ax^2}\,dx .
$$

The boundary term vanishes at both ends, since $xe^{-ax^2}\to0$ as $x\to\infty$ and it is $0$ at $x=0$. With $a=4/\pi$ we have $\frac{1}{2a}=\frac{\pi}{8}$, hence

$$
\int_0^\infty x^2e^{-4x^2/\pi}\,dx=\frac{\pi}{8}\cdot\frac{\pi}{4}=\frac{\pi^2}{32},
\qquad
\int_0^\infty p(x)\,dx=\frac{32}{\pi^2}\cdot\frac{\pi^2}{32}=1 .
$$

**Mean.** This part needs no Gaussian integral. Substitute $t=x^2$, so $dt=2x\,dx$ and $x^3\,dx=\tfrac12 t\,dt$:

$$
\int_0^\infty x^3e^{-ax^2}\,dx=\frac12\int_0^\infty t\,e^{-at}\,dt=\frac12\cdot\frac{1}{a^2}.
$$

Here $\int_0^\infty te^{-at}dt=1/a^2$ follows from one integration by parts: $\big[-te^{-at}/a\big]_0^\infty+\frac1a\int_0^\infty e^{-at}dt=\frac1{a^2}$. With $a^2=16/\pi^2$:

$$
\int_0^\infty x\,p(x)\,dx=\frac{32}{\pi^2}\cdot\frac{\pi^2}{32}=1 .
$$

**Alternative (one substitution).** Put $x=\frac{\sqrt\pi}{2}y$, so that $4x^2/\pi=y^2$ and $dx=\frac{\sqrt\pi}{2}dy$. Then

$$
p(x)\,dx=\frac{32}{\pi^2}\cdot\frac{\pi}{4}y^2e^{-y^2}\cdot\frac{\sqrt\pi}{2}\,dy=\frac{4}{\sqrt\pi}\,y^2e^{-y^2}\,dy.
$$

Using $\int_0^\infty y^2e^{-y^2}dy=\frac{\sqrt\pi}{4}$ and $\int_0^\infty y^3e^{-y^2}dy=\frac12$, the total is $\frac{4}{\sqrt\pi}\cdot\frac{\sqrt\pi}{4}=1$. The mean is $\frac{\sqrt\pi}{2}\cdot\frac{4}{\sqrt\pi}\cdot\frac12=1$.

So $p$ is a probability density on $[0,\infty)$ with mean $1$, as required for comparison with the normalized spacings $\delta_n$ of §H.1.

::: rubric
- **Essential facts a correct answer must contain**
  - Integration over $[0,\infty)$, stated or clearly used.
  - Reduction of $\int_0^\infty x^2e^{-4x^2/\pi}dx$ to the Gaussian integral. This can be done by parts, by substitution, or via $\Gamma(3/2)=\sqrt\pi/2$. The answer must get the value $\pi^2/32$, or $\sqrt\pi/4$ after rescaling to $y^2e^{-y^2}$.
  - The constant check: $\frac{32}{\pi^2}\cdot\frac{\pi^2}{32}=1$.
  - Evaluation of $\int_0^\infty x^3e^{-4x^2/\pi}dx=\frac{1}{2a^2}=\pi^2/32$, or the equivalent after substitution, giving mean $1$.
  - The Gaussian integral $\int_{-\infty}^\infty e^{-y^2}dy=\sqrt\pi$ (equivalently $\Gamma(1/2)=\sqrt\pi$) may be quoted as a standard fact; no derivation is required.
- **Acceptable alternatives**
  - Rescaling $x=\frac{\sqrt\pi}{2}y$.
  - Gamma-function formulas $\int_0^\infty x^{s-1}e^{-ax^2}dx=\tfrac12a^{-s/2}\Gamma(s/2)$, with $\Gamma(3/2)=\sqrt\pi/2$ and $\Gamma(2)=1$.
  - Differentiating $\int_0^\infty e^{-ax^2}dx=\frac12\sqrt{\pi/a}$ with respect to $a$.
  - Any correct route to both values is fine.
  - Explicit treatment of convergence and boundary terms is welcome but not required for full credit.
- **Common mistakes and their cost**
  - Integrating over $\mathbb R$, getting total $2$ or mean $0$, and not noticing. This is a major error. If the student notices and restricts to $x\ge0$, there is no penalty.
  - Losing the factor $\tfrac12$ for the half-line Gaussian, or mishandling $a^{3/2}=8/\pi^{3/2}$. This is an arithmetic error. The conclusion will then be wrong (e.g. total $2$ or $\tfrac12$); it costs moderate credit if the method is right.
  - Computing the mean as $\int x^2p(x)\,dx$, the second moment, which equals $3\pi/8\approx1.178$. This is a conceptual error, and the mean part is incorrect.
  - Asserting the final values without showing the reduction to known integrals. The answer is incomplete.
  - Purely numerical verification (e.g. quadrature giving $1.000$) without exact evaluation. In this rigorous book this counts as partly correct.
- **Verdicts**
  - **Correct:** both integrals evaluated exactly, equal to $1$, with valid justification on $[0,\infty)$.
  - **Partly correct:** one of the two parts done correctly; or the right method with an arithmetic slip; or only a numerical check.
  - **Incorrect:** wrong domain with no recognition, a wrong definition of the mean, or no valid evaluation of either integral.
:::
::::

:::: {.solution for="ex-H.2" status="draft"}
**Note for the author:** "Independent uniformly random points with average spacing 1" is not literally meaningful on the whole line, because there is no uniform distribution on $\mathbb{R}$. The solution below makes it precise in the standard way: take $n$ independent uniform points on a circle of circumference $n$, so the density is 1 and there are no edge effects, and let $n\to\infty$. The limiting object is the Poisson process of §H.1. You may want to rephrase the exercise along these lines, e.g. "Place $n$ independent uniform points on an interval (or circle) of length $n$ and show that, as $n\to\infty$, the spacing density tends to $e^{-x}$."

**Setting.** Let $L=n$ and choose $n\ge 2$ points $P_1,\dots,P_n$ independently and uniformly on a circle of circumference $n$. Arc length is the coordinate. There are $n$ gaps between circularly consecutive points, and they sum to $n$. So the average spacing is exactly 1 for every $n$.

Let $g_i$ be the gap from $P_i$ to the next point counterclockwise. The fraction of gaps exceeding $x$ is $\frac1n\#\{i: g_i>x\}$. Its expected value is
$$
\frac1n\sum_{i=1}^n \Pr(g_i>x)=\Pr(g_1>x),
$$
because the labels play symmetric roles. So it suffices to find the distribution of $g_1$, the gap following one particular point.

**The key idea: a large gap means an empty interval.** Rotate the circle so that $P_1$ sits at $0$. Since the points are independent and the uniform distribution is rotation invariant, $P_2,\dots,P_n$ are still independent and uniform. For $0\le x\le n$,
$$
g_1>x \iff \text{none of } P_2,\dots,P_n \text{ lies in the arc } (0,x].
$$
Each $P_j$ avoids this arc with probability $1-x/n$, independently. Hence
$$
\Pr(g_1>x)=\Bigl(1-\frac{x}{n}\Bigr)^{n-1}, \qquad 0\le x\le n .
$$

Two checks for finite $n$:

- The density of $g_1$ is $\frac{d}{dx}\bigl[1-(1-x/n)^{n-1}\bigr]=\frac{n-1}{n}\bigl(1-\frac{x}{n}\bigr)^{n-2}$.
- The mean is $\int_0^n \Pr(g_1>x)\,dx=\int_0^n(1-x/n)^{n-1}dx=\frac{n}{n}=1$, as it must be.

**The limit $n\to\infty$.** For fixed $x\ge 0$,
$$
(n-1)\log\Bigl(1-\frac{x}{n}\Bigr)=-\frac{(n-1)x}{n}\cdot\frac{\log(1-x/n)}{-x/n}\;\longrightarrow\; -x\cdot 1=-x .
$$
Here we used $\log(1-y)/(-y)\to1$ as $y\to0$. Therefore
$$
\Pr(g_1>x)\to e^{-x}.
$$
By the same argument, the density $\frac{n-1}{n}(1-x/n)^{n-2}$ tends to $e^{-x}$.

So in the limit the spacing $\delta$ has distribution
$$
\Pr(\delta>x)=e^{-x},\qquad \text{density } -\frac{d}{dx}e^{-x}=e^{-x}\quad(x\ge0).
$$
As a check, $\int_0^\infty e^{-x}dx=1$ and $\int_0^\infty xe^{-x}dx=1$ (integrate by parts). The limiting density is a probability density with mean 1, consistent with average spacing 1.

**Probability of a spacing below 0.2.**
$$
\Pr(\delta<0.2)=\int_0^{0.2}e^{-x}\,dx=1-e^{-0.2}=1-0.818730\ldots=0.181269\ldots\approx 0.181 .
$$
That is about **18%**, the figure quoted in §H.2.

This also matches the table in §H.2. Its "Poisson" row lists the average density over each bin, and $0.18127/0.2=0.906$ is the entry for the bin 0–0.2. For the zeros of $\zeta$ the corresponding fraction is $0.024\times0.2\approx0.005$, about 36 times smaller.

**Remark (alternative viewpoint).** In the limit, the number of points in an interval of length $x$ is Poisson-distributed with mean $x$. This is the classical limit of the binomial distribution with $n-1$ trials and success probability $x/n$. The gap after a point exceeds $x$ exactly when that count is 0, which has probability $e^{-x}$.

::: rubric
- **Essential elements of a correct answer:**
  1. **A precise model.** For example, $n$ independent uniform points on an interval or circle of length $n$ with $n\to\infty$, or the Poisson process with intensity 1 if its defining property is stated.
  2. **The key idea.** The spacing following a point exceeds $x$ iff no other point lies in an interval of length $x$ next to it. This gives $\Pr(\text{gap}>x)=(1-x/n)^{n-1}$, or $e^{-x}$ directly for the Poisson process.
  3. **The limit.** $(1-x/n)^{n-1}\to e^{-x}$, with a brief justification such as $\lim(1+a/n)^n=e^a$ or a log argument.
  4. **The density.** Differentiating $1-e^{-x}$ gives density $e^{-x}$.
  5. **The probability.** $\Pr(\delta<0.2)=1-e^{-0.2}\approx0.181$ (about 18%).
- **Acceptable alternatives:**
  - Points on an interval $[0,n]$ instead of a circle, with edge effects noted as negligible or handled.
  - Via the binomial→Poisson limit: the count in a length-$x$ interval is Poisson$(x)$ and the gap exceeds $x$ iff the count is 0.
  - A "memoryless" argument: $\Pr(\text{gap}>x+h\mid \text{gap}>x)=1-h+o(h)$ gives $G'=-G$, $G(0)=1$, so $G=e^{-x}$. Accept if the independence/uniformity behind $1-h+o(h)$ is explained.
  - Using $n$ instead of $n-1$ in the exponent. This is harmless in the limit.
  - Not noting that the exercise needs a limiting model is fine, as long as some sensible precise model is used.
- **Common mistakes and their cost:**
  - Asserting "it's a Poisson process, so spacings are exponential" with no derivation. Gives at most partly correct: the "show" part is missing.
  - Computing the distance from a fixed non-random location to the next point, without linking it to the spacing between consecutive points. Minor deduction; the answer is the same, but the link should be stated (e.g. conditioning on a point being present).
  - Giving $e^{-0.2}\approx0.819$ as the probability, or the linear approximation $0.2$. Wrong final number: deduct substantially, but the derivation part can still earn credit.
  - Reporting the table's bin density $0.906$ as the probability. Incorrect value.
  - Showing only that $e^{-x}$ integrates to 1 with mean 1. This verifies consistency but does not derive the distribution: incorrect for the first part.
  - Arithmetic slips in $e^{-0.2}$ (correct value $0.8187$). Small deduction if the formula $1-e^{-0.2}$ is right.
- **Verdicts:**
  - **Correct:** a derivation containing elements 1–4 (rigor at the level of a calculus limit) and the value $1-e^{-0.2}\approx0.181$.
  - **Partly correct:** right probability but the derivation is only asserted or has a real gap; or a correct derivation with a wrong or missing numerical value.
  - **Incorrect:** no valid argument for the exponential law and a wrong probability; or a fundamentally wrong model (e.g. claiming uniform points give uniformly distributed spacings).
:::
::::

:::: {.solution for="ex-H.3" status="draft"}
**Note for the author:** Two points.

1. **The Wigner row of the table in §H.2 is not on the same footing as the other two rows.**
   - The Poisson row gives bin averages. For example, $(1-e^{-0.2})/0.2 = 0.906$.
   - The $\zeta$ row is presumably also an empirical density, i.e. (fraction in bin)$/0.2$. Indeed $0.024\times0.2\approx0.5\%$, matching the text.
   - The Wigner row gives the density at the bin midpoint. For example, $p(0.1)=0.0320$ and $p(0.3)=0.2602$.
   - The bin averages of $p$ are $0.042,\ 0.265,\ 0.587,\ 0.843,\ 0.929,\ 0.836,\ 0.637,\ 0.418,\ 0.239,\ 0.120$ (computation below).
   - A reader whose simulated histogram shows about $0.042$ in the first bin will otherwise think something is wrong when comparing with the printed $0.032$. I suggest printing bin averages in all three rows.

2. **The exercise leaves two choices open.** It does not say which "middle eigenvalues" to use, nor how to "rescale" (unfold) them. The solution below makes standard choices. Any reasonable choice that makes the mean spacing 1 *locally* should be accepted.

---

### 1. Generating GUE matrices

By §H.2 the GUE has density proportional to $\exp(-\operatorname{tr}H^2)$. For Hermitian $H$,

$$
\operatorname{tr}H^2=\sum_i H_{ii}^2+2\sum_{i<j}|H_{ij}|^2
=\sum_i H_{ii}^2+2\sum_{i<j}\big((\operatorname{Re}H_{ij})^2+(\operatorname{Im}H_{ij})^2\big).
$$

So the density factors into independent Gaussians:

- the diagonal entries $H_{ii}$ are $N(0,\tfrac12)$;
- for $i<j$, $\operatorname{Re}H_{ij}$ and $\operatorname{Im}H_{ij}$ are independent $N(0,\tfrac14)$;
- $H_{ji}=\overline{H_{ij}}$.

A convenient recipe uses a matrix $A$ whose entries are independent with real and imaginary parts $N(0,1)$:

$$
H=\frac{A+A^{*}}{2\sqrt2}.
$$

The diagonal entries are $\operatorname{Re}A_{ii}/\sqrt2$, with variance $\tfrac12$. Off the diagonal, the real and imaginary parts each have variance $\tfrac12\cdot\tfrac12=\tfrac14$, as required.

The overall scale is irrelevant after rescaling. So $(A+A^*)/2$, or any fixed multiple, is equally acceptable.

### 2. Rescaling ("unfolding")

The eigenvalue density is not constant. For large $N$ it follows Wigner's semicircle law, a standard fact not proved in the book. With the normalization above, $E|H_{ij}|^2=\tfrac12$, the spectrum fills $[-R,R]$ with $R=\sqrt{2N}$. The expected number of eigenvalues per unit length near $x$ is

$$
\rho(x)=\frac{2N}{\pi R^2}\sqrt{R^2-x^2}=\frac{\sqrt{2N-x^2}}{\pi}.
$$

For $N=50$ this gives:

- $R=10$;
- $\rho(0)=10/\pi\approx3.18$, so the mean spacing at the centre is $\pi/10\approx0.314$.

The analogue of the rescaling $\delta_n$ of §H.1 multiplies each spacing by the local density, exactly as $\delta_n$ multiplies $\gamma_{n+1}-\gamma_n$ by $\frac1{2\pi}\log\frac{\gamma_n}{2\pi}$:

$$
s=(\lambda_{j+1}-\lambda_j)\,\rho\!\Big(\frac{\lambda_j+\lambda_{j+1}}2\Big).
$$

**Which eigenvalues.** Take the middle 20 of the 50 eigenvalues, $\lambda_{16},\dots,\lambda_{35}$ in increasing order. This gives 19 spacings per matrix and 19,000 spacings in total.

- These eigenvalues lie roughly in $|x|\lesssim3.2$, where $\rho$ varies by only about 5%. The unfolding corrects this small variation.
- Near the edges $\rho\to0$ and finite-$N$ effects are strong. That is why one uses the middle.

**Alternative unfolding without the semicircle law.** For each index $j$, divide $\lambda_{j+1}-\lambda_j$ by its average over the 1,000 matrices. This makes the mean spacing at every position exactly 1. Simply dividing all central spacings by their overall mean is also acceptable, because the density is nearly constant there.

**Code** (Python/NumPy; any language is fine):

```python
import numpy as np
rng = np.random.default_rng(1)
N, M = 50, 1000
s = []
for _ in range(M):
    A = rng.normal(size=(N, N)) + 1j*rng.normal(size=(N, N))
    H = (A + A.conj().T) / (2*np.sqrt(2))      # density ∝ exp(-tr H^2)
    ev = np.linalg.eigvalsh(H)                 # real, sorted
    mid = ev[15:35]                            # middle 20 eigenvalues
    x = (mid[1:] + mid[:-1]) / 2
    s.extend(np.diff(mid) * np.sqrt(2*N - x**2) / np.pi)
s = np.array(s); s /= s.mean()                 # mean exactly 1 (tiny correction)
hist, _ = np.histogram(s, bins=np.arange(0, 2.01, 0.2))
print(hist / (len(s) * 0.2))                   # empirical density per bin
```

Before the final renormalization the sample mean is already $1.00$ to within about $0.01$.

### 3. The reference curve, binned

The book's Wigner row uses midpoint values, so for a fair bin-by-bin comparison I integrated $p$. Write $a=4/\pi$. Integrating by parts, as in Exercise H.1,

$$
F(x)=\int_0^x p(t)\,dt=\operatorname{erf}\!\Big(\frac{2x}{\sqrt\pi}\Big)-\frac{4x}{\pi}\,e^{-4x^2/\pi},
$$

and $F(x)\to1$ as $x\to\infty$.

I evaluated $F$ at $0.2,0.4,\dots,2.0$, computing $\operatorname{erf}$ by its Taylor series or by Taylor expansion about tabulated values. The results are:

| $x$ | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 | 1.2 | 1.4 | 1.6 | 1.8 | 2.0 |
|---|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0084 | 0.0613 | 0.1787 | 0.3473 | 0.5331 | 0.7002 | 0.8275 | 0.9111 | 0.9589 | 0.9830 |

Bin averages $(F(b)-F(a))/0.2$:

| bin | 0–0.2 | 0.2–0.4 | 0.4–0.6 | 0.6–0.8 | 0.8–1.0 | 1.0–1.2 | 1.2–1.4 | 1.4–1.6 | 1.6–1.8 | 1.8–2.0 |
|---|---|---|---|---|---|---|---|---|---|---|
| Wigner (bin avg) | 0.042 | 0.265 | 0.587 | 0.843 | 0.929 | 0.836 | 0.637 | 0.418 | 0.239 | 0.120 |
| $\zeta$ zeros (§H.2) | 0.024 | 0.187 | 0.529 | 0.921 | 1.051 | 0.852 | 0.651 | 0.392 | 0.217 | 0.118 |

Some further facts about $p$:

- **Tail.** $1.7\%$ of the mass lies beyond 2.
- **Variance.** $\int x^2p=3\pi/8$, so the variance is $3\pi/8-1\approx0.178$ and the standard deviation is about $0.42$.
- **Exact GUE curve.** It is not elementary. Near 0 it behaves like $(\pi^2/3)s^2\approx3.29s^2$, against $32/\pi^2\approx3.24$ for the surmise. Its fraction of spacings below 0.2 is also about $0.85\%$. Elsewhere the two curves differ by well under 0.01 in density, which is invisible at this sample size.

### 4. What a good answer finds

**(a) The simulated GUE histogram matches the surmise (and the exact GUE law) within sampling error.** With 19,000 spacings:

- The peak bin holds about 3,500 spacings, so its density has a standard error of about $\pm0.016$.
- The first bin holds about 160 spacings, so its expected density is $0.042\pm0.003$. Equivalently, about $0.8$–$0.9\%$ of spacings fall below 0.2.
- Spacings near 0 are rare, and the histogram rises roughly like $s^2$. In other words, quadratic repulsion is visible.
- The smallest spacing is typically about $0.02$–$0.05$. The probability that some spacing falls below $s$ is about $19000\cdot(\pi^2/9)s^3$, which equals $\tfrac12$ at $s\approx0.03$.

A plot of the histogram with the curve $p(x)$ and the Poisson density $e^{-x}$ overlaid shows the GUE data on $p$ and nowhere near $e^{-x}$. Poisson would put $18\%$ below 0.2 (Exercise H.2).

**(b) Comparison with the zeros of $\zeta$ (table of §H.2).**

*Qualitatively the zeros behave like the GUE spectrum:*

- Small spacings are strongly suppressed: $0.5\%$ below 0.2, versus about $0.85\%$ for GUE and $18\%$ for Poisson.
- The mode is near 0.9–1.0.
- The tail decays fast, with about 1.2% of zeta spacings above 2 against 1.7% for GUE.

*Quantitatively, at heights 100–5,000 the zeta distribution is visibly narrower than GUE:*

- It has fewer small spacings: first bin $0.024$ versus $0.042$, and 0.2–0.4 bin $0.187$ versus $0.265$.
- It has a taller peak: $1.051$ versus $0.929$ in the 0.8–1.0 bin.
- It has slightly fewer spacings in the 1.4–2.0 tail.

*These differences are real, not noise:*

- The 0.8–1.0 bin contains about 940 zeta spacings, so its standard error is about $0.034$. The gap of $0.12$ is about $3.5$ standard errors.
- The first bin contains about 22 zeta spacings against about 38 expected under GUE.

The GUE simulation at $N=50$ does *not* show this narrowing. The good conclusion is that it is a low-height effect of the zeros, not of the matrices. The approach of the zeros to GUE statistics is slow, governed by $\log(T/2\pi)$, which is only about 2.8–6.7 here. As §H.2 states, near the $10^{23}$-rd zero the agreement is essentially perfect.

**(c) Optional observations an excellent answer might add:**

- Repeating with real symmetric matrices (the GOE) gives *linear* repulsion, with surmise $\frac\pi2xe^{-\pi x^2/4}$. Its first-bin density is $(1-e^{-0.01\pi})/0.2\approx0.155$, which clearly fits the zeros worse than GUE.
- Using all 49 spacings without unfolding gives a distorted, broadened histogram, because the edge spacings are larger.
- Increasing $N$ changes the bulk spacing histogram very little: $N=50$ is already effectively "large".

::: rubric
**Nature of the task.** This is an explore exercise. There is no single correct answer, so feedback should assess the method, the numbers obtained and the interpretation. The grader should not give a right/wrong verdict.

**Essential elements to look for:**

1. **Correct GUE sampling.**
   - Matrices must be complex Hermitian, e.g. $(A+A^*)/2$ or $/(2\sqrt2)$ with i.i.d. complex Gaussian $A$, or entries drawn directly with diagonal variance equal to twice the variance of each off-diagonal real/imaginary part.
   - The overall scale does not matter.
   - Eigenvalues should be computed with a Hermitian solver, or otherwise confirmed real and sorted.
   - 1,000 matrices of size $50\times50$, as asked; more is fine.
2. **Use of central eigenvalues only.** Any choice from 1 to about 30 central spacings per matrix is fine. Edge eigenvalues should be excluded or properly unfolded.
3. **Proper rescaling to local mean spacing 1.** Acceptable methods:
   - multiply by the semicircle density $\sqrt{2N-x^2}/\pi$ (or the analogue for the student's normalization);
   - divide each index-$j$ spacing by its average over matrices;
   - divide central spacings by their overall mean.

   The student should check that the resulting mean is about 1.
4. **Histogram with bins of width 0.2 on $[0,2]$**, so it is comparable with §H.2, shown as a density (fraction/0.2), with the Wigner surmise and ideally $e^{-x}$ overlaid or tabulated.
5. **Correct findings for GUE.**
   - The histogram fits $p(x)$ within statistical error.
   - About $0.8$–$0.9\%$ of spacings fall below 0.2, giving a first-bin density of about $0.04$.
   - The peak density is about $0.93$ in the 0.8–1.0 bin.
   - There is clear quadratic repulsion and no resemblance to Poisson (18% below 0.2).
6. **Comparison with the zeta zeros.** The student should state:
   - the qualitative agreement: repulsion, shape, absence of Poisson behaviour;
   - and ideally notice the quantitative differences at these heights: zeta has fewer small spacings (0.024 vs about 0.04) and a taller, narrower peak (1.05 vs about 0.93).

   A good answer attributes these to low height, with slow, logarithmic convergence and agreement at Odlyzko's heights. It does not attribute them to noise, nor treat them as evidence against GUE.

**Do not penalize:**

- A student whose GUE first bin reads about $0.042$ while the book's Wigner row says $0.032$. The book's row is the midpoint value $p(0.1)$; the bin average is $0.042$. If the student notices this discrepancy, it is a plus.
- Different random seeds, normalizations, numbers of central eigenvalues, or plotting choices.
- Use of the semicircle law as a stated standard fact.

**Common mistakes and how serious they are:**

- **Serious** (the result is not a GUE experiment):
  - real symmetric (GOE) matrices, which give linear repulsion and a first bin of about 0.15;
  - complex symmetric matrices ($A+A^T$) or non-Hermitian matrices.
- **Significant:**
  - using all eigenvalues with no unfolding, or normalizing by the global mean $2R/N$, which broadens the histogram and over-weights large spacings;
  - forgetting to normalize the histogram as a density.
- **Moderate:**
  - comparing only by eye, with no numbers, bin values or plot;
  - claiming perfect agreement with the zeta table without noting the visible differences in the first bins and the peak;
  - claiming the zeta data refute the GUE model.
- **Minor:**
  - too few spacings (e.g. only the single central spacing, giving 1,000 spacings) without acknowledging the larger noise;
  - not reporting the mean after rescaling.

**What strong feedback should highlight:**

- correctness of the Hermitian construction;
- soundness of the unfolding;
- quantitative bin-by-bin comparison with error estimates of about $1/\sqrt{\text{count}}$;
- the observation that GUE fits $p(x)$ well while zeros at heights $\le5000$ are somewhat narrower;
- optional extras: GOE contrast, smallest spacing, dependence on $N$.
:::
::::

:::: {.solution for="ex-H.4" status="draft"}
**What the exercise asks.** Montgomery's function (§H.3) concerns *all* pairs of zeros, not only consecutive ones. The nearest-neighbour spacings of §H.1 and the Wigner surmise of §H.2 are a different statistic. The task is to:

- turn the list of zeros into a histogram of normalized pair distances;
- scale it so that it measures a density tending to 1;
- set it against
$$
R_{\rm M}(u)=1-\left(\frac{\sin\pi u}{\pi u}\right)^2 ,
$$
with the Poisson value $R\equiv 1$ shown for contrast.

There is no single correct output. Below are a recommended method, the exact values of Montgomery's curve, and the features the data must show. Several of those features follow rigorously from the spacing table in §H.2.

### 1. Data

Computational Project 22.2 (zeros located by sign changes of the Riemann–Siegel function $Z$, @app-K) gives the zeros $\gamma_{30},\dots,\gamma_{4520}$ with $100<\gamma<5000$. That is $4{,}491$ zeros.

As a check, use the smooth main term of $N(T)$ (@sec-21.1),
$$
N(T)\approx \frac{T}{2\pi}\log\frac{T}{2\pi}-\frac{T}{2\pi}+\frac78 .
$$
At $T=5000$ we have $T/2\pi=795.775$ and $\log 795.775=6.6793$, so $N(5000)\approx 5315.3-795.8+0.9\approx 4520$. Since $N(100)=29$, the range holds $4520-29=4491$ zeros, as §H.2 states.

The mean spacing $2\pi/\log(T/2\pi)$ falls from $2.27$ at $T=100$ to $0.94$ at $T=5000$. So raw differences $\gamma_m-\gamma_n$ must be rescaled before they are pooled.

### 2. Unfolding

The cleanest method replaces each zero by its "expected index":
$$
w_n=\frac{\gamma_n}{2\pi}\log\frac{\gamma_n}{2\pi e}+\frac78 .
$$
By @sec-21.1, $w_n$ differs from $n$ only by the small, bounded-on-average term coming from $S(\gamma_n)$. The unfolded points have mean spacing 1.

An acceptable alternative scales each difference by the local density at the lower zero, as in §H.1:
$$
u_{nm}=(\gamma_m-\gamma_n)\,\frac{1}{2\pi}\log\frac{\gamma_n}{2\pi}.
$$
For pair distances of a few mean spacings the two methods differ negligibly.

### 3. The pair-correlation histogram

Fix a cutoff $U$ (say $U=3$) and a bin width $\Delta$ (0.1 or 0.2). Proceed as follows.

1. For each $n$, run through $m=n+1,n+2,\dots$ until $w_m-w_n>U$, recording each difference $u=w_m-w_n$. Never pair a zero with itself; that pairing is the $\delta(u)$ term in Montgomery's full statement and is excluded from the formula in §H.3.
2. Let $c_j$ be the number of recorded differences in the bin $[j\Delta,(j+1)\Delta)$. Set
$$
R_j=\frac{c_j}{N'\,\Delta}.
$$
Here $N'$ counts the zeros used as left endpoints. To avoid edge loss, take only those with $w_n\le w_{\max}-U$. The loss from ignoring this is only of order $U/N\approx 0.07\%$.

With this normalization $R_j$ is the average number of zeros per unit (normalized) length at distance about $u$ to the right of a given zero. It tends to 1 for large $u$, and Poisson points give $R\equiv1$.

The total number of pairs with $u\le3$ comes out near $4491\times 2.5\approx 11{,}300$.

A common error is to divide by the total number of pairs, $N(N-1)/2$. That gives a probability distribution of tiny values that cannot be compared with $R_{\rm M}$.

A minimal script:

```python
import numpy as np
g = np.loadtxt("zeros_100_5000.txt")           # Project 22.2
w = g/(2*np.pi)*np.log(g/(2*np.pi*np.e)) + 7/8
U, d = 3.0, 0.2
diffs = []
for i in range(len(w)):
    if w[i] > w[-1] - U: break
    j = i + 1
    while j < len(w) and w[j] - w[i] <= U:
        diffs.append(w[j] - w[i]); j += 1
n_left = sum(w <= w[-1] - U)
counts, edges = np.histogram(diffs, bins=np.arange(0, U + d/2, d))
R = counts/(n_left*d)
```

### 4. Montgomery's curve, bin by bin

To compare with a histogram, average $R_{\rm M}$ over each bin. I computed these averages by Simpson's rule from values of $R_{\rm M}$ at spacing $0.1$:

- For the first bin I cross-checked with the series $R_{\rm M}=\tfrac{x^2}{3}-\tfrac{2x^4}{45}+\tfrac{x^6}{315}-\dots$ with $x=\pi u$. Both give $0.0425$.
- For the second bin I cross-checked with step $0.05$. Both give $0.2675$.

| $u$ | 0–0.2 | 0.2–0.4 | 0.4–0.6 | 0.6–0.8 | 0.8–1.0 | 1.0–1.2 | 1.2–1.4 | 1.4–1.6 | 1.6–1.8 | 1.8–2.0 |
|---|---|---|---|---|---|---|---|---|---|---|
| Montgomery (bin average) | 0.042 | 0.267 | 0.592 | 0.858 | 0.983 | 0.991 | 0.962 | 0.956 | 0.977 | 0.996 |
| Poisson | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

Features of the curve:

- $R_{\rm M}(u)\approx \pi^2u^2/3$ near 0. This is quadratic vanishing, the repulsion.
- $R_{\rm M}(u)=1$ at every positive integer and $R_{\rm M}<1$ in between. The dips have depth about $1/(\pi^2u^2)$: $4.5\%$ at $u=1.5$ and $1.6\%$ at $u=2.5$.
- **Sum rule.** Since $\int_0^\infty \sin^2x/x^2\,dx=\pi/2$, substituting $x=\pi u$ gives
$$
\int_0^\infty\Bigl(\frac{\sin\pi u}{\pi u}\Bigr)^2du=\frac12 .
$$
So $\int_0^U R_{\rm M}=U-\tfrac12+O(1/U)$. Numerically, $\int_0^2R_{\rm M}\approx1.525$ and $\int_0^3R_{\rm M}\approx2.517$. Repulsion removes exactly half a zero's worth of neighbours compared with Poisson.

### 5. What the data show

**(a) Below $u\approx0.8$ the pair correlation is essentially the spacing histogram of §H.2.** A non-consecutive pair at distance $<0.4$ would need two adjacent spacings summing to less than $0.4$, so one of them would be below $0.2$. Only $0.5\%$ of spacings are that small, and repulsion makes the neighbouring spacing large. Since $R(u)=p_1(u)+p_2(u)+\cdots$, where $p_k$ is the density of the distance to the $k$-th neighbour, the data must give approximately:

| $u$ | 0–0.2 | 0.2–0.4 | 0.4–0.6 | 0.6–0.8 | 0.8–1.0 |
|---|---|---|---|---|---|
| data (expected) | $\approx0.024$ | $\approx0.19$ | $\approx0.53$ | $\ge0.92$ | $\ge1.05$ |
| Montgomery | 0.042 | 0.267 | 0.592 | 0.858 | 0.983 |

- The first bin holds about 22 pairs. This is the $0.5\%$ of the 4,490 spacings below $0.2$ (§H.2). Montgomery predicts about $0.0425\times0.2\times4491\approx38$, and Poisson predicts about 900.
- No pair is closer than $0.089$.
- The last two entries are rigorous lower bounds, because $R\ge p_1$.

So the repulsion is unmistakable, and the data have the right qualitative shape. Quantitatively, the zeros at this height have *fewer* close pairs than Montgomery's formula, by about 30–45% for $u<0.4$. They have *more* pairs near $u\approx0.6$–$1.0$: about $7$–$8\%$ above the curve, which exceeds sampling noise. The zeros between 100 and 5000 are somewhat more regularly spaced than the asymptotic GUE prediction.

**(b) For $u\gtrsim1$ the data should hover near 1.** Each width-0.2 bin there holds about $0.2\times4491\approx900$ pairs, so sampling fluctuations are of order $\sqrt{900}/900\approx3\%$ per bin. The predicted dips of $3$–$4.5\%$ near $u=1.3$–$1.5$ are therefore at the edge of what this sample can resolve. A good answer says this rather than over-reading individual bins.

**(c) Optional sum-rule check.** The cumulative count $\frac1{N'}\#\{\text{pairs with }u\le U\}$ should be close to $U-\tfrac12$: about $1.5$ at $U=2$ and $2.5$ at $U=3$. Poisson would give $U$. This reflects that the unfolded zeros $w_n$ are close to the integers $n$.

### 6. Interpretation

**Why the discrepancy is expected.** The agreement is good but visibly imperfect, and this is expected rather than a contradiction. §H.2 notes that agreement improves with height, and Odlyzko's data near the $10^{23}$-rd zero match GUE to within line width. At heights 100–5000, $\log(T/2\pi)$ is only between $2.8$ and $6.7$. Lower-order corrections therefore remain visible. Bogomolny and Keating later computed these corrections from the Hardy–Littlewood prime-pair conjecture; this is beyond the book.

**What the computation does not do.** It does not verify Montgomery's theorem. That theorem assumes RH and concerns averages against test functions whose Fourier transforms are supported in $(-1,1)$, so it says nothing directly about a histogram. Nor does the computation prove the conjecture. It is evidence, and it illustrates the phenomenon of §H.3.

::: rubric
This is an explore exercise, so feedback should assess the quality of the computation and the comparison rather than issue a right/wrong verdict. Good feedback looks for the following.

**Essential elements (each missing one is a real weakness):**

- **Correct data set.** The answer uses the zeros with $100<\gamma<5000$, about 4,491 of them, from Project 22.2 or recomputed via Riemann–Siegel.
- **Unfolding.** Differences are normalized to mean spacing 1, either by the smooth counting function $w_n=\frac{\gamma_n}{2\pi}\log\frac{\gamma_n}{2\pi e}+\frac78$ or by local scaling with $\frac1{2\pi}\log\frac{\gamma_n}{2\pi}$. Either is fine.
  - Raw differences $\gamma_m-\gamma_n$ pooled across heights are a serious error: they smear the picture, since the mean spacing varies from 2.27 to 0.94.
- **All pairs, not just consecutive ones.** Self-pairs are excluded, and $m$ runs over all later zeros within the cutoff.
  - Computing only consecutive spacings reproduces §H.2 and is a major error. It is the nearest-neighbour distribution, not the pair correlation. It agrees with the pair correlation only for $u\lesssim0.8$.
- **Correct normalization.** The histogram is scaled as count/($N\cdot$bin width) so that it tends to 1 for large $u$, or rescaled consistently with that.
  - Dividing by the total number of pairs, or by the sample size without the bin width, gives numbers not comparable with $1-(\sin\pi u/\pi u)^2$. This is a significant error unless it is corrected before the comparison.
  - Counting both orders $m\ne n$ is acceptable if the answer divides by $2N\Delta$ or folds to $|u|$.
- **Comparison.** The data are plotted or tabulated against $R_{\rm M}(u)=1-(\sin\pi u/\pi u)^2$, ideally with the Poisson line $R=1$.
  - Comparing with the Wigner surmise instead is a conceptual error: wrong statistic.
- **Key observations.** The answer should state:
  - the strong suppression near $u=0$: about 22 pairs below $u=0.2$, versus about 38 from Montgomery and about 900 from Poisson;
  - the rise to about 1 by $u\approx1$;
  - that overall agreement with Montgomery is far better than with Poisson.

**Marks of a strong answer:**

- **Quantitative detail.** Bin values of the right size: data about $0.024,\ 0.19,\ 0.53$ in the first three 0.2-bins, against Montgomery's $0.042,\ 0.267,\ 0.592$.
- **Overshoot.** Noting that data exceed the formula near $u\approx0.6$–$1.0$, where the data are at least $0.92$ and $1.05$ against Montgomery's $0.858$ and $0.983$.
  - Bin values computed by the reader may differ slightly from these if the bins or unfolding differ. Values matching to within about 0.01–0.02 are consistent.
- **Explaining the low-$u$ agreement with §H.2.** Recognizing that for small $u$ the pair correlation essentially coincides with the nearest-neighbour histogram.
- **Noise estimate.** Roughly a few percent per bin for $u\ge1$, and the consequence that the small dips near $u=1.5$ (about 4.5%) are barely resolvable.
- **Finite-height explanation.** Attributing the residual discrepancy to finite height ($\log(T/2\pi)\le 6.7$) and noting that agreement improves at greater heights (Odlyzko, §H.2).
- **Optional extras deserving credit:**
  - the sum rule $\int_0^\infty(\sin\pi u/\pi u)^2du=\tfrac12$, with a cumulative-count check near $U-\tfrac12$;
  - edge corrections;
  - a Fourier/form-factor version of the computation.

**Common mistakes to flag:**

- **Wrong or reversed claims.**
  - Claiming the data "confirm" or "prove" Montgomery's theorem or RH. The theorem assumes RH and concerns restricted Fourier support; the computation is only evidence for the conjecture.
  - Asserting perfect agreement, or claiming the data exceed Montgomery at small $u$. The spacing table in §H.2 forces fewer close pairs than the formula for $u<0.4$.
- **Over-interpretation.** Treating bin-to-bin fluctuations of about 3% at $u>1$ as meaningful.
- **Misstating the formula.**
  - Writing $1-\sin\pi u/(\pi u)$ without the square.
  - Writing $1-(\sin u/u)^2$ without the factor $\pi$.
  - Including the self-pair $\delta(u)$ in the histogram.
- **Arithmetic errors in Montgomery's bin values.** Correct values are 0.042, 0.267, 0.592, 0.858, 0.983, 0.991, 0.962, 0.956, 0.977, 0.996 for 0.2-bins on $[0,2]$. Point values, for example $R_{\rm M}(0.5)=0.595$ and $R_{\rm M}(1.5)=0.955$, are also acceptable.

**Overall feedback guide:**

- **Excellent.** Correct unfolding, all-pairs histogram with proper normalization, a clear plot or table against Montgomery and Poisson, and the quantitative discrepancies identified and sensibly explained.
- **Adequate.** Correct method and a qualitative comparison (repulsion, approach to 1) without quantitative discussion.
- **Needs rework.** Any of: consecutive spacings only, no unfolding, normalization that makes the comparison meaningless, or the wrong comparison curve.
:::
::::
