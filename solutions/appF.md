---
file: appF
---

:::: {.solution for="ex-F.1" status="draft"}
We want all pairs of primes $(p,q)$ with $p+q=100$ and $p\le q$. Here $g(N)$ counts unordered representations, as in §F.1. The condition $p\le q$ forces $p\le 50$. Since $50$ is not prime, in fact $p<50<q$.

**The primes up to 50.**

$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 .
$$

**Checking each candidate.** For each such $p$, compute $q=100-p$ and test whether $q$ is prime.

| $p$ | $100-p$ | prime? |
|---|---|---|
| 2 | 98 | no ($2\cdot 7^2$) |
| 3 | 97 | **yes** |
| 5 | 95 | no ($5\cdot 19$) |
| 7 | 93 | no ($3\cdot 31$) |
| 11 | 89 | **yes** |
| 13 | 87 | no ($3\cdot 29$) |
| 17 | 83 | **yes** |
| 19 | 81 | no ($3^4$) |
| 23 | 77 | no ($7\cdot 11$) |
| 29 | 71 | **yes** |
| 31 | 69 | no ($3\cdot 23$) |
| 37 | 63 | no ($3^2\cdot 7$) |
| 41 | 59 | **yes** |
| 43 | 57 | no ($3\cdot 19$) |
| 47 | 53 | **yes** |

The numbers $97, 89, 83, 71, 59, 53$ are prime. Each is less than $100$, so it suffices to check that none is divisible by $2,3,5,7$, and this is immediate.

**The representations.**

$$
100 = 3+97 = 11+89 = 17+83 = 29+71 = 41+59 = 47+53 .
$$

There are exactly six, so $g(100)=6$, in agreement with the table in §F.1. The Hardy–Littlewood prediction there is $6.9$. If order is counted, there are $12$ ordered representations.

**Remarks a good answer may include.**

1. *Why 3 kills so many candidates.* We have $100\equiv 1 \pmod 3$. If $p\equiv 1\pmod 3$, then $100-p\equiv 0\pmod 3$, so $100-p$ is composite because it exceeds 3. This removes $p=7,13,19,31,37,43$ at once. The survivors are $p=3$ and those with $p\equiv 2\pmod 3$. This is the mechanism behind the factor $(p-1)/(p-2)$ for $p\mid N$: here $3\nmid 100$, so no boost occurs at 3.
2. *The old convention.* Counting $1$ as a prime, as Goldbach did, would add nothing, since $99=3^2\cdot 11$ is not prime.
3. *The prime 2.* It cannot occur, since $98$ is even. For any even $N>4$, both summands must be odd.

::: rubric
- **Essential content (all required for "correct")**
    - The answer lists exactly the six representations $3+97,\ 11+89,\ 17+83,\ 29+71,\ 41+59,\ 47+53$, in any order or notation. The pairs may be written as $(p,q)$ or as $q+p$.
    - It concludes that $g(100)=6$.
    - It gives some evidence of completeness. Acceptable forms:
        - a check of every prime $p\le 50$, as a table or a list of rejected candidates with reasons;
        - a systematic argument, such as the mod-3 elimination plus checks of the remaining cases.
- **Alternative acceptable approaches**
    - Scanning primes $q\ge 50$ and checking $100-q$.
    - Sieving with residues mod 3 or mod 5 before checking the rest.
    - Listing ordered pairs (12 of them) and then halving, provided the answer states that $g$ counts $p\le q$.
    - Brief primality justifications such as "not divisible by 2, 3, 5, 7" are enough. Explicit factorizations of the rejected numbers are welcome but not required.
- **Common mistakes and their cost**
    - Missing one representation, or including a false one such as $7+93$ or $13+87$, results in "partly correct" if the method is sound. Two or more such errors, or a wrong final count, results in "incorrect".
    - Reporting 12 without reconciling with the definition $p\le q$ results in "partly correct".
    - Including $1+99$ or $50+50$ is an error. Neither is valid: $99$ and $50$ are not prime.
    - Just quoting "$g(100)=6$" from the table, or listing the six pairs with no indication that the others were checked, results in "partly correct". The exercise asks the reader to find all representations, so completeness must be addressed.
- **Optional, not required:** the remark linking the mod-3 elimination to the factor $(p-1)/(p-2)$, or the comparison with the prediction $6.9$. These earn no extra credit for correctness but are good signs of understanding.
- **Verdicts**
    - *Correct*: all six pairs, $g(100)=6$, and a visible completeness check.
    - *Partly correct*: one pair wrong or missing with otherwise systematic work; or the right list with no completeness justification; or a confusion between ordered and unordered counts.
    - *Incorrect*: a wrong count with an unsystematic method, or a fundamentally wrong idea of what $g$ counts.
:::
::::

:::: {.solution for="ex-F.2" status="draft"}
**Note for the author:** The first claim needs $m$ to be an **integer**, which the chapter assumes but does not state. For non-integer $m$ it is false. For example, with $m = \tfrac12$,
$$
\int_0^1 e(\alpha/2)\,d\alpha=\frac{e^{\pi i}-1}{\pi i}=\frac{2i}{\pi}\neq 0 .
$$
Suggested wording: "Show that for every integer $m$, …". The application only ever uses integer $m$, namely $m = p_1+p_2+p_3-N$.

Throughout, $e(x)=\exp(2\pi i x)=\cos(2\pi x)+i\sin(2\pi x)$. The integral of a complex-valued function $f=u+iv$ over $[0,1]$ means $\int_0^1 u + i\int_0^1 v$, so it is linear.

### Part 1: orthogonality

Let $m\in\mathbb Z$.

**Case $m=0$.** Here $e(0\cdot\alpha)=e(0)=1$ for every $\alpha$, so $\int_0^1 e(0)\,d\alpha=1$.

**Case $m\neq 0$.** Write
$$
\int_0^1 e(m\alpha)\,d\alpha=\int_0^1\cos(2\pi m\alpha)\,d\alpha+i\int_0^1\sin(2\pi m\alpha)\,d\alpha .
$$
Since $m\ne 0$, both antiderivatives exist:
$$
\int_0^1\cos(2\pi m\alpha)\,d\alpha=\left[\frac{\sin(2\pi m\alpha)}{2\pi m}\right]_0^1=\frac{\sin(2\pi m)-\sin 0}{2\pi m}=0,
$$
$$
\int_0^1\sin(2\pi m\alpha)\,d\alpha=\left[-\frac{\cos(2\pi m\alpha)}{2\pi m}\right]_0^1=\frac{-\cos(2\pi m)+\cos 0}{2\pi m}=\frac{-1+1}{2\pi m}=0.
$$
Both evaluations use that $m$ is an integer: $\sin(2\pi m)=0$ and $\cos(2\pi m)=1$. Hence the integral is $0$.

Equivalently, $\int_0^1 e(m\alpha)\,d\alpha=\dfrac{e(m)-1}{2\pi i m}=0$, because $e(m)=1$ for $m\in\mathbb Z$.

### Part 2: the formula for $r_3(N)$

Let $N\ge 1$ be an integer, and recall from §F.2
$$
S(\alpha)=\sum_{p\le N}(\log p)\,e(p\alpha).
$$
This is a **finite** sum.

**Step 1: expand the cube.** Multiplying out three copies of the finite sum by distributivity, and using $e(x)e(y)=e(x+y)$, gives
$$
S(\alpha)^3=\sum_{p_1\le N}\sum_{p_2\le N}\sum_{p_3\le N}\log p_1\log p_2\log p_3\;e\big((p_1+p_2+p_3)\alpha\big).
$$
The sum runs over all **ordered** triples of primes $(p_1,p_2,p_3)$, each at most $N$. Multiplying by $e(-N\alpha)$ gives
$$
S(\alpha)^3e(-N\alpha)=\sum_{p_1,p_2,p_3\le N}\log p_1\log p_2\log p_3\;e\big((p_1+p_2+p_3-N)\alpha\big).
$$

**Step 2: integrate term by term.** The sum is finite, so linearity of the integral lets us integrate each term separately:
$$
\int_0^1 S(\alpha)^3e(-N\alpha)\,d\alpha=\sum_{p_1,p_2,p_3\le N}\log p_1\log p_2\log p_3\int_0^1 e\big((p_1+p_2+p_3-N)\alpha\big)\,d\alpha .
$$

**Step 3: apply Part 1.** Here $m=p_1+p_2+p_3-N$ is an integer. By Part 1 the inner integral is $1$ when $p_1+p_2+p_3=N$ and $0$ otherwise. Hence
$$
\int_0^1 S(\alpha)^3e(-N\alpha)\,d\alpha=\sum_{\substack{p_1,p_2,p_3\le N\\ p_1+p_2+p_3=N}}\log p_1\log p_2\log p_3 .
$$

**Step 4: drop the condition $p_i\le N$.** Suppose $p_1+p_2+p_3=N$ with all $p_i$ prime. Then each $p_i\ge 2$, so each $p_i\le N-4<N$. Every triple counted in $r_3(N)$ therefore already satisfies $p_i\le N$, and the restriction removes nothing:
$$
\int_0^1 S(\alpha)^3e(-N\alpha)\,d\alpha=\sum_{p_1+p_2+p_3=N}\log p_1\log p_2\log p_3=r_3(N).
$$

**Remarks.**

- $r_3(N)$ counts **ordered** triples. For example, $3+3+5$, $3+5+3$ and $5+3+3$ are counted separately, each weighted by $(\log 3)^2\log 5$.
- If $N$ has no representation, both sides are $0$.
- The same argument shows that $\int_0^1 S(\alpha)^k e(-N\alpha)\,d\alpha$ is the weighted count of ordered $k$-tuples of primes summing to $N$. The case $k=2$ is the integral discussed in §F.4.

::: rubric
**Essential elements of a correct answer**

1. **Orthogonality, case $m=0$.** The answer notes that the integrand is identically $1$, so the integral is $1$.
2. **Orthogonality, case $m\ne0$.** The answer gives a correct evaluation that uses that $m$ is a nonzero integer. Either route is fine:
   - via real and imaginary parts, $\int_0^1\cos(2\pi m\alpha)\,d\alpha=0$ and $\int_0^1\sin(2\pi m\alpha)\,d\alpha=0$;
   - via the antiderivative $e(m\alpha)/(2\pi i m)$ together with $e(m)=1$.

   The answer must divide by $m$ only when $m\neq 0$. It must use integrality, through $\sin 2\pi m=0$, $\cos 2\pi m=1$, or $e(m)=1$.
3. **Expanding $S(\alpha)^3$.** The answer writes the cube as a triple sum over ordered triples $(p_1,p_2,p_3)$, using $e(x)e(y)=e(x+y)$, and multiplies by $e(-N\alpha)$ to get the exponent $(p_1+p_2+p_3-N)\alpha$.
4. **Interchanging sum and integral.** The answer integrates term by term. It should say, or clearly use, that this is legitimate because the sum is finite (linearity).
5. **Applying orthogonality.** With $m=p_1+p_2+p_3-N$, only the triples with $p_1+p_2+p_3=N$ survive, each with weight $\log p_1\log p_2\log p_3$.
6. **Matching the definition of $r_3(N)$.** The answer observes that the condition $p_i\le N$ coming from $S$ is automatic for any triple of primes summing to $N$. Either an explicit sentence or a clear one-line remark is enough.

**Acceptable alternatives**

- Proving orthogonality via the complex antiderivative instead of real and imaginary parts, or by appeal to the periodicity of $\cos$ and $\sin$ over whole periods.
- Doing the general $k$-fold case and specializing to $k=3$.
- Expanding $S(\alpha)^3e(-N\alpha)$ in one step instead of in two.

**Common mistakes and their cost**

- Not mentioning that $m$ must be an integer, or applying the formula $\frac{e(m)-1}{2\pi i m}$ without saying why $e(m)=1$: minor deduction.
  - Asserting that the result holds for all real $m$: moderate deduction, since it is false.
  - Pointing out the missing hypothesis is a plus.
- Writing $\int_0^1 e(m\alpha)\,d\alpha=\frac{e(m)-1}{2\pi i m}$ for all $m$, including $m=0$: moderate deduction (division by zero).
- Expanding $S(\alpha)^3$ incorrectly is a serious error. Examples:
  - writing $\sum_p (\log p)^3 e(3p\alpha)$, i.e. cubing termwise;
  - treating the triples as unordered.
- Omitting the justification for swapping sum and integral: minor deduction only. The sum is finite, so the swap is trivially valid, but it should be acknowledged.
- Omitting the observation that $p_i\le N$ is automatic: minor deduction.
- Claiming that $r_3(N)$ counts unordered representations: minor-to-moderate deduction, depending on whether it affects the derivation.

**Verdicts**

- **Correct:** items 1–5 all present and right. Item 6 present, or at most one minor omission from the list above.
- **Partly correct:**
  - orthogonality proved correctly but the derivation of the $r_3$ formula incomplete or hand-waved (e.g. "by orthogonality the integral picks out the terms with sum $N$" with no expansion of the cube); or
  - the derivation is right but the orthogonality proof has a real gap, such as no use of integrality or a division by zero at $m=0$.
- **Incorrect:**
  - the orthogonality claim is not proved (only asserted); or
  - the cube is expanded wrongly so that the conclusion does not follow; or
  - the answer merely restates the formula from §F.2 without derivation.
:::
::::

:::: {.solution for="ex-F.3" status="draft"}
**What a good response produces**

**1. The computation.** Sieve the primes up to $10^5$; there are $\pi(10^5)=9592$ of them. For each even $N$ with $4\le N\le 10^5$, count
$$
g(N)=\#\{(p,q): p\le q,\ p+q=N,\ p,q \text{ prime}\}.
$$
A direct double loop over prime pairs $p\le q$ with $p+q\le 10^5$ visits about $9592^2/2\approx 4.6\times10^7$ pairs. That is quick in a compiled language or with NumPy, and acceptable in plain Python. A minimal version:

```python
import numpy as np
M = 10**5
s = np.ones(M+1, bool); s[:2] = False
for i in range(2, int(M**0.5)+1):
    if s[i]: s[i*i::i] = False
P = np.nonzero(s)[0]
g = np.zeros(M+1, int)
for i, p in enumerate(P):
    q = P[i:]; q = q[p+q <= M]
    np.add.at(g, p+q, 1)
N = np.arange(4, M+1, 2)
# scatter N vs g[N], colour by N % 3 == 0
```

Two sanity checks on the output:

- The table of §F.1 gives $g(100)=6$, $g(1000)=28$, $g(10^4)=127$ and $g(10^5)=810$.
- Hand counts near 100 agree: $g(96)=7$, $g(98)=3$, $g(100)=6$, $g(102)=8$. Note also $g(4)=1$ (from $2+2$). For $N\ge 6$ the prime $2$ never occurs, since $N-2$ is even and greater than $2$.

The plot has $49{,}999$ points. Of these, $16{,}666$ have $3\mid N$ (the multiples of 6 up to $99{,}996$) and $33{,}333$ do not.

**2. What the plot shows.**

- The points form a "comet": a cloud that widens as $N$ grows, rising roughly like $N/(\log N)^2$.
- With the colouring there are two clearly separated clouds. The multiples of 3 sit in an upper band, about **twice** as high as the band of $N$ with $3\nmid N$.
- Small $N$ are noisy, for example $g(96)=7$ against $g(98)=3$.
- Near $N=10^5$ the separation is clean. Take the table value $g(10^5)=810$, with prediction $810.2$, which includes the factor $4/3$ from $5\mid 10^5$. Dividing out that factor gives a baseline $B\approx 607.6$ for the Hardy–Littlewood main term $2C_2\sum 1/(\log t\log(N-t))$ near $10^5$. The predicted band levels there are then roughly:

| odd primes $\le 7$ dividing $N$ | factor | predicted $g$ near $10^5$ |
| --- | --- | --- |
| none | $1$ | $\approx 610$ |
| $7$ | $6/5$ | $\approx 730$ |
| $5$ | $4/3$ | $\approx 810$ |
| $3$ | $2$ | $\approx 1220$ |
| $3,7$ | $12/5$ | $\approx 1460$ |
| $3,5$ | $8/3$ | $\approx 1620$ |
| $3,5,7$ | $16/5$ | $\approx 1940$ |

These numbers come from the Hardy–Littlewood formula, not from the counts themselves. A good response should find its computed bands at about these heights, within a few percent.

- Each coloured cloud splits into finer sub-bands, from $5$ (factor $4/3$), $7$ (factor $6/5$), $11$ (factor $10/9$), and so on.
- The lowest points are $N$ with no small odd prime factors, such as $N=2^k$ or $N=2\ell$ with $\ell$ a large prime.
- The highest points are $N$ divisible by many small primes. For example, $90090=2\cdot3^2\cdot5\cdot7\cdot11\cdot13$ has factor $2\cdot\frac43\cdot\frac65\cdot\frac{10}{9}\cdot\frac{12}{11}\approx 3.88$. Its predicted value is about $2160$: the baseline at $N=90090$, scaled by $N/(\log N)^2$, is about $560$.
- The average of $g(N)$ over $3\mid N$ in a window near $10^5$, divided by the average over $3\nmid N$, should come out close to $2$. This holds because divisibility by other primes is essentially independent of divisibility by 3.

**3. Explanation of the bands.** Fix an odd prime $\ell$ and ask how likely it is that $t$ and $N-t$ are *both* prime to $\ell$.

- If $\ell\mid N$, then $N-t\equiv -t \pmod\ell$. The only condition is $t\not\equiv0$, which has probability $(\ell-1)/\ell$.
- If $\ell\nmid N$, we need $t\not\equiv 0$ and $t\not\equiv N$. These are two distinct forbidden classes, so the probability is $(\ell-2)/\ell$.

The naive heuristic of §1.6 treats $t$ and $N-t$ as independent "random primes" with densities $1/\log t$ and $1/\log(N-t)$. It implicitly assigns probability $((\ell-1)/\ell)^2$ to this event. The local correction factor is therefore
$$
\frac{\ell}{\ell-1}\ \ (\ell\mid N),\qquad \frac{\ell(\ell-2)}{(\ell-1)^2}\ \ (\ell\nmid N),
$$
and their ratio is
$$
\frac{\ell/(\ell-1)}{\ell(\ell-2)/(\ell-1)^2}=\frac{\ell-1}{\ell-2}.
$$
For $\ell=2$ and even $N$, the requirement "$t$ odd" already forces $N-t$ odd. That gives $1/2$ against the naive $1/4$, a factor $2$.

Multiplying over all primes, the product of $\ell(\ell-2)/(\ell-1)^2$ over all odd $\ell$ is $C_2\approx0.6602$. The primes dividing $N$ then contribute the extra factor $(\ell-1)/(\ell-2)$. This is exactly the factor $2C_2\prod_{\ell\mid N,\,\ell>2}(\ell-1)/(\ell-2)$ in the formula of §F.1.

For $\ell=3$ the factor is $(3-1)/(3-2)=2$. Concretely, take $3\nmid N$ and a prime $p>3$. Then $p\equiv N\pmod 3$ forces $3\mid N-p$, and this kills half of the candidate primes $p$. When $3\mid N$, no candidate is lost this way. Hence the factor-2 gap between the two coloured clouds.

The factor $(\ell-1)/(\ell-2)$ shrinks toward $1$ as $\ell$ grows: $4/3$, $6/5$, $10/9$, and so on. So the primes $5$ and $7$ produce visible sub-bands, while larger primes only thicken the bands.

The bands are bands, not curves, for two reasons:

- the actual counts fluctuate around the prediction;
- each colour mixes many values of the product over $\ell\ge5$.

On a log-scale $g$-axis the bands become roughly parallel strips, because the factors are constant multiples of a common smooth trend.

::: rubric
**What a good response should contain**

- **A correct computation of $g(N)$ for all even $N\le10^5$.** The definition must use unordered pairs $p\le q$, with $2+2$ counted for $N=4$.
  - The response should check against the book: $g(100)=6$ and $g(10^5)=810$, or $g(1000)=28$ and $g(10^4)=127$.
  - Counting ordered pairs roughly doubles every value. This is a minor flaw if the response notices it; it is a substantive error if it compares the doubled values with the table as though they matched.
- **A plot of $g(N)$ against $N$** with the two colour classes $3\mid N$ and $3\nmid N$, and a description of the comet shape.
  - Good feedback checks that the response observes the upper band (multiples of 3) sitting about **twice** as high as the lower band.
  - A numerical confirmation is a plus, for example a ratio of window averages close to 2, or band heights near $10^5$ of about $600$–$810$ for $3\nmid N$ and about $1200$–$1600$ for $3\mid N$.
  - Calling the bands "about 1.5 times apart" or reporting no clear separation points to a bug in the colouring or the count.
- **The explanation.** It must link the factor 2 to $(3-1)/(3-2)$ and justify it, not just quote the formula.
  - Essential idea: when $3\nmid N$, half of the candidate primes $p$ give $3\mid N-p$; when $3\mid N$, none do.
  - The best answers derive the general local factors. These are $\ell/(\ell-1)$ when $\ell\mid N$ and $\ell(\ell-2)/(\ell-1)^2$ when $\ell\nmid N$, with ratio $(\ell-1)/(\ell-2)$.
  - An equivalent argument counting residue classes ("one forbidden class vs. two forbidden classes mod $\ell$") is fully acceptable.
- **Secondary structure.** Credit noticing:
  - sub-bands from $5$ (factor $4/3$) and $7$ (factor $6/5$);
  - that larger primes only blur the bands;
  - which $N$ sit lowest ($2^k$, $2\ell$) and highest (many small prime factors, e.g. $90090$).
- **Caveats.** Credit stating that this is a heuristic (Hardy–Littlewood), not a theorem, and that it explains rather than proves the band structure.

**Common mistakes to flag**

- Treating the bands as evidence for or against the Goldbach conjecture itself. They concern the *size* of $g(N)$, not its positivity.
- Explaining the bands by "multiples of 3 are more common" or by the count of even numbers, instead of by the prime-avoidance argument mod 3.
- Mixing up the direction, i.e. claiming that $3\nmid N$ gives more representations.
- Using $(p-1)/(p-2)$ with $p=2$, where it is undefined. The factor $2$ for $\ell=2$ in $2C_2$ has a separate origin.

**Overall assessment (explore exercise, no single verdict)**

- **Strong:** correct counts with checks, a clear coloured plot, an observed ratio near 2, and a mod-3 argument (ideally general $\ell$) matching the §F.1 formula.
- **Adequate:** correct plot and observation, but the explanation only quotes the formula's factor $2$ without the mod-3 reasoning.
- **Weak:** wrong counts (unchecked against the table), no colouring, or an explanation unrelated to residues mod 3.
:::
::::

:::: {.solution for="ex-F.4" status="draft"}
**Summary answer.** Computation was indispensable, and it entered Helfgott's proof in three distinct ways.

1. It settled all the odd numbers below the analytic threshold.
2. It verified the Generalized Riemann Hypothesis numerically, in a finite range, to supply the zero-information the major-arc estimates need.
3. It evaluated and optimized the explicit constants rigorously, using interval arithmetic.

The analytic circle-method argument (§F.2–F.3) proves the theorem only for odd $N \ge C$ with $C \approx 10^{27}$. Without computation, the proof covers neither the range below $C$ nor, in the form Helfgott gave it, the major arcs.

A good answer should explain these points roughly as follows.

**Background: why computation was needed at all.** Vinogradov's theorem (§F.3) gives $r_3(N) = \tfrac12\mathfrak S(N)N^2(1+o(1))$. To get *every* odd $N>5$, one needs two things:

- an explicit $C$ beyond which the error term is provably smaller than the main term;
- a check of all odd $N < C$.

Before Helfgott, the best explicit $C$ was about $10^{1346}$ (Liu–Wang, 2002). That is hopelessly beyond any computer. Helfgott's work, which appeared as preprints in 2012–2013 and was collected in the 2015 arXiv monograph *The ternary Goldbach problem*, made every estimate explicit and much sharper. This brought $C$ down to $10^{27}$.

Note that even $10^{27}$ is far too large to check odd numbers one at a time. There are about $5\times10^{26}$ of them below $10^{27}$. So the computational side needed an idea as well.

**Role 1: the range below the threshold (Helfgott–Platt).** The finite range was handled by combining two ingredients.

- The verification of the *binary* conjecture for all even $m$ with $4\le m\le B=4\times10^{18}$ (Oliveira e Silva, Herzog and Pardi, §F.1).
- A "ladder" of primes, computed by Helfgott and Platt.

The ladder rests on the following simple lemma, which a reader can prove.

> **Lemma.** Suppose every even $m$ with $4\le m\le B$ is a sum of two primes. Let $3=p_0<p_1<\dots<p_k$ be primes with $p_{i+1}-p_i\le B-4$ for all $i$. Then every odd $n$ with $7\le n\le p_k+B$ is a sum of three primes.
>
> *Proof.* Let $p_i$ be the largest ladder prime with $p_i\le n-4$. This exists since $p_0=3\le n-4$. Then $n-p_i$ is even, being odd minus odd, and $n-p_i\ge4$.
>
> - If $i<k$, then $p_{i+1}>n-4$, so $n-p_i< p_{i+1}-p_i+4\le B$.
> - If $i=k$, then $n-p_k\le B$ by hypothesis.
>
> So $n-p_i=q_1+q_2$ with $q_1, q_2$ prime, and $n=p_i+q_1+q_2$. $\square$

Helfgott and Platt built such a ladder reaching $8.875\times10^{30}$. This is well past $10^{27}$ and leaves a comfortable margin. Since the gaps are at most about $4\times10^{18}$, the ladder must contain at least
$$
\frac{8.875\times10^{30}}{4\times10^{18}}\approx 2.2\times10^{12}
$$
primes, so of order $10^{12}$. That is a large but feasible computation, compared with $\sim10^{30}$ cases by brute force.

Each ladder number had to be *proved* prime, not merely shown to be a probable prime. They therefore used primes whose primality could be certified rigorously and cheaply. The whole range below $C$ thus reduces to two computations:

- the binary check up to $4\times10^{18}$, done by others and independently verifiable;
- the certified ladder.

**Role 2: numerical verification of GRH for the major arcs.** On the major arcs (§F.2), $S(\alpha)$ for $\alpha$ near $a/q$ is controlled by the primes in residue classes mod $q$. Explicit error terms there come from the explicit formula for Dirichlet $L$-functions. The ineffective or weak zero-free regions of Appendix C are far too poor for explicit work at $10^{27}$.

Instead, Helfgott used a rigorous computer verification by David Platt. Platt checked that all nontrivial zeros of $L(s,\chi)$, for all primitive characters $\chi$ of conductor $q$ up to a few hundred thousand (about $3\times10^{5}$, with a larger range for even $q$), lie on the critical line up to height of order $10^{8}/q$. Within that finite box, GRH is a *proved* fact, not an assumption.

This lets the major arcs (moduli $q$ up to $\approx 3\times 10^5$) be estimated with very small, explicit error terms. **The proof does not assume GRH.** It uses a finite, computer-verified portion of it. (Earlier, Deshouillers–Effinger–te Riele–Zinoviev, 1997, had proved ternary Goldbach *conditionally* on GRH. Helfgott's achievement was to make it unconditional.)

**Role 3: rigorous numerics throughout the analytic argument.** An explicit proof needs many actual numbers, all of which must be rigorous bounds rather than floating-point approximations. These include:

- integrals involving the smoothing weights;
- bounds for sums over small parameters;
- the constants in the minor-arc estimates;
- lower bounds for $\mathfrak S(N)$;
- the final comparison showing that the minor-arc error is below the main term for $N\ge10^{27}$.

Helfgott and Platt used **interval arithmetic**: every computed quantity is an interval guaranteed to contain the true value, so rounding errors cannot invalidate the proof. Computation was also used to *choose* good smoothing functions and parameters. Helfgott stresses that qualitative improvements, together with careful choice of weights, were what made the constants small enough.

**The interplay.** The analytic and computational sides are balanced against each other.

- The more GRH-verification is available, the better the major-arc bounds and the smaller $C$ can be.
- The further the ladder reaches, the larger a $C$ one can tolerate.
- Helfgott's analytic sharpening (better minor-arc bounds via Vaughan-type identities, large sieve and careful Cauchy–Schwarz; a better treatment of the major arcs) brought $C$ into the range where existing and new computations could meet it.

Neither side alone could finish. In particular, the proof is *not* "a computer proof": its main content is analytic. But neither is computation a mere afterthought, since it is used both below $C$ and inside the analytic argument (Roles 2 and 3).

**A good response** will:

- identify Roles 1 and 2 explicitly;
- explain why direct checking up to $10^{27}$ is impossible and how the binary data plus a prime ladder circumvent this;
- note that GRH is verified in a finite range, not assumed;
- mention that the numerics are rigorous (interval arithmetic, certified primes);
- give approximately correct numbers: threshold $\approx10^{27}$, binary check to $4\times10^{18}$, ladder to $\approx 8.9\times10^{30}$, earlier threshold $\approx10^{1346}$.

::: rubric
This is an explore exercise, so feedback should assess coverage, accuracy and understanding rather than a single verdict. It may still be summarized as "thorough", "adequate" or "insufficient", using the criteria below.

**Key points a good answer should contain**

- **Threshold.** The analytic (circle-method) part proves the result only for odd $N\ge C$, with $C\approx10^{27}$ (an answer citing $10^{29}$ or $10^{30}$ as an intermediate figure is acceptable). The earlier explicit bound ($\approx10^{1346}$) was out of computational reach. *Essential.*
- **Finite range.** Computation closed the range below $C$. *Essential.*
- **How the finite range was closed.** It was not done by checking each odd number, which is infeasible: about $10^{26}$ or more cases. It used the binary Goldbach verification up to $4\times10^{18}$ plus a "ladder" of primes with gaps below $4\times10^{18}$, reaching about $8.875\times10^{30}$ (Helfgott–Platt). *Strongly expected.* Explaining or proving the ladder lemma (subtract a suitable ladder prime to leave an even number in $[4,4\times10^{18}]$) is a mark of a thorough answer.
- **Major arcs.** Computation entered the analytic argument itself: Platt's rigorous verification of GRH for Dirichlet $L$-functions of modulus/conductor up to roughly $3\times10^5$, up to height of order $10^8/q$. This supplied explicit control of primes in progressions on the major arcs. *Strongly expected.* Exact ranges need not be quoted; "small moduli, zeros up to a finite height" suffices.
- **Rigour.** The computations are rigorous: interval arithmetic for numerical constants and integrals, and certified (not probable) primes in the ladder. *Expected in a thorough answer.*
- **Balance.** The analytic and computational sides are balanced: better analysis lowers $C$, more computation raises the reachable range. *Good to have.*

**Acceptable variations**

- Emphasizing the history (Vinogradov → Liu–Wang → Helfgott; the conditional GRH proof of Deshouillers et al., 1997) is fine, as long as the computational roles are explained.
- Mentioning numerical optimization of smoothing weights or parameters as a further role is a plus, not required.
- Small numerical discrepancies in the GRH-verification ranges are acceptable if the order of magnitude and the idea are right.

**Common mistakes and their weight**

- **Serious:**
  - Claiming the computer checked every odd number up to $10^{27}$ individually.
  - Claiming the proof *assumes* GRH. It uses a finitely verified portion, so the result is unconditional.
  - Claiming the binary conjecture has been proved, or that the $4\times10^{18}$ check proves it.
- **Moderate:**
  - Mentioning only the below-threshold check and missing the GRH verification for the major arcs.
  - Describing the proof as "essentially a computer proof", ignoring the analytic content.
- **Minor:**
  - Wrong but same-order-of-magnitude numbers.
  - Not mentioning interval arithmetic or certified primality.
  - Attributing the binary verification to Helfgott rather than Oliveira e Silva et al.

**Overall levels**

- **Thorough:**
  - Covers the threshold, the ladder method with the binary data, and the GRH verification.
  - Notes the rigour of the numerics.
  - Contains no serious errors.
- **Adequate:** Identifies that computation handled $N<C$ and gives a roughly correct mechanism or numbers, but omits the major-arc role or gives only a vague account; no serious errors.
- **Insufficient:** Generic statements ("computers checked small cases") with no mechanism or numbers, or any of the serious errors above presented as fact.
:::
::::
