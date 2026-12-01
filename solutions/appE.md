---
file: appE
---

:::: {.solution for="ex-E.1" status="draft"}
**Definition used (Definition 1.17).** A finite set $H=\{h_1,\dots,h_k\}$ of integers is *admissible* if for every prime $p$ there is a residue class modulo $p$ that contains no $h_i$. Equivalently, the reductions $h_1 \bmod p,\dots,h_k \bmod p$ do not cover all $p$ classes.

**A reduction.** If $p>k$, the $k$ numbers $h_i$ occupy at most $k<p$ residue classes modulo $p$. So some class is always missed, and only primes $p\le k$ need checking. Both sets here have $k=5$, so only $p=2,3,5$ matter.

**$H=\{0,2,6,8,12\}$ is admissible.**

| $p$ | residues of $0,2,6,8,12$ | classes hit | a missed class |
|---|---|---|---|
| 2 | $0,0,0,0,0$ | $\{0\}$ | $1$ |
| 3 | $0,2,0,2,0$ | $\{0,2\}$ | $1$ |
| 5 | $0,2,1,3,2$ | $\{0,1,2,3\}$ | $4$ |

Each of $p=2,3,5$ misses at least one class, and every $p\ge7$ misses a class by the reduction. Hence $H$ is admissible.

(Consistency check, not needed for the proof: with $n=11$ the pattern gives $11,13,17,19,23$, all prime.)

**$H'=\{0,2,4,6,8\}$ is not admissible.** Modulo $3$ the elements reduce to $0,2,1,0,2$, which hit all of $\{0,1,2\}$. So for $p=3$ no class is missed, and $H'$ is not admissible.

Modulo $5$ the residues $0,2,4,1,3$ also cover every class, so $p=5$ works equally well as a witness.

Concretely, for every integer $n$, some $n+h_i$ with $h_i\in\{0,2,4\}$ satisfies $n+h_i\equiv0\pmod 3$. All five numbers $n,\dots,n+8$ can then be prime only if that multiple of $3$ equals $3$. This forces $n\in\{3,1,-1\}$, and none of these makes all five numbers prime: for example, $n=3$ gives $3,5,7,9,11$ with $9$ composite, and $n=1$ gives $1$, which is not prime. So the pattern $H'$ is never all prime. This is exactly the obstruction that admissibility excludes.

::: rubric
- **Essential elements of a correct answer**
  - States or uses the correct definition: for every prime $p$, the $h_i$ miss at least one residue class mod $p$. Equivalent wordings are fine, for example "$\prod_i(n+h_i)$ is not divisible by $p$ for every $n$", or "$\#(H \bmod p)<p$ for all $p$".
  - Justifies why only finitely many primes need checking: for $p>k=5$, five numbers cannot fill $p$ classes. A proof that checks only $p=2,3,5$ without saying why larger primes are automatic is incomplete.
  - For $\{0,2,6,8,12\}$, gives correct residues and a missed class:
    - mod 2: residues $\{0\}$, misses $1$;
    - mod 3: residues $\{0,2\}$, misses $1$;
    - mod 5: residues $\{0,1,2,3\}$, misses $4$.
  - For $\{0,2,4,6,8\}$, exhibits a prime whose residues are all covered. Either $p=3$ (residues $\{0,1,2\}$) or $p=5$ (residues $\{0,1,2,3,4\}$) is fully acceptable.

- **Acceptable alternative approaches**
  - Exhibiting an $n$ such that all $n+h_i$ are primes exceeding $5$, for example $n=11$ giving $11,13,17,19,23$. This proves admissibility, because $-n \bmod p$ is then a missed class for $p=2,3,5$, and larger $p$ are automatic. The answer must give this reasoning explicitly.
  - Phrasing non-admissibility as "one of $n,n+2,n+4$ is always divisible by $3$". This is fine.

- **Common mistakes and their cost**
  - Citing $n=5$ (giving $5,7,11,13,17$) as proof of admissibility. This fails at $p=5$, since $5\mid 5$ shows no missed class mod 5. It counts as a major gap unless mod 5 is checked separately.
  - Treating "some $n$ makes all $n+h_i$ prime" as the definition, with no link to residues or to the size of the primes. This is a major error.
  - Claiming $\{0,2,4,6,8\}$ fails because all elements are even. This is wrong: they all lie in class $0$ mod 2, which misses class $1$. If no correct witness ($p=3$ or $5$) is also given, the second part is incorrect.
  - Arithmetic errors in the residues, for example writing $12\equiv 1 \pmod 5$. Deduct proportionally; it is fatal only if it changes a conclusion.
  - Checking finitely many primes with no argument for large $p$. This is a minor-to-moderate deduction.

- **Verdicts**
  - **Correct:** right definition, the large-$p$ reduction, correct residue tables for $p=2,3,5$ for the first set, and a valid covering prime for the second set.
  - **Partly correct:** both conclusions right but the large-$p$ justification is missing; or one of the two parts done correctly and the other flawed; or minor arithmetic slips that do not affect the conclusions.
  - **Incorrect:** wrong definition of admissibility, a wrong conclusion for either set, or "proof by one numerical example" with no residue reasoning.
:::
::::

:::: {.solution for="ex-E.2" status="draft"}
**Note for the author:** The exercise says "*the* admissible $k$-tuple of smallest width", but the minimiser is not unique. Admissibility is unchanged by translation, $H \mapsto H + c$. So the answer can only be unique up to translation, and we normalise $h_1 = 0$. Even after normalising, $k = 3$ has two minimisers, $\{0,2,6\}$ and $\{0,4,6\}$, which are mirror images under $h \mapsto 6 - h$. For $k = 2$ and $k = 4$ the minimiser is unique after normalisation. A possible rewording: "Find all admissible $k$-tuples $0 = h_1 < \dots < h_k$ of smallest width for $k = 2, 3, 4$, and prove that no smaller width is possible."

---

**Conventions.** By Definition 1.17, a set $H = \{h_1 < h_2 < \dots < h_k\}$ of integers is *admissible* if for every prime $p$ the $h_i$ fail to cover all residue classes mod $p$. Equivalently, for every $p$ there is an $n$ such that no $n + h_i$ is divisible by $p$. The *width* of $H$ is $h_k - h_1$.

Since $\{h_i + c\}$ covers the same number of classes mod $p$ as $\{h_i\}$, we may assume $h_1 = 0$, so the width is $h_k$.

**Two reductions.**

1. *Only primes $p \le k$ need checking.* $k$ integers occupy at most $k$ residue classes mod $p$. If $p > k$, at least one class is missed automatically.

2. *All $h_i$ must be even.* There are only two classes mod $2$. If $H$ contained both an even and an odd number, it would cover both classes and fail at $p = 2$. Since $0 \in H$, every $h_i$ is even.

   So for $k \ge 2$ the elements $0 < h_2 < \dots < h_k$ are distinct even numbers, and the width satisfies $h_k \ge 2(k-1)$.

**$k = 2$.** By (2), $h_2$ is even and positive, so $h_2 \ge 2$. The pair $\{0,2\}$ is admissible:

- mod 2 it occupies only the class $0$;
- for $p \ge 3 > k$ there is nothing to check, by (1).

The minimal width is $2$, attained only by $\{0,2\}$, the pattern of twin primes.

**$k = 3$.** We must check $p = 2$ and $p = 3$. By (2) the elements are even with $h_3 \ge 4$.

- *Width 4.* The only candidate is $\{0,2,4\}$. Its residues mod 3 are $0, 2, 1$, which cover all classes, so it is not admissible. (Indeed one of $n, n+2, n+4$ is always divisible by 3.)
- *Width 6.* The candidates are $\{0, a, 6\}$ with $a \in \{2, 4\}$.
  - $\{0,2,6\}$: residues mod 3 are $0, 2, 0$, so class $1$ is missed. Mod 2 only class $0$ occurs. Admissible.
  - $\{0,4,6\}$: residues mod 3 are $0, 1, 0$, so class $2$ is missed. Admissible.

The minimal width is $6$, attained by exactly $\{0,2,6\}$ and $\{0,4,6\}$. Example prime triples are $(5,7,11)$ and $(7,11,13)$.

**$k = 4$.** Again only $p = 2, 3$ matter, since $5 > 4$. By (2), $h_4 \ge 6$.

- *Width 6.* Four distinct even numbers in $[0,6]$ must be $\{0,2,4,6\}$. Its residues mod 3 are $0, 2, 1, 0$, covering all classes, so it is not admissible. (It contains $\{0,2,4\}$, which already fails mod 3.)
- *Width 8.* The candidates are $\{0, a, b, 8\}$ with $a < b$ in $\{2, 4, 6\}$. Note $8 \equiv 2 \pmod 3$.

| $H$ | residues mod 3 | admissible? |
|---|---|---|
| $\{0,2,4,8\}$ | $0,2,1,2$ | no (all classes) |
| $\{0,2,6,8\}$ | $0,2,0,2$ | yes (misses 1) |
| $\{0,4,6,8\}$ | $0,1,0,2$ | no (all classes) |

The minimal width is $8$, attained only by $\{0,2,6,8\}$. This is symmetric under $h \mapsto 8 - h$, consistent with uniqueness. An example is the prime quadruplet $(11,13,17,19)$.

**Answer.**

| $k$ | minimal width | minimal tuples (with $h_1 = 0$) |
|---|---|---|
| 2 | 2 | $\{0,2\}$ |
| 3 | 6 | $\{0,2,6\}$, $\{0,4,6\}$ |
| 4 | 8 | $\{0,2,6,8\}$ |

The idea the exercise is after: admissibility is a finite check over the primes $p \le k$. Minimality is proved by exhausting the finitely many even candidates of each smaller width, and the obstruction every time is mod 3.

::: rubric
- **What a complete answer must contain** (for each of $k = 2, 3, 4$):
  1. Exhibit an admissible tuple of the stated width, with an explicit check modulo 2 and modulo 3. The mod 3 check is relevant for $k = 3, 4$.
  2. Justify why primes $p > k$ (or $p \ge 5$, here) need no check: $k$ numbers cannot fill $p > k$ classes. Accept instead an explicit check of $p = 5, 7$, or a remark that only finitely many primes matter, provided the remark is justified.
  3. Prove minimality: no admissible tuple of smaller width exists. The standard route is:
     - all $h_i$ have the same parity (even, after translating to $h_1 = 0$);
     - then rule out width 1 for $k = 2$, width 4 ($\{0,2,4\}$) for $k = 3$, and width 6 ($\{0,2,4,6\}$) for $k = 4$, each failing mod 3 (width 1 fails mod 2).
     - Equivalent arguments are fine, e.g. "$\{0,2,4,6\}$ contains $\{0,2,4\}$, which already fails mod 3".
- **Acceptable alternatives:**
  - Brute-force enumeration of all subsets of $\{0, 1, \dots, w\}$ containing $0$ and $w$, by hand or by computer, if the enumeration is clearly exhaustive and the admissibility test is correct.
  - Not normalising $h_1 = 0$ but saying "up to translation".
  - Giving one of the two $k = 3$ minimisers is acceptable, since the exercise says "the". Full credit for noting both $\{0,2,6\}$ and $\{0,4,6\}$ is ideal but not required. Claiming $\{0,2,6\}$ is the *unique* minimiser for $k = 3$ is a minor error.
- **Common mistakes and their cost:**
  - Only exhibiting tuples (or citing prime constellations like 5, 7, 11) without proving that smaller widths fail. This is the main point of the exercise; cap at **partly correct**.
  - Showing a specific prime triple or quadruple exists, instead of checking admissibility. Prime examples alone neither prove admissibility nor minimality; treat as missing step 1 unless the residues are also checked.
  - Declaring $\{0,2,4\}$, $\{0,2,4,8\}$ or $\{0,4,6,8\}$ admissible, or checking only mod 2: **incorrect** for that $k$.
  - Exhaustion that skips cases, e.g. not considering $\{0,4,6,8\}$ for $k = 4$ while claiming uniqueness: minor deduction if the minimal width is still correctly established, more if the claim rests on the gap.
  - Using a wrong definition of admissible, e.g. "the $h_i$ are all prime" or "some $n + h_i$ is prime": **incorrect**.
- **Verdicts:**
  - **Correct:** all three cases have a valid admissible example of width 2, 6, 8 and a valid argument that smaller widths fail, including the reduction to $p \le k$ or an explicit check.
  - **Partly correct:** right tuples and widths with valid admissibility checks but missing or incomplete minimality proofs; or one of the three cases wrong or missing while the others are complete.
  - **Incorrect:** wrong tuples or widths, a wrong admissibility criterion, or only restating the widths given in the exercise.
:::
::::

:::: {.solution for="ex-E.3" status="draft"}
**Setting.** $H=\{h_1,\dots,h_k\}$ is a set, so the $h_i$ are distinct integers. For each integer $n$ with $x\le n<2x$ put

$$
N(n)=\sum_{i=1}^{k}\mathbf 1\big[n+h_i\text{ is prime}\big],
$$

the number of primes among $n+h_1,\dots,n+h_k$. $N(n)$ is a non-negative integer. With this notation

$$
S_1=\sum_{x\le n<2x}w(n),\qquad S_2=\sum_{x\le n<2x}w(n)\,N(n),
$$

and both are finite sums.

**The weights are non-negative.** In §E.2, $w(n)$ is the square of the real number $\sum_{d\mid (n+h_1)\cdots(n+h_k),\,d\le R}\lambda_d$. The $\lambda_d=\mu(d)(\log(R/d))^{k+\ell}$ are real. Hence $w(n)\ge 0$ for every $n$. This is the only property of the weights the argument uses.

**The argument.** Subtracting the two sums term by term,

$$
S_2-S_1=\sum_{x\le n<2x} w(n)\,\big(N(n)-1\big).
$$

Suppose $S_2>S_1$. Then this finite sum is positive, so at least one term is positive: there is an $n_0\in[x,2x)$ with

$$
w(n_0)\big(N(n_0)-1\big)>0 .
$$

A product of two real numbers is positive only if both factors are non-zero with the same sign. Since $w(n_0)\ge 0$, we must have $w(n_0)>0$, and then $N(n_0)-1>0$. As $N(n_0)$ is an integer, $N(n_0)\ge 2$.

So at least two indices $i\ne j$ have $n_0+h_i$ and $n_0+h_j$ both prime. Because $h_i\ne h_j$, these are two different primes.

**Equivalent contrapositive form.** Suppose instead that $N(n)\le 1$ for every $n\in[x,2x)$. Multiplying by $w(n)\ge 0$ preserves the inequality, so $w(n)N(n)\le w(n)$. Summing over $n$ gives $S_2\le S_1$. Hence $S_2>S_1$ forces some $n$ with $N(n)\ge 2$.

**Averaging form.** If $S_1=0$, then every $w(n)=0$, so $S_2=0$ and $S_2>S_1$ fails. So $S_1>0$, and

$$
\frac{S_2}{S_1}=\sum_{x\le n<2x}\frac{w(n)}{S_1}\,N(n)
$$

is a weighted average of the values $N(n)$. The weights $w(n)/S_1$ are non-negative and sum to $1$. A weighted average is at most the largest value, so $\max_n N(n)\ge S_2/S_1>1$. Since $N$ is integer-valued, $\max_n N(n)\ge 2$.

**Why non-negativity matters.** If some $w(n)$ were negative, a term with $w(n)<0$ and $N(n)=0$ would contribute $+|w(n)|$ to $S_2-S_1$. Then $S_2>S_1$ could hold with no $n$ having two primes. This is why the GPY and Selberg weights are taken to be squares.

**Consequence (as in §E.2).** The two primes $p<q$ found above satisfy $0<q-p=|h_i-h_j|\le \max H-\min H$, the width of $H$. Some pair of *consecutive* primes in $[p,q]$ then has gap at most $q-p$, so at most the width.

Both primes exceed $x+\min H$. So if $S_2>S_1$ holds for every large $x$, letting $x\to\infty$ gives such pairs beyond any bound. Hence infinitely many consecutive-prime gaps are at most the width of $H$.

::: rubric
- **Essential step 1 (rewrite as one sum).** The answer writes $S_2-S_1=\sum_n w(n)\,(N(n)-1)$ with $N(n)=\#\{i: n+h_i\text{ prime}\}$, or gives an equivalent: the contrapositive "$N(n)\le1$ for all $n\Rightarrow S_2\le S_1$", or the weighted-average formulation.
- **Essential step 2 (use $w(n)\ge 0$ explicitly).** The answer must say that the weights are non-negative; ideally it also notes that $w(n)$ is a square of a real number. This is where the hypothesis is used:
  - in the direct argument, to get $w(n_0)>0$ and so $N(n_0)>1$;
  - in the contrapositive, to multiply $N(n)\le 1$ by $w(n)$;
  - in the averaging argument, to have genuine averaging weights.
- **Essential step 3 (integer conclusion).** From $N(n_0)>1$, or "exceeds 1", conclude $N(n_0)\ge 2$ because $N$ is integer-valued. Stating "the inner sum exceeds 1, so at least two are prime" is acceptable if integrality is clearly implicit.
- **Acceptable alternatives.**
  - Contrapositive argument.
  - Averaging argument via $S_2/S_1$, provided $S_1>0$ is justified or the case $S_1=0$ is handled.
  - Pigeonhole phrasing: "if every term had $w(n)N(n)\le w(n)$…".
  - All are fully correct.
- **Optional, not required for full credit.**
  - Remark that distinct $h_i$ give two *distinct* primes.
  - Remark that their difference is at most the width of $H$.
  - Passage to consecutive primes, and "infinitely often" via $x\to\infty$.
  - Example showing that negative weights would break the argument.
- **Common mistakes.**
  - Never mentioning non-negativity of $w(n)$, or using it nowhere: at most *partly correct*. This is the main idea of the exercise.
  - Dividing $w(n)N(n)>w(n)$ by $w(n)$ without noting $w(n)>0$ follows from $w(n)\ge0$ and the strict inequality: minor deduction.
  - Concluding that *every* $n$, or "most" $n$, has two primes: *incorrect* conclusion. Deduct heavily unless the correct "some $n$" is also stated.
  - Averaging argument dividing by $S_1$ without remarking $S_1>0$: minor deduction.
  - Claiming the two primes are consecutive, or are twin primes, or differ by exactly 2: minor deduction if the core argument is correct.
  - Treating $S_2>S_1$ as proving the conclusion for all large $x$ automatically, or confusing $x$ with $n$: minor.
- **Verdicts.**
  - *Correct:* steps 1–3 present, possibly in an alternative form, with non-negativity of the weights explicitly used.
  - *Partly correct:* the right idea (some term of $S_2-S_1$ is positive, or a comparison term by term) but non-negativity is omitted or misused; or the conclusion stops at "$N(n)>1$ for some $n$ with $w(n)\neq0$" with muddled logic.
  - *Incorrect:* the answer asserts the result without argument, argues from $S_2>S_1$ that all $n$ work, or relies on properties of primes or sieves irrelevant to this elementary inequality.
:::
::::

:::: {.solution for="ex-E.4" status="draft"}
**Note for the author:** The exercise has three problems.

- **Which tuple?** It does not fix the tuple. Different admissible 50-tuples of width near 246 give slightly different counts, so the expected answer should allow for that.
- **No exact figure here.** I could not run the computation. This solution therefore gives a carefully derived *heuristic prediction*, about $4.8\times 10^{7}$, not the exact count. Before publication, please replace it with the exact figure from running the program in Step 3 on the tuple in Step 1.
- **The answer is unremarkable as posed.** Almost every odd $n$ qualifies. The instructive content is *why*, and why that says nothing about the theorem. You may want to rephrase the exercise to also ask how the proportion behaves as $x$ grows. The solution below treats that as part of a good response.

---

### 1. A tuple

The tuple used here is an admissible 50-tuple of width 246:

$$
\begin{aligned}
H=\{&0, 4, 6, 16, 30, 34, 36, 46, 48, 58, 60, 64, 70, 78, 84, 88, 90, 94, 100, 106, 108, 114, 118, 126, 130,\\
&136, 144, 148, 150, 156, 160, 168, 174, 178, 184, 190, 196, 198, 204, 210, 214, 216, 220, 226, 228, 234,\\
&238, 240, 244, 246\}.
\end{aligned}
$$

As far as I know, this is the tuple listed by Polymath8b. Any admissible 50-tuple of small width serves.

**Checking admissibility (@def-1.17).** $H$ is admissible if for every prime $p$ some residue class mod $p$ contains no $h_i$.

- For $p > 50$ this is automatic, since 50 elements cannot fill $p$ classes.
- For $p \le 47$ I reduced all 50 elements by hand. A missing class in each case is:

| $p$ | 2 | 3 | 5 | 7 | 11 | 13 | 17 | 19 | 23 | 29 | 31 | 37 | 41 | 43 | 47 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| missing class | 1 | 2 | 2 | 5 | 10 | 11 | 1 | 9 | 5 | 9 | 14 | 1 | 22 | 9 | 18 |

A reader's code should do this check automatically.

### 2. What is being counted

The task is to count
$$N(H) = \#\{\,1\le n\le 10^8 : \text{at least two of } n+h_1,\dots,n+h_{50} \text{ are prime}\,\}.$$

- Including $n=0$ changes nothing. The numbers $0+h_i$ are all even and none equals 2.
- Requiring $n+h_i\le 10^8$ changes at most 246 values of $n$.

Every such $n$ gives two primes differing by at most 246. Hence it also gives a pair of *consecutive* primes with gap $\le 246$.

**An upper bound.** All $h_i$ are even. So for even $n$ every $n+h_i$ is even, and at most one of them (the number 2) can be prime. Therefore only odd $n$ can count, and
$$N(H)\le 5\times 10^7 .$$

**A spot check.** For $n=1$, the numbers $1+h_i$ include exactly **29 primes**:
$$5,7,17,31,37,47,59,61,71,79,89,101,107,109,127,131,137,149,151,157,179,191,197,199,211,227,229,239,241.$$
The 21 non-primes are $1,35,49,65,85,91,95,115,119,145,161,169,175,185,205,215,217,221,235,245,247$.

### 3. The computation

1. Sieve of Eratosthenes up to $10^8+246$. A byte array of about $10^8$ bytes is fine; a bit array is about 12.5 MB.
2. For each $n$, count how many of the 50 lookups $\text{isprime}[n+h_i]$ are true.
3. Count the $n$ with count $\ge 2$.

In C this is $5\times10^9$ cheap lookups, a few seconds to a minute. In Python, vectorise. With a boolean array `P`, compute
`C = sum(P[h : h+N+1].astype(int8) for h in H)` (50 array additions), then `(C[1:] >= 2).sum()`.

A good response also records the distribution of $C(n)$: how many $n$ have $0, 1, 2, \dots$ primes.

### 4. What the answer should look like (heuristic prediction)

I modelled the count as follows.

**The model.** Fix the residue of $n$ modulo $2,3,5$.

- The $h_i$ with $n+h_i$ divisible by 2, 3 or 5 are discarded. Let $s(n)$ be the number of survivors.
- Each survivor is treated as prime independently, with probability
$$q = \frac{1}{\log n}\cdot\frac{2}{1}\cdot\frac{3}{2}\cdot\frac54 = \frac{3.75}{\log n},$$
which is the density of primes among integers coprime to 30.

**The survivor counts.** Only odd $n$ matter.

- Modulo 3, $H$ has 25 elements $\equiv 0$, 25 elements $\equiv 1$, and none $\equiv 2$.
- Modulo 5, the classes $0,1,3,4$ contain $13,12,12,13$ elements, and class 2 is empty.

Reducing $H$ mod 15 gives the following values of $s(n)$ over the 15 classes of odd $n$ mod 30:
$$50,\,37,\,38,\,38,\,37,\quad 25,19,19,19,18,\quad 25,18,19,19,19 .$$
Their mean is $80/3 = 50\cdot\tfrac23\cdot\tfrac45$, as it should be.

**The failure rate near $10^8$.** Here $\log n\approx 18.42$ and $q\approx 0.204$. The probability of fewer than two primes is
$$(1-q)^{s-1}\bigl(1-q+sq\bigr),$$
which gives:

| $s$ | 50 | 38 | 37 | 25 | 19 | 18 |
|---|---|---|---|---|---|---|
| $P(\text{fewer than two primes})$ | 0.0002 | 0.0019 | 0.0023 | 0.025 | 0.078 | 0.093 |

Averaging over the 15 classes gives a failure rate of about **4.7%** of odd $n$ near $10^8$.

**Averaged over all $n\le 10^8$.** For smaller $n$, $q$ is larger. For example, the $s=19$ failure rate drops to about 0.067 at $n=5\times10^7$ and 0.044 at $n=10^7$. Averaged over $n\le10^8$, the failure rate is about 4%.

**Is the model reliable?** Refining it to include $p=7$ barely changes these numbers.

**Prediction:** $N(H)\approx 0.96\times 5\times10^7 \approx 4.8\times10^7$. Plausibly the true count lies in the range $4.7$–$4.85\times10^7$.

The typical number of primes among the $n+h_i$ for odd $n$ near $10^8$ is around 5. The mean is $100/\log n\approx 5.4$.

### 5. What a good response concludes

**Bounded gaps are everywhere at this height.** About 96% of odd $n\le10^8$, nearly half of all $n$, have two primes in $n+H$. The 50 shifted numbers lie in a window of length 246, which is about 13 average prime gaps ($\log 10^8\approx18.4$). So finding two primes in the window is the norm, not the exception.

**The computation says nothing about the theorem.**

- Heuristically, by Hardy–Littlewood (@sec-1.6), the expected number of primes in $n+H$ is about $100/\log n$ for odd $n$. This tends to $0$.
- So the proportion of good $n$ eventually decays like a constant times $1/(\log x)^2$.
- The crossover, where one expects fewer than one prime per window, is near $\log x\approx 100$, i.e. $x\approx e^{100}$. That is far beyond any computation.

What Maynard's theorem (@sec-E.3) supplies is a proof that good $n$ never run out. No finite computation can show that.

**Contrast with twin primes.** For the 2-tuple $\{0,2\}$, the count of $n$ with both $n,n+2$ prime up to $10^8$ is only of order $10^{5}$–$10^{6}$. It is not $\approx 5\times10^7$. The 50-tuple wins because it offers $\binom{50}{2}$ pairs to choose from. Proving the result for $\{0,2\}$ itself runs into the parity barrier (@sec-E.4).

**Optional extras.**

- Plot the proportion of good $n$ in $[x,2x]$ against $x$; it decreases slowly.
- Show the distribution of the number of primes in $n+H$.
- Compare with a narrower but inadmissible set such as $\{0,2,4,\dots\}$, whose counts are crippled by divisibility by 3.

::: rubric
**This is an explore exercise.** Give feedback, not a strict verdict. The checklist below says what a good answer contains.

**Tuple and setup (essential)**

- Uses an explicit 50-tuple of small width. The Polymath width-246 tuple or any admissible 50-tuple of width roughly 246–300 is fine.
- States or checks that the tuple is admissible. It is enough to check primes $p\le 47$, since $p>50$ is automatic.
- If the reader's tuple is *not* admissible, flag it clearly. The count would still be computable but would no longer illustrate the theorem. If a tuple is given without any admissibility check, ask for one.
- Is clear about what is counted: integers $n$ (not pairs of primes) with at least two primes among the $n+h_i$, for $1\le n\le 10^8$. Boundary conventions ($n=0$, requiring $n+h_i\le10^8$) change the count by at most a few hundred and should not be penalised.

**Computation (essential)**

- Describes a sound method: sieve up to $10^8+\max h$, then count primes in $n+H$ for each $n$, with code or a clear description.
- Reports a number.

**Plausibility checks for the number**

- The count must be $\le 5\times10^7$. Only odd $n$ can work when all $h_i$ are even.
- For the width-246 tuple, the reference *heuristic* predicts about $4.8\times10^7$, roughly 96% of odd $n$. If the author has inserted an exact figure, compare against that instead.
- Counts within a few percent of the reference (say $4.6$–$4.9\times10^7$ for a tuple of width near 246) are consistent.
- Counts near $10^8$ mean even $n$ were wrongly included or primality was mis-tested.
- Counts of order $10^5$ or $10^6$ suggest the reader counted something else: $n$ with *all* or many primes, only twin-type pairs, or used a tiny tuple.
- A count of essentially $0$ means the reader counted $n$ with all 50 entries prime.
- Spot check: for the tuple above, $n=1$ gives 29 primes.

**Interpretation (what distinguishes a good response)**

- Notices that the vast majority of odd $n$ qualify, and explains why. The window has length 246, about 13 average prime gaps at $10^8$, so a few primes are expected among the 50 entries ($\approx 100/\log n\approx 5$ for odd $n$).
- Recognises that this numerical abundance does not prove anything about "infinitely often." Heuristically the proportion of good $n$ tends to $0$ as $x\to\infty$, because the expected number of primes in the window $\to 0$. The content of Zhang–Maynard is that good $n$ never disappear.
- A strong answer also does one or more of the following:
  - contrasts with twin primes (a far smaller count up to $10^8$) or mentions the parity barrier;
  - shows the distribution of the number of primes per $n$;
  - shows the decline of the proportion with $x$;
  - gives a heuristic estimate like the reference's.

**Common weaknesses to comment on**

- Reporting a number with no method or no sanity check.
- Calling a non-admissible set (e.g. $\{0,2,4,\dots,98\}$) "small width" without addressing admissibility.
- Claiming the computation "verifies" bounded gaps or Maynard's theorem.
- Confusing "two primes in $n+H$" with "two consecutive primes at distance exactly $h_j-h_i$." It gives consecutive primes at distance *at most* $h_j-h_i$, which is all that is needed.

**Overall feedback levels**

- **Excellent:** admissible tuple checked, sound computation, a count consistent with the reference, and a correct interpretation that the abundance is a finite-range effect.
- **Adequate:** a correct computation with little interpretation, or a good interpretation with a count of uncertain provenance.
- **Needs work:** a non-admissible tuple, a count failing the plausibility checks, or conclusions that misread the computation as proof.
:::
::::
