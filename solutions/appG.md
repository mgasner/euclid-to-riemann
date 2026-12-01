---
file: appG
---

:::: {.solution for="ex-G.1" status="draft"}
**Setting.** Let $H$ be a complex Hilbert space. Its inner product $\langle\cdot,\cdot\rangle$ is linear in the first slot, conjugate-symmetric ($\langle w,v\rangle=\overline{\langle v,w\rangle}$), and positive definite ($\langle v,v\rangle>0$ for $v\neq 0$). An operator $T$ is self-adjoint if
$$
\langle Tv,w\rangle=\langle v,Tw\rangle
$$
for all $v,w$ in its domain. If $T$ is unbounded, this identity holds on the domain of $T$, and that is all the argument below uses.

**Eigenvalues of a self-adjoint operator are real.** Suppose $Tv=\gamma v$ with $v\neq 0$ and $\gamma\in\mathbb{C}$. Then
$$
\gamma\,\langle v,v\rangle=\langle \gamma v,v\rangle=\langle Tv,v\rangle=\langle v,Tv\rangle=\langle v,\gamma v\rangle=\overline{\gamma}\,\langle v,v\rangle .
$$
The first equality is linearity in the first slot. The third is self-adjointness. The last uses conjugate-linearity in the second slot, which follows from linearity in the first slot together with conjugate symmetry. Hence $(\gamma-\overline{\gamma})\langle v,v\rangle=0$. Since $v\neq0$, we have $\langle v,v\rangle>0$, so $\gamma=\overline{\gamma}$, that is, $\gamma\in\mathbb{R}$.

The same argument can be phrased another way. For every $v$, $\langle Tv,v\rangle=\langle v,Tv\rangle=\overline{\langle Tv,v\rangle}$, so $\langle Tv,v\rangle$ is real. For an eigenvector, $\gamma=\langle Tv,v\rangle/\langle v,v\rangle$ is a quotient of two reals. In finite dimensions this is the familiar fact that a Hermitian matrix has real eigenvalues.

**Why this gives the Riemann Hypothesis.** Any complex number $\rho$ can be written as $\rho=\tfrac12+i\gamma$ by setting $\gamma:=-i(\rho-\tfrac12)$. A priori this $\gamma$ is a complex number. If $\gamma=a+ib$ with $a,b$ real, then
$$
\rho=\tfrac12+i(a+ib)=\Bigl(\tfrac12-b\Bigr)+ia,\qquad\text{so}\qquad \operatorname{Re}\rho=\tfrac12-\operatorname{Im}\gamma .
$$
Therefore $\operatorname{Re}\rho=\tfrac12$ if and only if $\gamma$ is real.

The Hilbert–Pólya hypothesis (§G.1) says the following. There is a self-adjoint operator $T$ such that, for **every** nontrivial zero $\rho$ of $\zeta$, the number $\gamma=-i(\rho-\tfrac12)$ is an eigenvalue of $T$. (Typically one asks that the eigenvalues be exactly these $\gamma$, with multiplicity, but containment is all we need.) By the first part, every such $\gamma$ is real. By the computation above, every nontrivial zero then has real part $\tfrac12$, which is the Riemann Hypothesis.

**Remarks.**

- The burden lies entirely on the word "every". The text writes the zeros as $\tfrac12+i\gamma$, but that notation does not assume $\gamma$ is real. A zero off the line would correspond to a non-real $\gamma$, and the operator is what rules it out.
- The symmetries of the zeros fit this picture but do not prove anything:
  - $\rho\mapsto 1-\rho$ corresponds to $\gamma\mapsto-\gamma$.
  - $\rho\mapsto\overline{\rho}$ corresponds to $\gamma\mapsto-\overline{\gamma}$.

  For a zero off the line these produce the four zeros $\rho,\overline\rho,1-\rho,1-\overline\rho$, with $\gamma$-values $\pm\gamma,\pm\overline\gamma$, none of them real. So the symmetries alone cannot force reality.
- The chapter quotes the stronger fact that the whole *spectrum* of a self-adjoint operator is real. The exercise needs only the elementary statement about eigenvalues proved above.

::: rubric
**Essential elements of a correct answer**

1. **Reality of eigenvalues, with a proof.**
   - The answer takes an eigenvector $v\neq0$ with $Tv=\gamma v$.
   - It uses self-adjointness, $\langle Tv,v\rangle=\langle v,Tv\rangle$.
   - It uses (conjugate-)linearity of the inner product to get $\gamma\langle v,v\rangle=\overline\gamma\langle v,v\rangle$.
   - It concludes $\gamma=\overline\gamma$ using $\langle v,v\rangle\neq0$, which holds because $v\neq0$ and the inner product is positive definite.
   - Any consistent convention is fine (linear in the first or the second slot).
2. **Link to RH.**
   - The answer observes that $\rho=\tfrac12+i\gamma$ gives $\operatorname{Re}\rho=\tfrac12-\operatorname{Im}\gamma$, or argues equivalently that real $\gamma$ forces $\operatorname{Re}\rho=\tfrac12$.
   - It states that the hypothesis must cover **all** nontrivial zeros, so that every nontrivial zero lies on the critical line.

**Acceptable alternatives**

- Showing $\langle Tv,v\rangle\in\mathbb{R}$ for all $v$, then writing $\gamma=\langle Tv,v\rangle/\langle v,v\rangle$.
- Working in finite dimensions with Hermitian matrices ($A^*=A$), using $\overline{v}^{T}Av$. This earns full credit if the answer says the same argument works in any Hilbert space. Without that remark, at most a minor deduction.
- Not discussing domains of unbounded operators is fine. A remark about them is a bonus, not a requirement.

**Common mistakes and their cost**

- Asserting "self-adjoint operators have real eigenvalues" with no argument, or merely quoting the text. This omits the main content: **incorrect**, or at best partly correct if the RH link is done well.
- Omitting that $\langle v,v\rangle\neq0$, or not requiring $v\neq0$. Minor deduction.
- Using only real symmetric matrices with real eigenvectors. This assumes what is to be proved, because real eigenvectors presuppose real eigenvalues. Significant deduction: **partly correct**.
- Treating $\gamma$ as real "by notation" in the RH part, without explaining that a zero off the line gives a non-real $\gamma$. Moderate deduction.
- Making the eigenvalues the zeros $\rho$ themselves instead of $\gamma=-i(\rho-\tfrac12)$. Real $\rho$ would put zeros on the real axis, not on the critical line. This is a serious error in the second part.
- Not saying that every nontrivial zero must correspond to an eigenvalue. For example, claiming that the zeros that happen to be eigenvalues settle RH. Moderate deduction.
- Arguing from the symmetries $\rho\leftrightarrow\overline\rho$ and $\rho\leftrightarrow1-\rho$ that $\gamma$ is real. This is false reasoning. Serious deduction in the second part.

**Verdicts**

- **Correct:** a complete proof of point 1 and a correct explanation of point 2, allowing at most minor slips.
- **Partly correct:** one of the two parts is correct and the other is missing or flawed. Also applies to a proof of point 1 that is circular in a fixable way, or to a point 2 that misses the "all zeros" quantifier.
- **Incorrect:** no genuine proof that the eigenvalues are real, combined with a missing or wrong link to RH. Also applies to an answer that confuses $\rho$ with $\gamma$ throughout.
:::
::::

:::: {.solution for="ex-G.2" status="draft"}
**Note for the author:** The phrase "the terms of $\lambda_n$ … are $1-\cos(n\theta)$" is slightly loose. The term belonging to a single zero is $1-e^{in\theta}$, which is complex. A zero and its conjugate together contribute $2\bigl(1-\cos(n\theta)\bigr)$, and $1-\cos(n\theta)$ is the real part of a single term. Since $\lambda_n$ is real and the sum is taken with conjugate pairs, the intended conclusion is unaffected. A clearer wording would be "each conjugate pair of zeros on the line contributes $2(1-\cos n\theta)\ge 0$."

**1. Zeros on the line map to the unit circle.** Write
$$
w(s) = 1-\frac1s=\frac{s-1}{s}, \qquad\text{so}\qquad |w(s)|=\frac{|s-1|}{|s|}.
$$
Thus $|w(s)|$ compares the distance from $s$ to $1$ with the distance from $s$ to $0$. Let $\rho=\tfrac12+i\gamma$ with $\gamma$ real. Then $\rho-1=-\tfrac12+i\gamma$, and
$$
|\rho-1|^2=\tfrac14+\gamma^2=|\rho|^2 .
$$
Hence $|1-1/\rho|=1$. Equivalently, $\rho-1=-\bar\rho$, so $1-1/\rho=-\bar\rho/\rho$, which has modulus $1$.

Since the modulus is $1$, we can write $1-1/\rho=e^{i\theta}$ for a real angle $\theta$. Explicitly, if $\rho=|\rho|e^{i\varphi}$, then $-\bar\rho/\rho=-e^{-2i\varphi}=e^{i(\pi-2\varphi)}$. For $\gamma>0$ this gives
$$
\theta=\pi-2\arctan(2\gamma)=2\arctan\frac{1}{2\gamma}.
$$

**2. The terms are non-negative.** The term of $\lambda_n$ for $\rho$ is $1-(1-1/\rho)^n=1-e^{in\theta}$. The conjugate $\bar\rho=\tfrac12-i\gamma$ is also a zero, because $\overline{\zeta(\bar s)}=\zeta(s)$. For it,
$$
1-1/\bar\rho=\overline{1-1/\rho}=e^{-i\theta}.
$$
The pair therefore contributes
$$
(1-e^{in\theta})+(1-e^{-in\theta}) = 2-2\cos(n\theta)=2\bigl(1-\cos(n\theta)\bigr)\;\ge\;0 .
$$
Equivalently, $\operatorname{Re}(1-e^{in\theta})=1-\cos(n\theta)\ge0$.

Consequently, if every nontrivial zero lies on the line (the Riemann Hypothesis), then $\lambda_n$ is a convergent sum of non-negative terms, so $\lambda_n\ge0$ for every $n$. This is the easy direction of Li's criterion (§G.3).

*Optional sanity check.* Take $n=1$. The pair contributes $2\operatorname{Re}(1/\rho)=1/|\rho|^2=1/(\gamma^2+\tfrac14)$, which agrees with $4\sin^2(\theta/2)$. For the first zero, $\gamma\approx14.134725$, this gives
$$
\frac{1}{200.0405}\approx0.004999,
$$
roughly a fifth of $\lambda_1\approx0.0231$.

**3. Why a zero off the line could make some $\lambda_n$ negative.** Since $|w(s)|=|s-1|/|s|$, the map $w$ sends:

- the line $\sigma=\tfrac12$ (points equidistant from $0$ and $1$) to the unit circle;
- the half-plane $\sigma>\tfrac12$ (closer to $1$) to the inside, $|w|<1$;
- the half-plane $\sigma<\tfrac12$ (closer to $0$) to the outside, $|w|>1$.

Suppose some zero $\rho_0=\beta+i\gamma_0$ has $\beta\ne\tfrac12$. By the functional equation, nontrivial zeros are symmetric under $s\mapsto1-s$. By the conjugate symmetry, they are symmetric under $s\mapsto\bar s$. So $\rho_0,\bar\rho_0,1-\rho_0,1-\bar\rho_0$ are all zeros, and two of them have real part $<\tfrac12$. Call one of these $\rho^*$, and write
$$
w^*=1-1/\rho^*=re^{i\alpha}, \qquad r>1 .
$$
The pair $\rho^*,\overline{\rho^*}$ contributes
$$
2-2\operatorname{Re}\bigl((w^*)^n\bigr)=2-2r^n\cos(n\alpha).
$$
Because $r>1$, the amplitude $r^n$ grows exponentially. For the infinitely many $n$ with $\cos(n\alpha)\ge\tfrac12$, this contribution is at most $2-r^n$, which is hugely negative. Such $n$ exist infinitely often: if $\alpha/2\pi$ is rational, take multiples of its denominator, where $\cos(n\alpha)=1$. Otherwise use the pigeonhole (Dirichlet) argument to find $n$ with $n\alpha$ arbitrarily close to $2\pi\mathbb Z$.

The other terms cannot compensate:

- The partner zeros with real part $>\tfrac12$ have $|w|<1$, so their terms are bounded by $2$.
- Zeros on the line give non-negative terms, but these grow only polynomially in $n$. Each pair contributes at most $\min(4,\,n^2\theta^2)$ with $\theta\approx1/\gamma$, and the zeros are sparse enough that this total is far smaller than $r^n$. Li's numerics show the line contributes about $\tfrac n2\log n$.

So a single zero off the line injects an exponentially growing oscillating term, and $\lambda_n$ should eventually be negative. Since $r$ may be extremely close to $1$, especially for a zero of large height, this might happen only for enormous $n$. That is the point made in §G.3.

*(Beyond what is asked.)* Making this rigorous requires handling possibly several off-line zeros with the same maximal $|w|$. There are only finitely many zeros with $|w|\ge1+\varepsilon$, since $|w|\to1$ as $|\gamma|\to\infty$ in the strip. Simultaneous Dirichlet approximation then makes all their angles $n\alpha_k$ near $0$ at once. This is Li's proof of the converse.

::: rubric
**Part 1: the modulus computation (essential).**

- The answer must show $|\rho-1|=|\rho|$ for $\rho=\tfrac12+i\gamma$. Either of these is fine:
  - computing both moduli as $\sqrt{1/4+\gamma^2}$;
  - noting $\rho-1=-\bar\rho$.
- It must conclude $|1-1/\rho|=1$.
- Brute-force alternatives are acceptable, for example $1-1/\rho=(\gamma^2-\tfrac14+i\gamma)/(\gamma^2+\tfrac14)$ followed by computing the modulus. Check that such algebra is correct.

**Part 2: the non-negativity (essential).**

- The answer writes $1-1/\rho=e^{i\theta}$, so the term is $1-e^{in\theta}$.
- It then explains why the contribution is $1-\cos n\theta\ge0$, by one of:
  - pairing with $\bar\rho$, which gives $e^{-i\theta}$ and a pair sum of $2(1-\cos n\theta)$;
  - taking real parts, since $\lambda_n$ is real.
- An explicit formula for $\theta$ is not required.
- Ideally the answer states the consequence: under RH, $\lambda_n$ is a sum of non-negative terms, so $\lambda_n\ge0$.
- Minor deduction (still "correct" if otherwise complete): calling the complex number $1-e^{in\theta}$ itself "$1-\cos n\theta$" with no mention of pairing or real parts.

**Part 3: the off-line heuristic (essential, qualitative).** A good answer contains:

- **The geometric fact.** $|1-1/s|<1$, $=1$, $>1$ according as $\operatorname{Re}s>$, $=$, $<\tfrac12$. Equivalently, $|1-1/s|$ compares the distances from $s$ to $1$ and to $0$.
- **The symmetry.** An off-line zero forces, via the functional equation and conjugate symmetry, a zero with $|1-1/\rho|>1$.
- **Exponential growth.** $|(1-1/\rho)^n|=r^n\to\infty$, and the oscillating factor $\cos(n\alpha)$ makes the term $1-r^n\cos(n\alpha)$ very negative for suitable $n$. This swamps the bounded or slowly growing contributions of the other zeros.
- **Credit for timing.** Give credit for noting that this may happen only for huge $n$ when $r$ is close to $1$.

**Common mistakes.**

- *Wrong direction for the half-planes.* Claiming a zero with $\operatorname{Re}\rho>\tfrac12$ gives $|w|>1$ is the wrong direction.
  - If the answer also invokes the $s\mapsto1-s$ symmetry, so that some zero is outside the circle anyway, deduct only slightly.
  - If the argument rests on the wrong direction without the symmetry, treat Part 3 as partly correct.
- *Missing growth.* Saying only "the modulus isn't 1, so the terms aren't of the form $1-\cos$" without identifying exponential growth is partly correct for Part 3.
- *Overclaiming.* Asserting that the answer has *proved* the converse of Li's criterion is an overclaim. A full proof is not expected, and the question says "might". Do not penalize a heuristic, but note the overclaim if a flawed "proof" is offered.
- *Losing the oscillation.* Saying the term is negative for all large $n$ is a minor error. The sign oscillates with $\cos(n\alpha)$.

**Verdicts.**

- **Correct:** Parts 1 and 2 done correctly, and Part 3 identifies $|1-1/\rho|>1$ for some zero (with correct reasoning) and the resulting exponential growth with oscillating sign.
- **Partly correct:** Parts 1–2 correct but Part 3 missing, vague, or with the direction error. Also: Part 3 good but the modulus computation flawed or $1-\cos n\theta\ge0$ unjustified.
- **Incorrect:** The modulus computation is wrong or missing, and there is no valid reason for non-negativity.
:::
::::

:::: {.solution for="ex-G.3" status="draft"}
**Setting up the computation.** By §G.3, $\lambda_n=\sum_\rho\bigl(1-(1-1/\rho)^n\bigr)$. The sum runs over nontrivial zeros, with each zero $\rho$ grouped with its conjugate $\bar\rho$. Each such pair contributes
$$
\bigl(1-w^n\bigr)+\bigl(1-\bar w^{\,n}\bigr)=2\bigl(1-\operatorname{Re} w^n\bigr),\qquad w=1-\frac1\rho .
$$

The first 1,000 zeros are known to lie on the critical line. They are available from Odlyzko's tables or from `mpmath.zetazero`, and the last one is $\gamma_{1000}\approx 1419.4225$. For these zeros, $\rho=\tfrac12+i\gamma$ and
$$
w=\frac{\rho-1}{\rho}=\frac{-\tfrac12+i\gamma}{\tfrac12+i\gamma}
=\frac{\gamma^2-\tfrac14+i\gamma}{\gamma^2+\tfrac14}.
$$

So $|w|=1$, as in Exercise G.2. The argument of $w$ is $\theta=\pi-2\arctan(2\gamma)=2\arctan\frac1{2\gamma}$. Hence each pair contributes $2(1-\cos n\theta)=4\sin^2(n\varphi)$ with $\varphi=\arctan\frac{1}{2\gamma}$. The truncated sums to compute are
$$
\lambda_n^{(1000)}=\sum_{k=1}^{1000}4\sin^2\!\Bigl(n\arctan\frac{1}{2\gamma_k}\Bigr),\qquad n=1,\dots,10 .
$$

Equivalently, one can sum $2\bigl(1-\operatorname{Re}(1-1/\rho_k)^n\bigr)$ in complex arithmetic. Double precision with $\gamma_k$ to about 9 digits is ample.

For $n=1$ the term simplifies to $2(1-\cos\theta)=1/(\gamma^2+\tfrac14)$, so
$$
\lambda_1=\sum_{\gamma>0}\frac{1}{\gamma^2+\tfrac14}.
$$

**The closed form.** We have $\lambda_1=1+\tfrac{\gamma_E}{2}-\tfrac12\log 4\pi$, where $\gamma_E$ is Euler's constant. Numerically:

- $\gamma_E/2=0.28860783$;
- $\log 4\pi=\log 4+\log\pi=1.38629436+1.14472989=2.53102425$, so $\tfrac12\log4\pi=1.26551212$;
- $\lambda_1=0.02309571$, matching the $\approx0.0231$ quoted in §G.3.

**What the computation gives, and why it falls short.** The partial sums converge slowly. The first zero alone contributes $1/(199.7905+0.25)\approx0.004999$, which is about $22\%$ of $\lambda_1$. To predict the shortfall, estimate the tail with the zero-counting density $dN(t)\approx\frac1{2\pi}\log\frac{t}{2\pi}\,dt$ (Theorem 21.1). For $\gamma>T$, and fixed small $n$, $4\sin^2(n\varphi)\approx n^2/\gamma^2$. Therefore
$$
\sum_{\gamma>T}4\sin^2(n\varphi)\;\approx\;n^2\int_T^\infty\frac{\log(t/2\pi)}{2\pi t^2}\,dt
=n^2\,\frac{\log(T/2\pi)+1}{2\pi T}.
$$

Evaluate this at $T=\gamma_{1000}=1419.4225$:

- $T/2\pi=225.908$ and $\log(T/2\pi)=5.42013$;
- $2\pi T=8918.49$;
- the tail is $6.42013/8918.49\approx 7.199\times10^{-4}$.

A small correction applies. The true count $N(T)=1000$ exceeds the smooth count $\approx 999.42$, which lowers the tail by about $0.58/T^2\approx3\times10^{-7}$. The $S(T)$ term affects only the next order. So the tail for $\lambda_n$ is about $7.197\times10^{-4}\,n^2$, accurate to roughly $\pm3\times10^{-7}n^2$.

For $\lambda_1$ the 1,000-zero sum should therefore be
$$
\lambda_1^{(1000)}\approx 0.0230957-0.0007197=0.02238 .
$$

This is about $3.1\%$ below the closed form. Adding the tail estimate back recovers $0.0230957$ to about $10^{-6}$. For comparison, with only 100 zeros ($\gamma_{100}\approx236.52$) the tail is $\approx0.0031$ and the partial sum is $\approx0.0200$. The error decays only like $(\log T)/T$.

**Table.** The column $\lambda_n$ gives published values (Keiper 1992; Maślanka 2004), quoted here and not recomputed. Two checks were run on them:

- From the identity $\lambda_n=\sum_{j=1}^n\binom nj(-1)^{j+1}\sigma_j$ with $\sigma_j=\sum_\rho\rho^{-j}$, we get $\lambda_2=2\sigma_1-\sigma_2$. With $\sigma_2\approx-0.0461543$ this gives $0.0923457$.
- The heuristic $\lambda_n\approx n^2\lambda_1$ holds, minus corrections coming mostly from the lowest zeros. For $n=5$, the first three zeros alone account for $0.0016$ of the $0.00185$ gap.

The middle column is $\lambda_n-7.197\times10^{-4}n^2$, which is what a direct sum over the first 1,000 zeros should produce to the digits shown.

| $n$ | expected $\lambda_n^{(1000)}$ | $\lambda_n$ (all zeros) | deficit |
|---:|---:|---:|---:|
| 1 | 0.0224 | 0.0231 | 3.1% |
| 2 | 0.0895 | 0.0923 | 3.1% |
| 3 | 0.2012 | 0.2076 | 3.1% |
| 4 | 0.3573 | 0.3688 | 3.1% |
| 5 | 0.5576 | 0.5755 | 3.1% |
| 6 | 0.8017 | 0.8276 | 3.1% |
| 7 | 1.0892 | 1.1245 | 3.1% |
| 8 | 1.4196 | 1.4657 | 3.1% |
| 9 | 1.7924 | 1.8507 | 3.2% |
| 10 | 2.2067 | 2.2787 | 3.2% |

**What a good response observes.**

1. **The truncated $\lambda_1$ falls short.** It is about $0.0224$ against $0.0231$, and the gap of about $7.2\times10^{-4}$ is explained by the zeros above $\gamma_{1000}$. The tail estimate closes the gap.
2. **The $\lambda_n$ grow roughly like $n^2\lambda_1$.** The ratio $\lambda_n/n^2$ drifts down from $0.0231$ to $0.0228$ at $n=10$. The truncation deficit also scales like $n^2$, so the relative error is roughly constant at about $3\%$.
3. **The computation is a consistency check, not a test of RH.** Every term from a zero on the line is $4\sin^2(n\varphi)\ge0$ (Exercise G.2). So each truncated sum over verified zeros is automatically positive and increases with the number of zeros. What the computation does check is that the zero list agrees with the closed form for $\lambda_1$. A negative $\lambda_n$ could only come from zeros off the line, and those would lie beyond any verified range.

::: rubric
This is an explore exercise, so the grader gives feedback rather than a strict verdict. Use the points below.

**Essential content (a response missing any of these is at best partly correct):**

- **Correct per-pair term.** The response uses $2(1-\operatorname{Re}(1-1/\rho)^n)$, or equivalently $4\sin^2(n\arctan\frac1{2\gamma})$ or $2(1-\cos n\theta)$. For $n=1$ this is $1/(\gamma^2+\frac14)$.
- **Conjugates included.** The response sums over the first 1,000 ordinates $\gamma>0$ with the conjugate zero counted. Summing only $\operatorname{Re}(1-(1-1/\rho)^n)$ over $\gamma>0$ without the factor 2 gives exactly half: about $0.0112$ for $\lambda_1$, $1.103$ for $\lambda_{10}$. This is the most common error and makes the numerical part incorrect.
- **Correct closed form.** The response evaluates $\lambda_1=1+\gamma_E/2-\frac12\log4\pi\approx0.023096$.
- **Ten numbers reported.**
  - $\lambda_1^{(1000)}\approx0.0224$, i.e. $0.02237$–$0.02238$.
  - The others should be near $0.0895,\ 0.2012,\ 0.3573,\ 0.5576,\ 0.8017,\ 1.0892,\ 1.4196,\ 1.7924,\ 2.2067$.
  - Accept agreement to about $0.1\%$.
  - A response that used a different number of zeros by mistake shows a different, but always roughly constant, relative deficit. Comment on this, but it is only a minor issue if explained.
- **Comparison with the closed form.** The partial sum is a few percent low, about $7\times10^{-4}$. This is attributed to the omitted zeros, whose contributions are all positive, not to an error.

**Marks of a strong response (credit in feedback, not required):**

- A quantitative tail estimate, about $\frac{\log(T/2\pi)+1}{2\pi T}\approx7.2\times10^{-4}$ times $n^2$, from the zero density of Theorem 21.1. Adding it back recovers $0.02310$.
- Noting the slow $(\log T)/T$ convergence and the large share of the first zero (about $22\%$). Showing a 100-zero comparison (about $0.0200$) is a plus.
- Observing $\lambda_n\approx n^2\lambda_1$ and the near-constant relative deficit.
- Noting that, since the computed zeros lie on the line, each term is $\ge0$ (Exercise G.2). The partial sums are therefore positive by construction and cannot detect a failure of RH.
- Alternative routes, for example computing the true $\lambda_n$ from Stieltjes constants or Taylor coefficients of $\log\xi$, or via $\lambda_n=\sum_j\binom nj(-1)^{j+1}\sigma_j$, and comparing. These are welcome but not required.

**Common mistakes and their cost:**

- **Missing factor 2 or not pairing conjugates.** Numbers are half the correct values. This is a major error.
- **Using $1-\cos(n\theta)$ with $\theta$ the argument of $\rho$ instead of $1-1/\rho$.** The values are wrong by orders of magnitude. This is a major error.
- **Claiming the 3% gap shows an error in the closed form or in the zeros, or leaving it unexplained.** This is a moderate gap.
- **Claiming the positive results support or test RH.** This is a conceptual slip; point out that positivity is automatic for on-line zeros.
- **Arithmetic slips in $\log4\pi$ or $\gamma_E$.** These are minor if the method is right.

**Overall judgment:**

- *Correct / strong:* correct formula with pairing, ten values matching the table to about $0.1\%$, correct closed form, and the deficit explained by the tail, ideally quantified.
- *Partly correct:* method right but no explanation of the discrepancy; or the factor-2 error with otherwise sound reasoning; or only some $n$ computed.
- *Incorrect:* wrong per-zero term, no numerical results, or a conclusion that the closed form is wrong.
:::
::::
