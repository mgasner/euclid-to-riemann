---
file: appB
---

:::: {.solution for="ex-B.1" status="draft"}
We use the values of $B_{10}$ and $B_{12}$ listed in §B.1, $B_{10} = \tfrac{5}{66}$ and $B_{12} = -\tfrac{691}{2730}$, and check both statements of Theorem B.1: the sum is an integer, and the denominator of $B_{2k}$ is the product of the relevant primes.

**$B_{10}$ ($2k = 10$).** The positive divisors of $10$ are $1, 2, 5, 10$. A prime $p$ satisfies $(p-1)\mid 10$ exactly when $p-1$ is one of these divisors. So $p$ must lie in $\{2, 3, 6, 11\}$. Of these, $6$ is not prime, so the primes are
$$
p = 2,\ 3,\ 11 .
$$
Their reciprocals sum to
$$
\frac12 + \frac13 + \frac1{11} = \frac{33 + 22 + 6}{66} = \frac{61}{66}.
$$
Therefore
$$
B_{10} + \frac12 + \frac13 + \frac1{11} = \frac{5}{66} + \frac{61}{66} = \frac{66}{66} = 1,
$$
which is an integer.

For the denominator: $2\cdot 3\cdot 11 = 66$. The fraction $5/66$ is in lowest terms, since $5 \nmid 66$. So the denominator of $B_{10}$ is $66 = 2\cdot3\cdot11$, as the theorem predicts.

**$B_{12}$ ($2k = 12$).** The positive divisors of $12$ are $1, 2, 3, 4, 6, 12$. So $p \in \{2, 3, 4, 5, 7, 13\}$. Discarding the non-prime $4$ leaves
$$
p = 2,\ 3,\ 5,\ 7,\ 13 .
$$
Their product is $2\cdot3\cdot5\cdot7\cdot13 = 2730$. Over this common denominator,
$$
\frac12 + \frac13 + \frac15 + \frac17 + \frac1{13}
= \frac{1365 + 910 + 546 + 390 + 210}{2730} = \frac{3421}{2730}.
$$
Therefore
$$
B_{12} + \frac12 + \frac13 + \frac15 + \frac17 + \frac1{13} = \frac{-691 + 3421}{2730} = \frac{2730}{2730} = 1,
$$
again an integer.

For the denominator: $691$ is divisible by none of $2, 3, 5, 7, 13$.

- It is odd.
- Its digit sum is $16$, so $3 \nmid 691$.
- It does not end in $0$ or $5$.
- $691 = 7\cdot 98 + 5$.
- $691 = 13\cdot 53 + 2$.

So $-691/2730$ is in lowest terms, and the denominator of $B_{12}$ is $2730 = 2\cdot3\cdot5\cdot7\cdot13$, as the theorem predicts. This matches the example given after Theorem B.1.

**Remark.** The lowest-terms checks can be replaced by a general argument. Suppose $B_{2k} + \sum 1/p = N$ is an integer. Then $B_{2k} = N - \sum 1/p$. The right side, written over the denominator $\prod p$, has a numerator that is not divisible by any of the primes $p$. So that fraction is already reduced, and the denominator of $B_{2k}$ is exactly $\prod p$.

In both cases the integer is $1$.

::: rubric
- **Essential content for $B_{10}$** (about half the credit):
  - The correct set of primes is $\{2,3,11\}$, obtained from the divisors $1,2,5,10$ of $10$, with $6$ discarded as non-prime.
  - The sum is computed correctly: $5/66 + 61/66 = 1$, an integer.
  - The denominator $66 = 2\cdot3\cdot11$ is identified.
- **Essential content for $B_{12}$** (about half the credit):
  - The correct set of primes is $\{2,3,5,7,13\}$, with $4$ discarded.
  - The sum is computed correctly: $-691/2730 + 3421/2730 = 1$, an integer.
  - The denominator $2730 = 2\cdot3\cdot5\cdot7\cdot13$ is identified.
- **Denominator claim.** The "in particular" statement should be addressed for each number. Acceptable ways:
  - check directly that $5/66$ and $691/2730$ are in lowest terms, for instance by showing $691$ has none of the prime factors $2,3,5,7,13$;
  - use the general argument that $N - \sum 1/p$ is automatically reduced over $\prod p$;
  - simply note that the stated denominators equal the products. This is acceptable for a routine exercise, though rigorous solutions check lowest terms. Deduct at most a small amount if it is omitted.
- **Acceptable alternatives:**
  - Taking $B_{10}, B_{12}$ from §B.1 is fine.
  - Recomputing them, for example from the recurrence $\sum_{j=0}^{n}\binom{n+1}{j}B_j = 0$ or from the series $t/(e^t-1)$, is also fine if the values come out correct.
  - Working over the denominators $66$ and $2730$, or adding fractions step by step, are both fine.
- **Common mistakes:**
  - Including non-primes ($6$ for $2k=10$; $4$ for $2k=12$) or $p=1$. Major error if it changes the conclusion.
  - Forgetting $p=2$ (from $p-1=1$), $p=11$, or $p=13$ (from $p-1 = 2k$). Major error: the sum then is not an integer, and the answer should notice that.
  - Misreading the condition as $p \mid 2k$ instead of $(p-1)\mid 2k$. Incorrect.
  - Sign error with $B_{12} < 0$, for example getting $(691+3421)/2730$, which is not an integer. Major error unless caught.
  - Arithmetic slips in $1365+910+546+390+210 = 3421$. Minor if the method is right and the slip is clearly local, but the conclusion must be an integer.
- **Grading:**
  - *Correct*: both cases are done with the right primes and correct arithmetic showing an integer (namely $1$), and the denominators are identified as the products.
  - *Partly correct*: one case is fully correct and the other has a single error in the prime set or the arithmetic. Or both integer checks are correct but there is no mention of the denominator claim.
  - *Incorrect*: a misread condition, wrong prime sets in both cases, or a claimed "integer" that is not one.
:::
::::

:::: {.solution for="ex-B.2" status="draft"}
**Criterion used.** By Theorem B.4 (@thm-B.4), an odd prime $p$ is regular if and only if $p$ divides none of the numerators of $B_2, B_4, \ldots, B_{p-3}$. So for each $p$ we list the numerators of $B_{2k}$ for $2 \le 2k \le p-3$ and check that none is a multiple of $p$.

Two observations make this quick.

- Signs do not matter.
- Every $B_{2k}$ with $k \ge 1$ is nonzero, since $\zeta(2k) > 0$ and $\zeta(2k)$ is a nonzero multiple of $B_{2k}$ (§12.3). A nonzero integer of absolute value less than $p$ cannot be divisible by $p$. So only numerators of absolute value at least $p$ need any work.

**The data.** From §B.1, the numerators of $B_2, B_4, \dots, B_{14}$ are
$$
1,\ -1,\ 1,\ -1,\ 5,\ -691,\ 7 .
$$
For $p = 19$ we also need $B_{16}$, which the chapter does not list. We compute it below.

**Computing $B_{16}$.** Multiply $\dfrac{t}{e^t-1}\cdot\dfrac{e^t-1}{t} = 1$, where $\dfrac{e^t-1}{t} = \sum_{m\ge 0} \dfrac{t^m}{(m+1)!}$. Comparing coefficients of $t^n$ for $n \ge 1$ and multiplying by $(n+1)!$ gives the recurrence
$$
\sum_{j=0}^{n} \binom{n+1}{j} B_j = 0 \qquad (n \ge 1).
$$
Here $B_0 = 1$, $B_1 = -\tfrac12$, and $B_j = 0$ for odd $j \ge 3$. Take $n = 16$. The relevant binomial coefficients are
$$
\tbinom{17}{0}=1,\ \tbinom{17}{1}=17,\ \tbinom{17}{2}=136,\ \tbinom{17}{4}=2380,\ \tbinom{17}{6}=12376,\ \tbinom{17}{8}=24310,
$$
$$
\tbinom{17}{10}=19448,\ \tbinom{17}{12}=6188,\ \tbinom{17}{14}=680,\ \tbinom{17}{16}=17 .
$$
The terms are:
$$
1,\quad -\tfrac{17}{2},\quad \tfrac{68}{3},\quad -\tfrac{238}{3},\quad \tfrac{884}{3},\quad -\tfrac{2431}{3},\quad \tfrac{4420}{3},\quad -\tfrac{34\cdot 691}{15} = -\tfrac{23494}{15},\quad \tfrac{2380}{3},\quad 17B_{16}.
$$
For the $B_{12}$ term we used $6188/2730 = 34/15$, since $6188 = 2^2\cdot 7\cdot 13\cdot 17$ and $2730 = 2\cdot3\cdot5\cdot7\cdot13$.

Now sum the known terms:

- The thirds give $\tfrac{68-238+884-2431+4420+2380}{3} = \tfrac{5083}{3}$.
- The first two terms give $1 - \tfrac{17}{2} = -\tfrac{15}{2}$.
- Over the denominator 30, the total is $\tfrac{-225 + 50830 - 46988}{30} = \tfrac{3617}{30}$.

Hence $17B_{16} = -\tfrac{3617}{30}$, so
$$
B_{16} = -\frac{3617}{510}.
$$

*Check by Theorem B.1.* The primes with $(p-1)\mid 16$ are $2, 3, 5, 17$, with product $510$. Also
$$
-\tfrac{3617}{510} + \tfrac12+\tfrac13+\tfrac15+\tfrac1{17} = \tfrac{-3617+255+170+102+30}{510} = \tfrac{-3060}{510} = -6,
$$
which is an integer, as Theorem B.1 requires. (This checks the denominator and the numerator modulo 510. It does not check the numerator completely, but it confirms the arithmetic.)

**The checks.**

| $p$ | Bernoulli numbers to check | numerators | divisible by $p$? |
|---|---|---|---|
| 5 | $B_2$ | $1$ | no |
| 7 | $B_2, B_4$ | $1, -1$ | no |
| 11 | $B_2,\dots,B_8$ | $1,-1,1,-1$ | no |
| 13 | $B_2,\dots,B_{10}$ | $1,-1,1,-1,5$ | no ($\lvert 5\rvert<13$) |
| 17 | $B_2,\dots,B_{14}$ | $1,-1,1,-1,5,-691,7$ | no: $691 = 40\cdot17+11$ |
| 19 | $B_2,\dots,B_{16}$ | $1,-1,1,-1,5,-691,7,-3617$ | no: $691 = 36\cdot 19+7$, $3617 = 190\cdot19+7$ |

In every case $p$ divides none of the relevant numerators. By Theorem B.4, the primes 5, 7, 11, 13, 17 and 19 are all regular.

(691 and 3617 are in fact both prime, which gives another way to see the divisibility claims, but this is not needed.)

**Remarks.**

1. The equivalent form of Theorem B.4 uses $\zeta(1-2k) = -B_{2k}/(2k)$. For $2k \le p-3$ we have $p \nmid 2k$. So $p$ divides the numerator of $\zeta(1-2k)$ exactly when it divides the numerator of $B_{2k}$, and the two forms give the same check.
2. The range stops at $p-3$ for a reason. $B_{p-1}$ always has $p$ in its denominator by Theorem B.1, so it cannot be used.
3. The "idea" in the exercise is to see that all numerators through $B_{10}$ are tiny. After that, only 691 (for $p = 17, 19$) and the numerator 3617 of $B_{16}$ (for $p = 19$) need an actual divisibility check.

::: rubric
- **Essential elements of a correct answer**

  1. **Correct range for each $p$.** The answer checks $B_2,\dots,B_{p-3}$:
     - only $B_2$ for $p=5$;
     - up to $B_4$ for $p=7$;
     - up to $B_8$ for $p=11$;
     - up to $B_{10}$ for $p=13$;
     - up to $B_{14}$ for $p=17$;
     - up to $B_{16}$ for $p=19$.
  2. **Correct numerators of $B_2,\dots,B_{14}$.** These are $1,-1,1,-1,5,-691,7$, taken from §B.1.
  3. **$B_{16}$ for $p=19$.** The answer recognizes that $p=19$ needs $B_{16}$, which is not in the chapter's list. It obtains $B_{16} = -3617/510$, or at least the numerator $3617$, with some justification. Acceptable justifications are:
     - the recurrence $\sum_{j}\binom{n+1}{j}B_j=0$;
     - direct power-series expansion;
     - a citation of a standard table or of $\zeta(-15)=3617/8160$.

     A bare unsupported value is acceptable if it is correct, but it is weaker.
  4. **The actual divisibility checks.**
     - $17 \nmid 691$ (remainder 11).
     - $19 \nmid 691$ (remainder 7).
     - $19 \nmid 3617$ (remainder 7).
     - The other numerators have absolute value less than $p$ and so are trivially not divisible.
  5. **Conclusion via Theorem B.4** that all six primes are regular.

- **Acceptable alternatives**
  - Working with numerators of $\zeta(-1),\zeta(-3),\dots,\zeta(4-p)$ instead of $B_{2k}$. This is equivalent because $p\nmid 2k$ in the range.
  - Noting that 691 and 3617 are prime, so they are not divisible by 17 or 19.
  - Using Theorem B.1 as a sanity check on $B_{16}$. This is good, but it is not a substitute for computing the numerator.

- **Common mistakes and their cost**
  - **Omitting $p=19$, or checking only through $B_{14}$ for $p=19$.** This misses the only nontrivial new computation. The answer is at most partly correct.
  - **Wrong value of $B_{16}$.** Major error if the wrong numerator would change a divisibility conclusion. Otherwise moderate: partly correct.
  - **Off-by-one range.**
    - Including $B_{p-1}$ (e.g., $B_{18}$ for $p=19$, or $B_4$ for $p=5$): minor if the conclusion is unaffected. Note that $B_{p-1}$ has $p$ in its denominator, not its numerator.
    - Stopping at $B_{p-5}$: moderate, since it skips a required check.
  - **Checking denominators instead of numerators**, or confusing the two: major. The answer is incorrect.
  - **Asserting "691 is not divisible by 17/19" with a wrong remainder computation:** minor, if the conclusion is still right.

- **Verdicts**
  - **Correct:** all six primes are handled with the right ranges and numerators, including a justified $B_{16}$ (numerator 3617) and the explicit checks for 691 and 3617.
  - **Partly correct:** the method is right, but $p=19$ is missing or handled without $B_{16}$, or there are arithmetic slips that do not invalidate the overall method.
  - **Incorrect:** the answer misreads the criterion (e.g., uses denominators, or the class number directly without Theorem B.4), or concludes that some listed prime is irregular.
:::
::::

:::: {.solution for="ex-B.3" status="draft"}
**Note for the author:** The exercise asks for $B_2,\dots,B_{100}$ but also for all irregular primes below 500. By Theorem B.4, deciding whether $p$ is regular requires $B_2, B_4, \dots, B_{p-3}$. For $p = 499$ that means going up to $B_{496}$. The numerators of $B_2,\dots,B_{100}$ settle every prime $p \le 103$, since then $p-3 \le 100$. For $103 < p < 500$ they can only show that $p$ is irregular; they can never show that it is regular. Possible rewordings:

* "Compute the numerators of $B_2$ through $B_{500}$ and find all irregular primes below 500", or
* "Compute $B_2$ through $B_{100}$ and find all irregular primes below 100" (or "up to 103").

The solution below covers both readings.

---

### 1. Computing the Bernoulli numbers

From the definition in §12.3, $t = (e^t - 1)\sum_{n\ge0} B_n t^n/n!$. Compare the coefficients of $t^{n+1}$ for $n \ge 1$ and multiply by $(n+1)!$. This gives the recurrence

$$
\sum_{j=0}^{n} \binom{n+1}{j} B_j = 0 \quad (n \ge 1), \qquad B_0 = 1,
$$

so that

$$
B_n = -\frac{1}{n+1}\sum_{j=0}^{n-1}\binom{n+1}{j}B_j .
$$

It gives $B_1 = -\tfrac12$ and $B_n = 0$ for odd $n \ge 3$. Use exact rational arithmetic; floating point is useless here because the numbers grow fast. For example, in Python:

```python
from fractions import Fraction
from math import comb
N = 496
B = [Fraction(1)]
for n in range(1, N + 1):
    B.append(-sum(comb(n + 1, j) * B[j] for j in range(n)) / (n + 1))
```

This runs in seconds, even up to $N = 496$.

**Sanity checks** a good answer performs:

* The values match the table in §B.1, for example $B_{12} = -691/2730$.
* The numerator of $B_{32}$ is $7{,}709{,}321{,}041{,}217$.
* Every denominator agrees with Theorem B.1. For example, the denominator of $B_{100}$ is $2\cdot3\cdot5\cdot11\cdot101 = 33330$, because the $p$ with $(p-1)\mid 100$ are exactly $2,3,5,11,101$.

The numerators grow quickly. Since $|B_{2k}| \approx 2(2k)!/(2\pi)^{2k}$, we get $\log_{10}|B_{100}| \approx 157.97 - 79.82 + 0.30 \approx 78.4$. Multiplying by the denominator, the numerator of $B_{100}$ has 83 digits.

Some small numerators show irregularity directly:

* $B_{20} = -174611/330$, with $174611 = 283 \times 617$.
* $B_{22} = 854513/138$, with $854513 = 11 \times 131 \times 593$.
* $B_{24} = -236364091/2730$, with $236364091 = 103 \times 2294797$.

### 2. Applying Kummer's criterion correctly

By Theorem B.4, an odd prime $p$ is irregular exactly when $p$ divides the numerator of some $B_{2k}$ with $2 \le 2k \le p-3$. Such a pair $(p, 2k)$ is called an *irregular pair*.

The index restriction is essential. Primes often divide numerators of Bernoulli numbers with larger index:

* $5$ divides the numerator of $B_{10} = 5/66$.
* $7$ divides the numerator of $B_{14} = 7/6$.

This is no contradiction, and $5$ and $7$ are regular. In general, when $p \mid 2k$ and $(p-1)\nmid 2k$, the number $B_{2k}/(2k)$ is $p$-integral (Kummer congruences, §B.3), so $p$ divides the numerator of $B_{2k}$.

You do not need to factor the large numerators. For each odd prime $p < 500$ and each even $2k \le p-3$, test whether `B[2k].numerator % p == 0`.

There is an alternative. For $2k \le p-3$ we have $(p-1)\nmid 2k$, so by Theorem B.1 the denominator of $B_{2k}$ is prime to $p$. Also, in the recurrence above the divisors $n+1 \le p-2$ are invertible mod $p$. So one can run the recurrence entirely in $\mathbb{Z}/p\mathbb{Z}$ for $n \le p-3$, with no big numbers at all.

### 3. Results

**Irregular pairs $(p, 2k)$ with $p < 500$.** These agree with the standard tables (Washington, *Cyclotomic Fields*; OEIS A000928 for the primes):

| $p$ | $2k$ | $p$ | $2k$ | $p$ | $2k$ |
|---|---|---|---|---|---|
| 37 | 32 | 263 | 100 | 389 | 200 |
| 59 | 44 | 271 | 84 | 401 | 382 |
| 67 | 58 | 283 | 20 | 409 | 126 |
| 101 | 68 | 293 | 156 | 421 | 240 |
| 103 | 24 | 307 | 88 | 433 | 366 |
| 131 | 22 | 311 | 292 | 461 | 196 |
| 149 | 130 | 347 | 280 | 463 | 130 |
| 157 | 62, 110 | 353 | 186, 300 | 467 | 94, 194 |
| 233 | 84 | 379 | 100, 174 | 491 | 292, 336, 338 |
| 257 | 164 | | | | |

**The 28 irregular primes below 500:**

$$
37, 59, 67, 101, 103, 131, 149, 157, 233, 257, 263, 271, 283, 293, 307, 311, 347, 353, 379, 389, 401, 409, 421, 433, 461, 463, 467, 491.
$$

The first eight agree with the list in §B.2. Most irregular primes have exactly one irregular pair. Four ($157, 353, 379, 467$) have two, and $491$ has three. That makes 34 pairs in all.

**What $B_2,\dots,B_{100}$ alone gives.** It settles every $p \le 103$: the irregular ones are exactly $37, 59, 67, 101, 103$. It also exposes nine larger irregular primes through pairs with $2k \le 100$: $131, 157, 233, 263, 271, 283, 307, 379, 467$. Note that $233$ and $271$ both divide the numerator of $B_{84}$, and $263$ and $379$ both divide the numerator of $B_{100}$. It misses the other 14 irregular primes in $(103, 500)$. And it cannot certify any prime in that range as regular.

### 4. Proportion of regular primes

Regularity concerns odd primes. There are $\pi(500) = 95$ primes below 500, so 94 odd ones. Of these, $94 - 28 = 66$ are regular.

$$
\frac{66}{94} \approx 0.702 = 70.2\%,
$$

which is noticeably more than $e^{-1/2} \approx 60.65\%$.

The running proportion decreases toward the prediction. Each cell shows regular / odd primes below the bound:

| bound | 100 | 200 | 300 | 400 | 500 |
|---|---|---|---|---|---|
| regular / odd primes | 21/24 | 37/45 | 47/61 | 57/77 | 66/94 |
| proportion | 87.5% | 82.2% | 77.0% | 74.0% | 70.2% |

Using only the certified range $p \le 103$: there are 26 odd primes and 21 are regular, about $80.8\%$.

**Explanation a good answer may give.** The heuristic treats each of the $(p-3)/2$ numbers $B_2,\dots,B_{p-3}$ as divisible by $p$ independently with probability $1/p$. Then

$$
\Pr(p \text{ regular}) \approx \left(1-\tfrac1p\right)^{(p-3)/2} \longrightarrow e^{-1/2}.
$$

For small $p$ this probability is slightly larger than $e^{-1/2}$, because there are fewer Bernoulli numbers to test. Summing $1-(1-1/p)^{(p-3)/2}$ over the odd primes below 500 predicts roughly 35–36 irregular primes. The observed count is 28. With a standard deviation of about $\sqrt{94\cdot0.39\cdot0.61}\approx 4.7$, that is a deviation of under 2 standard deviations, an ordinary fluctuation for a sample of 94.

The same model predicts that the number of irregular pairs per prime is roughly Poisson with mean $1/2$. Below 500 the observed counts of primes with 0, 1, 2, 3 pairs are 66, 23, 4, 1. The Poisson predictions are about 57, 28.5, 7, 1.2. The agreement is rough but plausible.

Much larger computations confirm the heuristic. Searches of all primes up to $2^{31}$ (Hart–Harvey–Ong, 2016) find the regular proportion within a small fraction of a percent of $e^{-1/2}$. The conclusion: 500 is far too small a range to see the asymptotic proportion. The data are consistent with 61% but sit above it.

::: rubric
- **Handling the range issue (important).** A strong answer notices one of two things:
  - $B_2,\dots,B_{100}$ suffices only for $p \le 103$, and it extends the computation to $B_{p-3}$, up to $B_{496}$; or
  - it restricts its claims to what $B_2,\dots,B_{100}$ can certify.
- **Range issue: what to deduct.** Do not penalize an answer that computes beyond $B_{100}$; that is required to answer "below 500". Penalize heavily an answer that claims, from $B_2,\dots,B_{100}$ alone, that some prime between 107 and 499 is regular, or that its list of irregular primes below 500 is complete. That is a logical error about Theorem B.4.
- **Correct criterion.** $p$ is irregular iff $p$ divides the numerator of some $B_{2k}$ with $2 \le 2k \le p-3$.
  - Using $\zeta(1-2k)$ numerators instead is fine (equivalent for $2k \le p-3$).
  - Common error: ignoring the bound $2k \le p-3$. This would wrongly flag 5 (via $B_{10}=5/66$), 7 (via $B_{14}=7/6$), and so on. It is a serious error if it produces wrong primes in the final list.
- **Computation.** Any exact method is acceptable:
  - the recurrence $\sum_{j=0}^{n}\binom{n+1}{j}B_j = 0$;
  - the Akiyama–Tanigawa algorithm;
  - a computer algebra system's built-in Bernoulli function;
  - working modulo $p$.

  Floating-point computation of the numerators is not acceptable. Good answers sanity-check against §B.1 values, the $B_{32}$ numerator given in §B.2, or the denominators from Theorem B.1.
- **Expected list.** Exactly 28 irregular primes below 500: 37, 59, 67, 101, 103, 131, 149, 157, 233, 257, 263, 271, 283, 293, 307, 311, 347, 353, 379, 389, 401, 409, 421, 433, 461, 463, 467, 491.
  - Each missing or extra prime indicates a bug and should be pointed out.
  - Giving irregular pairs is a plus but not required. If pairs are given, check them against the table in the solution.
- **Restricted reading.** If the answer stays with $B_2,\dots,B_{100}$, the correct certified output is:
  - irregular primes $\le 103$: 37, 59, 67, 101, 103;
  - optionally, the additional detected irregular primes 131, 157, 233, 263, 271, 283, 307, 379, 467, explicitly labelled as not a complete list.
- **Proportion.**
  - Correct count: 66 regular out of 94 odd primes, $\approx 70.2\%$. If the answer is restricted to $p \le 103$: 21/26 $\approx 80.8\%$.
  - Counting $p=2$ in the denominator (66/95 $\approx 69.5\%$) is a minor slip if stated clearly.
  - The answer should observe that this exceeds 61% and that the running proportion trends downward as the bound grows.
- **Interpretation.** Good feedback rewards a sensible explanation:
  - small sample size;
  - the heuristic $(1-1/p)^{(p-3)/2}\to e^{-1/2}$ and why it gives slightly more regular primes for small $p$;
  - statistical fluctuation;
  - mention of large-scale computations agreeing with $e^{-1/2}$.

  Claiming the data refute the 61% heuristic is a misreading.
- **Overall assessment (explore exercise).**
  - *Excellent*: correct criterion with index bound; computation carried to $B_{496}$ (or the limitation clearly acknowledged); correct list of 28; correct proportion; thoughtful comparison with $e^{-1/2}$.
  - *Partial*: correct method but a few errors in the list or proportion; or valid restricted results without addressing primes up to 500.
  - *Weak*: wrong criterion (no index bound), unjustified completeness claims from $B_{100}$, or no comparison with 61%.
:::
::::

:::: {.solution for="ex-B.4" status="draft"}
**Short answer.** 691 is the numerator of the Bernoulli number $B_{12} = -\tfrac{691}{2730}$, so it is also the numerator of $\zeta(-11) = -B_{12}/12 = \tfrac{691}{32760}$ (@thm-12.9, §B.1). It appears in the constant term of the weight-12 Eisenstein series. Modulo 691 that constant term vanishes, so modulo 691 the Eisenstein series behaves like a cusp form of weight 12. The only such form, up to a scalar, is $\Delta$. Comparing coefficients gives $\tau(n) \equiv \sigma_{11}(n) \pmod{691}$.

A good answer to this "explore" exercise should reconstruct this explanation. Most of the modular-forms background is beyond the book; the chapter only points toward it in §16.5. The reader may therefore quote standard facts about modular forms, but should state them clearly.

**1. The objects.**

$$
\Delta(q) = q\prod_{n\ge1}(1-q^n)^{24} = \sum_{n\ge1}\tau(n)q^n = q - 24q^2 + 252q^3 - 1472q^4 + 4830q^5 - \cdots
$$

$\Delta$ is a cusp form of weight 12 for $SL_2(\mathbb{Z})$. Expanding the product shows that every $\tau(n)$ is an integer. Also $\sigma_{11}(n) = \sum_{d\mid n} d^{11}$.

The normalized Eisenstein series of even weight $k\ge4$ are

$$
E_k(q) = 1 - \frac{2k}{B_k}\sum_{n\ge1}\sigma_{k-1}(n)q^n .
$$

Equivalently, $\tfrac{\zeta(1-k)}{2}E_k = \tfrac{\zeta(1-k)}{2} + \sum_{n\ge1}\sigma_{k-1}(n)q^n$. So the constant term of the Eisenstein series, normalized to have coefficients $\sigma_{k-1}(n)$, is $\zeta(1-k)/2$. This is the bridge to Part IV. In particular:

- $E_4 = 1+240\sum\sigma_3(n)q^n$, using $B_4=-\tfrac1{30}$.
- $E_6 = 1-504\sum\sigma_5(n)q^n$, using $B_6=\tfrac1{42}$.
- $E_{12} = 1+\tfrac{65520}{691}\sum\sigma_{11}(n)q^n$, because $-\tfrac{24}{B_{12}} = \tfrac{24\cdot 2730}{691} = \tfrac{65520}{691}$.

**2. The standard fact used.** The modular forms of weight 12 form a 2-dimensional space, and the cusp forms (constant term $0$) form a 1-dimensional subspace spanned by $\Delta$.

**3. The derivation.**

- $E_{12}$ and $E_4^3$ both have weight 12 and constant term 1. Therefore $E_{12}-E_4^3$ is a cusp form, so $E_{12}-E_4^3 = c\,\Delta$.
- Compare $q$-coefficients. The $q$-coefficient of $E_4^3$ is $3\cdot240 = 720$, so
  $$
  c = \frac{65520}{691} - 720 = \frac{65520-497520}{691} = -\frac{432000}{691}.
  $$
- Multiply $E_{12} = E_4^3 - \tfrac{432000}{691}\Delta$ by 691 and take the $q^n$ coefficient. Let $a_n\in\mathbb{Z}$ be the coefficients of $E_4^3$, which are integers because $E_4$ has integer coefficients. Then
  $$
  65520\,\sigma_{11}(n) = 691\,a_n - 432000\,\tau(n).
  $$
- Reduce mod 691. Since $65520 + 432000 = 497520 = 691\cdot720$, we have $-432000\equiv 65520 \pmod{691}$, so
  $$
  65520\,\sigma_{11}(n)\equiv 65520\,\tau(n)\pmod{691}.
  $$
- 691 is prime: no prime up to $23$ divides it, and $\sqrt{691}<27$. Also $65520 = 2^4\cdot3^2\cdot5\cdot7\cdot13$, so $\gcd(65520,691)=1$. Cancelling gives $\tau(n)\equiv\sigma_{11}(n)\pmod{691}$.

An equivalent form of the same argument uses the classical identity $691E_{12} = 441E_4^3+250E_6^2$. Its constant terms agree, $441+250=691$, and so do its $q$-coefficients: $441\cdot720 - 250\cdot1008 = 65520$. It is combined with $E_4^3-E_6^2 = 1728\Delta$.

**4. Where 691 entered.** The only non-integer in the whole computation is the denominator 691 of $-24/B_{12}$. That is, it comes from the numerator of $B_{12}$, equivalently of $\zeta(-11)$. If the numerator of $B_{12}/12$ had been 1, the Eisenstein series and $\Delta$ would not be congruent modulo any prime of this kind.

**5. Numerical checks** (computed directly):

| $n$ | $\tau(n)$ | $\sigma_{11}(n)$ | $\sigma_{11}(n)-\tau(n)$ |
|---|---|---|---|
| 1 | $1$ | $1$ | $0$ |
| 2 | $-24$ | $2049$ | $2073 = 3\cdot691$ |
| 3 | $252$ | $177148$ | $176896 = 256\cdot691$ |
| 4 | $-1472$ | $4196353$ | $4197825 = 6075\cdot691$ |
| 5 | $4830$ | $48828126$ | $48823296 = 70656\cdot691$ |

The congruence does not hold modulo $691^2$. For example, $2073 = 3\cdot 691$ is not divisible by $691^2$.

**6. Connections a strong answer may mention (optional).**

- **Regularity.** Since $691\mid$ numerator of $B_{12}$ and $12\le 691-3$, Kummer's criterion (@thm-B.4) says 691 is an *irregular* prime. Ribet (1976) used exactly this kind of Eisenstein–cusp-form congruence to build unramified extensions of $\mathbb{Q}(\zeta_{691})$. This proved the converse of Herbrand's theorem: $p\mid B_k$ forces a specific nontrivial piece of the class group of $\mathbb{Q}(\zeta_p)$. This is the link between §B.2 and the "connections" of §16.5.
- **Analogous congruences.** In the other weights where the cusp space is one-dimensional, the same argument gives similar congruences. These weights are $k=16,18,20,22,26$, with cusp forms $\Delta E_4, \Delta E_6, \Delta E_8, \Delta E_{10}, \Delta E_{14}$. The moduli are the primes dividing the numerators of $B_k/k$:
  - $3617$ for $k=16$, since $B_{16}=-\tfrac{3617}{510}$;
  - $43867$ for $k=18$;
  - $283$ and $617$ for $k=20$;
  - $131$ and $593$ for $k=22$;
  - $657931$ for $k=26$.

::: rubric
This is an explore exercise. Feedback should judge how far the answer gets toward a correct explanation rather than give a strict verdict. Use the levels below as guidance.

**Essential content (a "correct/complete" answer has all of these):**

- Identifies 691 as the numerator of $B_{12} = -691/2730$, or equivalently of $\zeta(-11) = 691/32760$. This is the core answer to "where does 691 come from".
- Explains the mechanism. The weight-12 Eisenstein series has coefficients proportional to $\sigma_{11}(n)$, and its normalization involves $B_{12}$: the factor $65520/691$, or the constant term $\zeta(-11)/2 = 691/65520$. Weight-12 cusp forms are one-dimensional, spanned by $\Delta$. Hence the Eisenstein series and $\Delta$ are congruent mod 691.
- States the key standard facts used: $\Delta = q\prod(1-q^n)^{24}$ with integer coefficients, $\dim M_{12}=2$ (or $\dim S_{12}=1$), and the Fourier expansion of $E_k$. These may be quoted without proof, since they are beyond the book.

**Strong answers additionally:**

- Carry out the computation, e.g. $E_{12}-E_4^3 = -\tfrac{432000}{691}\Delta$ or $691E_{12}=441E_4^3+250E_6^2$.
- Check that $-432000\equiv 65520 \pmod{691}$ (because $497520=691\cdot720$) and that $65520$ is invertible mod 691.
- Give numerical checks such as $\sigma_{11}(2)-\tau(2) = 2073 = 3\cdot691$.
- Note that 691 is an irregular prime by @thm-B.4, possibly mentioning Ribet's theorem.
- Mention the analogous congruences in weights 16–26.

**Acceptable alternatives:**

- Working with $G_{12} = \tfrac{691}{65520} + \sum\sigma_{11}(n)q^n$ and arguing that "mod 691 it is a cusp form, hence a multiple of $\Delta$".
- Using the $E_4^3, E_6^2$ basis.
- A purely numerical verification for several $n$, combined with a correct conceptual identification of 691 with $B_{12}$/$\zeta(-11)$.

**Common mistakes and their cost:**

- *Says only "691 is prime" or "Ramanujan observed it numerically".* This misses the point: it does not answer "where from". Treat it as incomplete.
- *Wrong Bernoulli value or wrong zeta link*, e.g. $\zeta(-11) = B_{12}/12$ with the sign wrong, or confusing $B_{12}$ with $B_{11}$. Minor if the identification of 691 is still right.
- *Incorrect constants in the Eisenstein expansion*, e.g. $-2k/B_k$ miscomputed. Moderate. The arithmetic must still produce the factor $65520/691$.
- *Claims the congruence holds modulo $691^2$, or for weights where $\dim S_k>1$, without justification.* Moderate error.
- *Asserts without explanation that one-dimensionality of cusp forms is irrelevant.* This is a conceptual gap.
- *Cancelling 65520 mod 691 without noting it is coprime to 691.* Minor.

**Levels:**

- **Correct / complete:** identifies 691 as the numerator of $B_{12}$/$\zeta(-11)$ and explains the Eisenstein–cusp-form mechanism correctly, using the one-dimensionality of weight-12 cusp forms.
- **Partly correct:** identifies 691 with $B_{12}$/$\zeta(-11)$ but gives no or a garbled mechanism. Or gives the modular-forms argument with significant arithmetic errors. Or gives only numerical verification plus the correct identification.
- **Incorrect / insufficient:** does not connect 691 to Bernoulli numbers or zeta values, or gives false statements such as "691 divides the denominator of $B_{12}$".
:::
::::
