---
file: appI
---

:::: {.solution for="ex-I.1" status="draft"}
The identity is correct as stated, with the sum taken over the divisors $d \mid n$. All Dirichlet series below are used only for real $s>1$, so nothing beyond calculus is needed.

**Notation.** For an arithmetic function $f$ write $F_f(s)=\sum_{n\ge1} f(n)n^{-s}$. We use two standard facts about Dirichlet series:

- **(P) Products.** If $F_f(s)$ and $F_g(s)$ converge absolutely, then $F_f(s)F_g(s)=F_{f*g}(s)$. This follows by multiplying the absolutely convergent series and grouping the terms with $dm=n$.
- **(U) Uniqueness.** If $\sum c_n n^{-s}$ converges absolutely and equals $0$ for all real $s>1$, then every $c_n=0$.

*Proof of (U).* Suppose not, and let $m$ be the least index with $c_m\neq0$. Then for $s\ge2$,
$$
c_m=-\sum_{n>m} c_n\Big(\frac{m}{n}\Big)^{s}.
$$
Each term tends to $0$ as $s\to\infty$. Each term is also bounded by $|c_n|m^2/n^2$, which is summable. By dominated convergence for series (or by splitting the sum into a finite head and a uniformly small tail), the right side tends to $0$. Hence $c_m=0$, a contradiction.

**Convergence.** We have $0\le\Lambda(n)\le\log n$, and $\sum_n (\log n)^k n^{-s}$ converges for every $s>1$ and every $k\ge 0$. So all the series below converge absolutely for $s>1$. They also converge uniformly on $[s_0,\infty)$ for each $s_0>1$, by the Weierstrass M-test with majorant $(\log n)^k n^{-s_0}$.

**Step 1: the three basic series.** Since $\frac{d}{ds}n^{-s}=-(\log n)\,n^{-s}$, the series of derivatives converges uniformly on $[s_0,\infty)$. Termwise differentiation is therefore justified, and
$$
\zeta'(s)=-\sum_{n}\frac{\log n}{n^{s}},\qquad \zeta''(s)=\sum_n\frac{(\log n)^2}{n^{s}} .
$$
From $\log = 1*\Lambda$ and (P),
$$
\zeta(s)\,F_\Lambda(s)=F_{\log}(s)=-\zeta'(s).
$$
For real $s>1$ we have $\zeta(s)\ge1>0$, so
$$
F_\Lambda(s)=-\frac{\zeta'(s)}{\zeta(s)} .
$$
Since $\mu*1=\varepsilon$ (the identity for $*$), (P) gives $F_\mu(s)\zeta(s)=1$. Then $\Lambda_2=\mu*(\log)^2$ and (P) give
$$
F_{\Lambda_2}(s)=F_\mu(s)\,\zeta''(s)=\frac{\zeta''(s)}{\zeta(s)} .
$$

**Step 2: differentiate $F_\Lambda$.** Termwise differentiation, justified as above, gives
$$
F_\Lambda'(s)=-\sum_n\frac{\Lambda(n)\log n}{n^s}=-F_{\Lambda\log}(s).
$$
Differentiating the quotient instead gives
$$
\frac{d}{ds}\Big(-\frac{\zeta'}{\zeta}\Big)=-\frac{\zeta''}{\zeta}+\Big(\frac{\zeta'}{\zeta}\Big)^{2}.
$$
Equating the two expressions and rearranging,
$$
\frac{\zeta''(s)}{\zeta(s)}=F_{\Lambda\log}(s)+F_\Lambda(s)^2 .
$$
By (P), $F_\Lambda(s)^2=F_{\Lambda*\Lambda}(s)$. Therefore, for all real $s>1$,
$$
\sum_n\frac{\Lambda_2(n)}{n^s}=\sum_n\frac{\Lambda(n)\log n+(\Lambda*\Lambda)(n)}{n^s}.
$$

**Step 3: compare coefficients.** Subtract the two sides and apply (U) to the difference, which converges absolutely. Every coefficient vanishes, so for every $n\ge1$
$$
\Lambda_2(n)=\Lambda(n)\log n+\sum_{d\mid n}\Lambda(d)\Lambda(n/d). \qquad\blacksquare
$$

**Alternative (the same computation on coefficients).** Let $L$ be the operator $(Lf)(n)=f(n)\log n$; this is what $-\frac{d}{ds}$ does to coefficients. Because $\log(dm)=\log d+\log m$, $L$ is a derivation:
$$
L(f*g)=(Lf)*g+f*(Lg).
$$
Note also that $L1=\log$. Applying $L$ to $\log=1*\Lambda$:
$$
(\log)^2=L(1*\Lambda)=\log*\Lambda+1*(\Lambda\log)=1*(\Lambda*\Lambda)+1*(\Lambda\log).
$$
Convolving with $\mu$ and using $\mu*1=\varepsilon$ gives $\Lambda_2=\Lambda*\Lambda+\Lambda\log$.

**Sanity check.**

- For $n=p$: $\Lambda_2(p)=\log^2 p-\log^2 1=\log^2p$. The right side is $\log p\cdot\log p+2\Lambda(1)\Lambda(p)=\log^2p$.
- For $n=pq$ with $p\neq q$: $\Lambda_2(pq)=\log^2(pq)-\log^2p-\log^2q=2\log p\log q$. The right side is $0+\Lambda(p)\Lambda(q)+\Lambda(q)\Lambda(p)$, which agrees.

::: rubric
- **Essential steps for a full-credit Dirichlet-series proof:**
  1. Identify the series:
     - $\sum\Lambda(n)n^{-s}=-\zeta'/\zeta$, derived from $\log=1*\Lambda$ and $\zeta'=-\sum\log n\, n^{-s}$;
     - $\sum\Lambda_2(n)n^{-s}=\zeta''/\zeta$, from $\Lambda_2=\mu*\log^2$, $\zeta''=\sum(\log n)^2n^{-s}$ and $\sum\mu(n)n^{-s}=1/\zeta$.
  2. Differentiate $-\zeta'/\zeta$ in two ways:
     - termwise, giving $-\sum\Lambda(n)\log n\,n^{-s}$;
     - by the quotient rule, giving $-\zeta''/\zeta+(\zeta'/\zeta)^2$.
  3. Recognize $(\zeta'/\zeta)^2$ as the series of $\Lambda*\Lambda$, using products of Dirichlet series.
  4. Conclude by uniqueness of Dirichlet coefficients.
- **Rigor points:**
  - The argument should mention, at least briefly, why termwise differentiation is valid (uniform or absolute convergence for $s>1$, using $\Lambda(n)\le\log n$).
  - It should state that coefficients of a Dirichlet series are determined by its values. Citing uniqueness as known is fine; it need not be proved.
  - Division by $\zeta(s)$ is fine for real $s>1$.
  - Omitting these justifications entirely costs a small amount; do not mark the answer down to "partly correct" for this alone.
- **Acceptable alternatives:**
  - The purely arithmetic derivation, using that $f\mapsto f\log$ is a derivation of $*$, applied to $\log=1*\Lambda$ and then convolved with $\mu$. This is full credit; it is the coefficient form of "differentiating Dirichlet series".
  - A formal-series argument that appeals to uniqueness of coefficients.
- **Common mistakes:**
  - Sign errors in $\zeta'$ or $(\zeta'/\zeta)'$. If they are corrected or cancel consistently, this is minor. If they lead to a wrong identity such as $\Lambda\log-\Lambda*\Lambda$, it is a major error.
  - Writing $\Lambda_2$'s series as $\zeta''$ rather than $\zeta''/\zeta$, i.e. forgetting the $\mu$. This is a major error.
  - Claiming $(\zeta'/\zeta)^2$ corresponds to $\Lambda^2$ (a pointwise square) instead of $\Lambda*\Lambda$. This is a major error.
  - Verifying only small cases such as $n=p$ or $n=pq$. This is not a proof.
- **Grades:**
  - **Correct:** all four essential steps with the correct identity. Light justification of convergence and uniqueness is acceptable. The arithmetic-derivation proof also counts as correct.
  - **Partly correct:** the right strategy with one substantive gap, such as a missing uniqueness step, the product rule asserted without connecting it to $*$, or an uncorrected sign slip in an otherwise sound derivation.
  - **Incorrect:** a wrong generating function for $\Lambda_2$, confusion of pointwise and Dirichlet products, a final identity that is wrong, or only numerical checks.
:::
::::

:::: {.solution for="ex-I.2" status="draft"}
Throughout, $\Lambda(m)=\log p$ if $m=p^k$ is a power of a prime $p$ with $k\ge 1$, and $\Lambda(m)=0$ otherwise. In particular $\Lambda(1)=0$. We write $\omega(n)$ for the number of distinct prime factors of $n$. We must show:

$$
\omega(n)\ge 3 \;\Longrightarrow\; \Lambda_2(n)=0 .
$$

### Proof (using the identity of §I.2 / Exercise I.1)

The proof idea of Theorem I.1 (§I.2), which is proved in Exercise I.1, gives

$$
\Lambda_2(n)=\Lambda(n)\log n+\sum_{d\mid n}\Lambda(d)\,\Lambda\!\left(\frac nd\right).
$$

Suppose $\omega(n)\ge 3$.

* **First term.** $\Lambda(n)\ne 0$ only when $n$ is a prime power, and then $\omega(n)=1$. So $\Lambda(n)\log n=0$.
* **Each term of the sum.** Suppose $\Lambda(d)\Lambda(n/d)\ne 0$. Then both factors are non-zero, so $d=p^a$ and $n/d=q^b$ with $p,q$ prime and $a,b\ge1$. Hence $n=p^aq^b$, and every prime factor of $n$ is $p$ or $q$. That gives $\omega(n)\le 2$, a contradiction. So every term of the sum is $0$.

Therefore $\Lambda_2(n)=0$. Equivalently, $\Lambda_2(n)\ne0$ forces $\omega(n)\le 2$. $\blacksquare$

### Alternative proof (directly from the definition $\Lambda_2=\mu*(\log)^2$)

Let $n=p_1^{a_1}\cdots p_k^{a_k}$ with $k=\omega(n)\ge 3$. Put $\ell_i=\log p_i$ and $L=\log n$. Only squarefree divisors contribute to $\Lambda_2(n)=\sum_{d\mid n}\mu(d)\log^2(n/d)$. These are $d_S=\prod_{i\in S}p_i$ for $S\subseteq\{1,\dots,k\}$, with $\mu(d_S)=(-1)^{|S|}$ and $\log(n/d_S)=L-\sum_{i\in S}\ell_i$. Expanding the square,

$$
\Lambda_2(n)=\sum_{S}(-1)^{|S|}\Big(L^2-2L\sum_{i\in S}\ell_i+\sum_{i\in S}\sum_{j\in S}\ell_i\ell_j\Big)
= L^2\,\Sigma_{\varnothing}-2L\sum_{i}\ell_i\,\Sigma_{\{i\}}+\sum_{i,j}\ell_i\ell_j\,\Sigma_{\{i,j\}},
$$

where for a set $T$ we write $\Sigma_T=\sum_{S\supseteq T}(-1)^{|S|}$.

Writing $S=T\cup U$ with $U\subseteq\{1,\dots,k\}\setminus T$, the binomial theorem gives

$$
\Sigma_T=(-1)^{|T|}\sum_{U}(-1)^{|U|}=(-1)^{|T|}(1-1)^{k-|T|}.
$$

This is $0$ whenever $k-|T|\ge1$. Here $|T|\le 2<3\le k$, so every $\Sigma_T$ vanishes and $\Lambda_2(n)=0$. $\blacksquare$

The same argument shows that $\mu*(\log)^m$ vanishes when $\omega(n)>m$.

### Remarks (not required)

* $\Lambda_2(1)=\mu(1)\log^21=0$. This is consistent with the claim, since $\omega(1)=0$.
* The converse holds for $n>1$:
  * $\Lambda_2(p^a)=a\log^2p+(a-1)\log^2p=(2a-1)\log^2p$.
  * $\Lambda_2(p^aq^b)=2\log p\log q$ for $p\ne q$, since only $d=p^a$ and $d=q^b$ contribute.
* Numerical check: for $n=12$, $\log^212-\log^26-\log^24+\log^22\approx1.5231\approx2\log2\log3$. For $n=30$ the eight-term sum $\sum_{d\mid30}\mu(d)\log^2(30/d)$ evaluates to $0$ to four decimals.

::: rubric
- **Essential content (either route):**
  - **Route A, via the identity** $\Lambda_2(n)=\Lambda(n)\log n+\sum_{d\mid n}\Lambda(d)\Lambda(n/d)$. Quoting it is fine: it is stated in §I.2 and is Exercise I.1. The answer must
    - (a) observe that $\Lambda(n)\ne0$ only for prime powers, so the first term vanishes when $\omega(n)\ge2$; and
    - (b) show that a non-zero product $\Lambda(d)\Lambda(n/d)$ forces $d=p^a$, $n/d=q^b$, hence $n=p^aq^b$ with at most two distinct primes.
  - **Route B, directly from** $\mu*(\log)^2$. Any correct inclusion–exclusion / binomial computation over squarefree divisors is acceptable, such as the expansion above or an induction on $\omega(n)$ using $\sum_{d\mid m}\mu(d)=0$ for $m>1$. It must handle the quadratic term correctly: the cross terms $\ell_i\ell_j$ need $k\ge3$.
  - Other valid approaches are also fine. Examples: a Dirichlet-series/derivative argument combined with the support of $\Lambda$, or the recursion $\Lambda_2=\Lambda\log+\Lambda*\Lambda$ derived independently.
- **Logical direction:** only "$\omega(n)\ge3\Rightarrow\Lambda_2(n)=0$" is required.
  - Proving or stating the converse is a bonus, not required.
  - Asserting the converse incorrectly, e.g. claiming $\Lambda_2(1)\ne0$, costs a little, but only if it is used.
- **Common mistakes:**
  - Saying "$\Lambda(d)\Lambda(n/d)\ne0$ implies $n$ is a product of two primes" while forgetting prime powers. This is minor if the conclusion "at most two distinct primes" is still drawn correctly.
  - Forgetting to treat the term $\Lambda(n)\log n$. This is a moderate gap.
  - In Route B, checking only squarefree $n$, or only $n=p_1p_2p_3$, without the general argument. That is partly correct.
  - Using $\sum_{d\mid n}\mu(d)\log(n/d)=\Lambda(n)$ and then wrongly squaring it, i.e. $\Lambda_2\ne\Lambda^2$. That is incorrect.
  - Verifying numerically for a few $n$ only. That is incorrect as a proof.
- **Grading:**
  - **Correct:** a complete argument via either route, covering all $n$ with $\omega(n)\ge3$, including non-squarefree $n$.
  - **Partly correct:** the right idea with one gap, such as the omitted first term, the squarefree case only, or a hand-waved vanishing of the cross terms.
  - **Incorrect:** circular reasoning, a misidentified support of $\Lambda$, or examples only.
:::
::::

:::: {.solution for="ex-I.3" status="draft"}
**Note for the author:** The exercise needs a sentence of clarification. The right side of Theorem I.1 is $2x\log x+O(x)$, and the $O(x)$ term cannot be computed, so "both sides" can only mean the left side and the main term $2x\log x$. Their ratio does tend to $1$, but only at the rate $1-c/\log x$ with $c\approx 1.83$. At $x=10^{7}$ the ratio is still only about $0.886$. Readers who expect the ratio to be close to $1$ will think their code is wrong. A more informative request would be to also plot the normalised error
$$
D(x)=\frac{\text{LHS}(x)-2x\log x}{x}.
$$
This quantity tests the $O(x)$ claim directly. It settles near the constant $2E-1\approx-3.665$, where $E$ is defined in §2 below.

## 1. What is computed

For $x\ge 2$ put
$$
S(x)=\theta(x)\log x+\sum_{p\le x}\log p\;\theta\!\left(\frac{x}{p}\right),\qquad
M(x)=2x\log x,\qquad r(x)=\frac{S(x)}{M(x)} .
$$
All logarithms are natural. Since $\theta$ is a step function, $\theta(x/p)=\theta(\lfloor x/p\rfloor)$. Terms with $p>x/2$ vanish because $\theta(y)=0$ for $y<2$.

**Two useful rewritings.**

- The double sum counts ordered pairs of primes:
$$
\sum_{p\le x}\log p\,\theta(x/p)=\sum_{pq\le x}\log p\log q .
$$
- Hence the double sum, as a function of the integer $N$, increases from $N-1$ to $N$ by:
  - $2\log p\log q$ if $N=pq$ with $p<q$,
  - $(\log p)^{2}$ if $N=p^{2}$,
  - $0$ otherwise.

**Algorithms a reader might use.**

1. *Grid evaluation.* Sieve the primes up to $10^{7}$; there are $\pi(10^{7})=664{,}579$ of them. Store the prefix sums $\theta(n)$ for $n\le 10^{7}$ in an array of doubles, about 80 MB. For each $x$ on a grid, for example 200–1000 logarithmically spaced points from $10^{2}$ to $10^{7}$, sum $\log p\cdot\theta(\lfloor x/p\rfloor)$ over $p\le x/2$. This costs $O(\pi(x))$ per point, a few seconds in total.
2. *All integers.* Compute a smallest-prime-factor sieve and use the increment rule above. This gives $S(N)$ for every $N\le10^{7}$ in linear time.

Double precision is ample. The values are about $3\times10^{8}$, and accumulated rounding error is far below $10^{-6}$ in relative terms.

The plot should show $r(x)$ against $\log_{10}x$ or $\log x$. A good response also plots $D(x)$ or $(1-r(x))\log x$.

## 2. What a good response finds

**(a) The ratio rises slowly towards 1.**

There is a precise secondary term. The derivation below assumes the Prime Number Theorem, which the book proves in Chapters 14–15. Some steps are heuristic, and the numbers confirm them.

*Step 1: the sum of $\Lambda_2$.* Write $\sum_{n\le x}\Lambda_2(n)=\sum_{d\le x}\mu(d)G(x/d)$, as in the proof idea of Theorem I.1. Here
$$
G(y)=\sum_{m\le y}(\log m)^2=y\log^2y-2y\log y+2y+O(\log^2 y).
$$
Use the values
$$
\sum_d\frac{\mu(d)}{d}=0,\qquad \sum_d\frac{\mu(d)\log d}{d}=-1,\qquad \sum_d\frac{\mu(d)\log^2 d}{d}=-2\gamma.
$$
These come from the expansion $1/\zeta(s)=(s-1)-\gamma(s-1)^2+\cdots$. The main terms collapse to
$$
\sum_{n\le x}\Lambda_2(n)=2x\log x-2(1+\gamma)x+o(x).
$$
The same result is the residue of $\frac{\zeta''(s)}{\zeta(s)}\frac{x^s}{s}$ at $s=1$, since $\zeta''/\zeta=2/(s-1)^2-2\gamma/(s-1)+\cdots$.

*Step 2: pass from $\Lambda$ to primes.* Exercise I.1 gives
$$
\sum\Lambda_2=\sum_{n\le x}\Lambda(n)\log n+\sum_{mn\le x}\Lambda(m)\Lambda(n).
$$
- For the first sum, prime powers contribute only $O(\sqrt x\log x)$. Partial summation gives
$$
\sum_{p\le x}\log^2p=\theta(x)\log x-\int_2^x\frac{\theta(t)}{t}\,dt=\theta(x)\log x-x+o(x).
$$
- For the second sum, the pairs in which exactly one factor is a higher prime power contribute
$$
2x\sum_p\frac{\log p}{p(p-1)}+o(x)\approx1.510733\,x.
$$
  Pairs of two higher prime powers contribute $O(\sqrt x\log^2x)$.

*Step 3: combine.* Steps 1 and 2 give
$$
S(x)=2x\log x+(2E-1)x+o(x),\qquad 2E-1\approx-3.665164 .
$$
Here $E=-\gamma-\sum_p\frac{\log p}{p(p-1)}\approx-1.332582$ is Mertens' constant in
$$
\sum_{p\le x}\frac{\log p}{p}=\log x+E+o(1).
$$
Equivalently,
$$
r(x)\approx1-\frac{1.8326}{\log x}.
$$
This is entirely consistent with Theorem I.1: the $O(x)$ term is real and has a definite negative constant.

**Predicted values of $r(x)$:**

| $x$ | $\log x$ | $r(x)\approx 1-1.8326/\log x$ |
|---|---|---|
| $10^2$ | 4.605 | 0.602 (actual 0.611, see below) |
| $10^3$ | 6.908 | 0.735 |
| $10^4$ | 9.210 | 0.801 |
| $10^5$ | 11.513 | 0.841 |
| $10^6$ | 13.816 | 0.867 |
| $10^7$ | 16.118 | 0.886 |

The neglected terms are of size roughly $\sqrt x$ times powers of $\log x$. In $r(x)$ they are about $x^{-1/2}$ in size: around $10^{-2}$ at $x=10^{2}$ to $10^{3}$, and below $10^{-3}$ for $x\ge10^{5}$. A correct computation should therefore match the table to about two decimals, or three for $x\ge10^{5}$.

**(b) Hand check at $x=100$.**

- $\theta(100)=83.7284$, so $\theta(100)\log100=385.583$.
- The double sum runs over $p\le47$, using $\theta(50),\theta(33.3),\dots,\theta(2.13)$. It totals $177.281$. Its largest terms are $28.39$ $(p=2)$, $28.59$ $(p=3)$, $25.89$ $(p=5)$ and $20.06$ $(p=7)$.
- Hence $S(100)=562.865$ and $M(100)=921.034$, so $r(100)=0.6111$ and $D(100)=-3.58$.
- The asymptotic formula predicts $D\approx-3.665$.

This value is a useful test case for readers' code.

**(c) The normalised error is bounded and settles.**

$D(x)$ stays near $-3.67$ over the whole range, with fluctuations that shrink as $x$ grows. Equivalently, $(1-r(x))\log x$ flattens near $1.83$. This is the visible content of "$+O(x)$". If a reader fits $S(x)\approx2x\log x+Cx$ by least squares on $[10^{4},10^{7}]$, they should get $C\approx-3.66$ to $-3.67$.

**(d) Both terms carry half of the main term.**

$\theta(x)\log x\approx x\log x$, and the double sum is also about $x\log x$; at $x=10^{7}$ it is about $x\log x-3.7x$. Neither term alone gives $2x\log x$. This illustrates §I.2's remark that the content of the formula lies in the interaction of the two terms.

**(e) Variants a reader might compute instead.**

- **The $\psi$ form**, $\psi(x)\log x+\sum_{n\le x}\Lambda(n)\psi(x/n)$. This equals $\sum\Lambda_2+\int_1^x\psi(t)/t\,dt$, which is about $2x\log x-(1+2\gamma)x=2x\log x-2.154x$. So $r\approx1-1.077/\log x$, about $0.933$ at $10^{7}$.
- **$\sum_{n\le x}\Lambda_2(n)$ directly.** This is about $2x\log x-3.154x$, so $r\approx1-1.577/\log x$, about $0.902$ at $10^{7}$.

Both variants are legitimate versions of Selberg's formula, since they differ from $S$ by $O(x)$. In every version the ratio approaches 1 from below at rate $1/\log x$.

**(f) Shape of the graph.**

$S$ jumps at primes and at products of two primes, and $\theta(x)\log x$ grows continuously between primes. On a logarithmic $x$-axis the curve of $r(x)$ looks smooth and increasing beyond small $x$, with tiny wiggles.

::: rubric
This is an explore exercise. Give feedback rather than a strict verdict, but use the reference numbers to judge whether the computation is right.

**What a good response contains**

- **Correct definition of the left side.**
  - It uses $\theta(x)\log x+\sum_{p\le x}\log p\,\theta(x/p)$ with natural logarithms.
  - Alternatively, it uses the $\psi$ or $\Lambda_2$ version and says so.
  - It compares with $M(x)=2x\log x$, and acknowledges that the $O(x)$ term cannot be computed.
- **A sound and feasible algorithm.**
  - Grid evaluation with prefix sums of $\theta$ is fine.
  - The linear incremental method via $pq=N$ is also fine.
  - Evaluating $S$ naively at every integer up to $10^{7}$ (about $10^{12}$ operations) is not feasible. If the reader claims to have done it, ask how.
- **A plot of $r(x)=S(x)/2x\log x$ for $x$ up to $10^{7}$.** A logarithmic $x$-axis is preferred.
- **Numbers that agree with the reference.**
  - $r(10^{7})\approx0.886$, and roughly $0.80$ at $10^{4}$ and $0.867$ at $10^{6}$ for the $\theta$ version.
  - The $\psi$ version gives about $0.933$ at $10^{7}$; the $\Lambda_2$ version gives about $0.902$.
  - Agreement to two decimals is expected, or three for $x\ge10^{5}$.
  - $r(100)\approx0.611$ is a good spot check.
- **Correct interpretation.**
  - The ratio tends to 1 slowly, like $1-c/\log x$.
  - This is consistent with Theorem I.1 because the discrepancy is $O(x)$.
  - Ideally the reader plots or reports $(S-2x\log x)/x$ and finds it roughly constant, near $-3.67$ for $\theta$ or $-2.15$ for $\psi$.

**Extra credit (for strong responses)**

- Identifying the constant as $2E-1$ (or $-(1+2\gamma)$ for $\psi$), with a derivation in the spirit of §I.2's proof idea.
- Showing that each of the two terms contributes about $x\log x$.
- Observing that the fluctuations are of size about $\sqrt x$.

**Common mistakes and how to respond**

- *Concluding the formula is "wrong" or "only approximate" because $r(10^{7})\approx0.89$.* This is a significant misreading. Point out the $O(x)$ term and its $1/\log x$ effect on the ratio.
- *Treating $\theta(x/p)$ with non-integer argument incorrectly.* For example, interpolating, or using $x/p$ in place of $\theta(x/p)$. The latter just reproduces Mertens' theorem. Ask for $\theta(\lfloor x/p\rfloor)$.
- *Using $\log_{10}$ anywhere.* The ratio then comes out badly off, for instance far from the table values or tending to a constant other than 1. Ask the reader to recheck units.
- *Mismatches with the table.*
  - Counting $(p,q)$ and $(q,p)$ inconsistently, such as unordered pairs or double-counting $p^{2}$, shifts $S$ by about $x\log x/2$. The ratio then heads towards about $0.75$ or behaves erratically.
  - Mixing $\theta$ and $\psi$ gives values between the $\theta$ and $\psi$ predictions.
- *Only a handful of points, or stopping well short of $10^{7}$.* Treat this as incomplete but acceptable if the trend and interpretation are right.

**Summary judgement for feedback**

- **Strong:** correct computation matching the reference values, a plot, and the $1-c/\log x$ / $O(x)$ interpretation. Ideally also the normalised-error plot.
- **Adequate:** correct plot and values, but little or wrong interpretation of why the ratio is not near 1.
- **Weak:** values inconsistent with the reference (bug, wrong logs, wrong sum), or no plot. Also weak: a correct plot read as disproving or seriously undermining Theorem I.1.
:::
::::
