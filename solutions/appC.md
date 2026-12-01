---
file: appC
---

:::: {.solution for="ex-C.1" status="draft"}
**Setup.** The reduced residues mod 8 are $1, 3, 5, 7$, so $\varphi(8) = 4$. By Lemma C.2 there are exactly four characters mod 8. Every character vanishes on the even integers, since these are exactly the integers sharing a factor with 8. It therefore remains to give each character's values on $1, 3, 5, 7$.

**The group is not cyclic.** Square each reduced residue:

$$
1^2 = 1,\qquad 3^2 = 9 \equiv 1,\qquad 5^2 = 25 \equiv 1,\qquad 7^2 = 49 \equiv 1 \pmod 8 .
$$

Every element of $(\mathbb{Z}/8\mathbb{Z})^{\times}$ has order $1$ or $2$. A cyclic group of order 4 needs an element of order 4, so the group is **not cyclic**. It is the Klein four-group $\mathbb{Z}/2 \times \mathbb{Z}/2$. Its multiplication table is determined by

$$
3\cdot 5 = 15 \equiv 7,\qquad 3 \cdot 7 = 21 \equiv 5,\qquad 5 \cdot 7 = 35 \equiv 3 \pmod 8 .
$$

**Possible values.** Let $\chi$ be a character mod 8 and $n$ odd. Complete multiplicativity and periodicity give

$$
\chi(n)^2 = \chi(n^2) = \chi(1) = 1,
$$

so $\chi(n) = \pm 1$. Also $\chi(7) = \chi(3)\chi(5)$. Hence $\chi$ is determined by the pair $(\chi(3), \chi(5)) \in \{\pm1\}^2$, and there are at most four characters.

**Each choice gives a character.** Choose $\chi(3) = \varepsilon$ and $\chi(5) = \delta$, with $\varepsilon, \delta \in \{\pm 1\}$. Put $\chi(1) = 1$ and $\chi(7) = \varepsilon\delta$. Extend $\chi$ to all integers by $\chi(n) = \chi(n \bmod 8)$ for odd $n$ and $\chi(n) = 0$ for even $n$.

* The products in the group are respected:
  * $\chi(3)\chi(5) = \varepsilon\delta = \chi(7)$;
  * $\chi(3)\chi(7) = \varepsilon^2\delta = \delta = \chi(5)$;
  * $\chi(5)\chi(7) = \varepsilon\delta^2 = \varepsilon = \chi(3)$;
  * the square of each residue is sent to $1 = \chi(1)$.
* If $m$ or $n$ is even, then $mn$ is even and both sides of $\chi(mn) = \chi(m)\chi(n)$ are $0$.
* So $\chi$ is completely multiplicative, has period 8, and vanishes exactly on the even integers.

This gives exactly four characters, in agreement with Lemma C.2:

| $n \bmod 8$ | $1$ | $3$ | $5$ | $7$ | (even $n$) |
| --- | --- | --- | --- | --- | --- |
| $\chi_{0}$ | $1$ | $1$ | $1$ | $1$ | $0$ |
| $\chi_{1}$ | $1$ | $-1$ | $1$ | $-1$ | $0$ |
| $\chi_{2}$ | $1$ | $1$ | $-1$ | $-1$ | $0$ |
| $\chi_{3}$ | $1$ | $-1$ | $-1$ | $1$ | $0$ |

All four characters are real, which is another way to see that the group is not cyclic. If it were cyclic with generator $g$, the character with $\chi(g) = i$ would take the non-real value $i$.

**Remarks (not required).**

* $\chi_{1}(n) = (-1)^{(n-1)/2}$ is the mod-4 character $\chi_4$ of Leibniz's series, viewed mod 8.
* $\chi_{3}(n) = 1$ exactly when $n \equiv \pm 1 \pmod 8$. This is the rule for when $2$ is a quadratic residue mod an odd prime $n$.
* $\chi_{2}(n) = 1$ exactly when $n \equiv 1, 3 \pmod 8$. This is the corresponding rule for $-2$.
* As a check, each row sums to $0$ except $\chi_0$, and any two distinct rows are orthogonal. For example, $\chi_1\chi_2$ has values $1,-1,-1,1$, which sum to $0$.

::: rubric
- **Essential content of a correct answer:**
  1. The reduced residues mod 8 are $1,3,5,7$, so $\varphi(8)=4$, and there are four characters.
  2. A correct table of the four characters on $1,3,5,7$, with all values $\pm 1$:
     - $(1,1,1,1)$
     - $(1,-1,1,-1)$
     - $(1,1,-1,-1)$
     - $(1,-1,-1,1)$
     
     Labels and row order are arbitrary. Any presentation that determines the same four functions is fine, for example via $\chi(3)$ and $\chi(5)$ together with $\chi(7)=\chi(3)\chi(5)$.
  3. The characters vanish on even integers. This may be stated once or shown in the table.
  4. The answer to the question: **not cyclic**, with a valid reason. Acceptable reasons:
     - every odd square is $\equiv 1 \pmod 8$, so there is no element of order 4;
     - the group is $\mathbb{Z}/2\times\mathbb{Z}/2$;
     - all characters are real, while a cyclic group of order 4 would have a character taking the value $i$.
- **Justification that the list is complete and correct.** Either of these suffices:
  - cite Lemma C.2's count of $\varphi(q)$ characters and check that the four listed functions are distinct characters;
  - argue directly that $\chi(n)^2=\chi(n^2)=1$, so $\chi(n) = \pm 1$, and $\chi$ is determined by $\chi(3)$ and $\chi(5)$.
  
  A brief check of multiplicativity, such as $\chi(7)=\chi(3)\chi(5)$, is expected but need not be exhaustive.
- **Common mistakes:**
  - Claiming the group is cyclic, or copying the mod-5 pattern with values $\pm i$. This is a serious error; the answer is at most partly correct, and incorrect if the table is also wrong.
  - A row that violates $\chi(7)=\chi(3)\chi(5)$, or duplicate rows. A substantial error: the answer is partly correct at best.
  - Listing fewer or more than four characters. A substantial error.
  - Asserting "not cyclic" with no reason, or with an invalid one (e.g. "because 8 is not prime"; note that $(\mathbb{Z}/9\mathbb{Z})^\times$ is cyclic). A moderate deduction.
  - Omitting the zero values at even $n$. A minor deduction only.
  - Giving no justification that these are all the characters. A minor deduction if the table is correct.
- **Grading:**
  - **Correct:** the right four characters, a correct "not cyclic" with a valid reason, and at least a brief justification of completeness.
  - **Partly correct:** the table is right but the cyclicity answer is missing or unjustified. Or the cyclicity answer is right with a reason, but the table has one wrong row or entry.
  - **Incorrect:** claims the group is cyclic with complex-valued characters, or the table is substantially wrong.
- Optional identifications (with $\chi_4$, $(2/\cdot)$, $(-2/\cdot)$) and orthogonality checks are welcome but not required. Do not penalize their absence.
:::
::::

:::: {.solution for="ex-C.2" status="draft"}
**Setting and notation.** Let $G=(\mathbb{Z}/q\mathbb{Z})^{\times}$ and $N=\varphi(q)=|G|$. Assume $G$ is cyclic with generator $g$. Then $g^0,g^1,\dots,g^{N-1}$ are distinct modulo $q$ and run through all reduced residues. So every $n$ with $\gcd(n,q)=1$ satisfies $n\equiv g^{k}\pmod q$ for an exponent $k$ that is unique modulo $N$. Put $\omega=e^{2\pi i/N}$.

**Step 1: a character is determined by $\chi(g)$, which is an $N$-th root of unity.**
Let $\chi$ be a character mod $q$ (definition in §C.1).

- Since $\gcd(1,q)=1$, $\chi(1)\neq0$. Complete multiplicativity gives $\chi(1)=\chi(1\cdot1)=\chi(1)^2$, so $\chi(1)=1$.
- If $n\equiv g^{k}\pmod q$, periodicity and complete multiplicativity give $\chi(n)=\chi(g^k)=\chi(g)^k$.
- On integers not coprime to $q$, $\chi$ is $0$ by definition.

Hence $\chi$ is completely determined by the single value $\chi(g)$. Moreover $g^{N}\equiv1\pmod q$, so
$$
\chi(g)^N=\chi(g^N)=\chi(1)=1 .
$$
Thus $\chi(g)\in\{1,\omega,\dots,\omega^{N-1}\}$, and there are **at most $N$** characters.

**Step 2: every $N$-th root of unity occurs.**
Fix $j\in\{0,1,\dots,N-1\}$ and define
$$
\chi_j(n)=\begin{cases}\omega^{jk}, & \gcd(n,q)=1,\ n\equiv g^k \pmod q,\\[2pt] 0, & \gcd(n,q)>1.\end{cases}
$$

- *Well defined:* $k$ is determined modulo $N$, and $\omega^{jN}=1$, so $\omega^{jk}$ does not depend on the choice of $k$.
- *Periodic with period $q$:* both $\gcd(n,q)$ and the residue of $n$ mod $q$ depend only on $n \bmod q$.
- *Zero exactly on integers sharing a factor with $q$:* $\omega^{jk}\neq 0$.
- *Completely multiplicative:* suppose $n\equiv g^k$ and $m\equiv g^l$ are both coprime to $q$. Then $nm\equiv g^{k+l}$, so $\chi_j(nm)=\omega^{j(k+l)}=\chi_j(n)\chi_j(m)$. If $n$ or $m$ shares a factor with $q$, so does $nm$, and both sides are $0$.

So each $\chi_j$ is a character. Since $\chi_j(g)=\omega^j$, the characters $\chi_0,\dots,\chi_{N-1}$ are distinct. By Step 1 there are no others. Hence there are **exactly $N=\varphi(q)$ characters**, namely $\chi_0,\dots,\chi_{N-1}$, and $\chi_0$ is the principal character.

**Step 3: the orthogonality relation.** Let $\gcd(n,q)=1$, say $n\equiv g^\beta$.

*Case $\gcd(a,q)>1$.* Every $\chi(a)=0$, so the left side is $0$. Also $n\not\equiv a$, because $n$ is coprime to $q$ and $a$ is not. So the formula holds; the interesting case is $\gcd(a,q)=1$.

*Case $\gcd(a,q)=1$.* Write $a\equiv g^\alpha$. Every value $\chi_j(a)=\omega^{j\alpha}$ has modulus $1$, so $\overline{\chi_j(a)}=\omega^{-j\alpha}$. Therefore
$$
\sum_{\chi \bmod q}\overline{\chi(a)}\,\chi(n)=\sum_{j=0}^{N-1}\omega^{-j\alpha}\omega^{j\beta}=\sum_{j=0}^{N-1}z^{j},\qquad z=\omega^{\beta-\alpha}.
$$
Here Step 2 is essential: the sum over *all* characters is exactly the sum over $j=0,\dots,N-1$.

- **If $n\equiv a\pmod q$:** then $\beta\equiv\alpha\pmod N$, so $z=1$. The sum is $N$, and dividing by $\varphi(q)=N$ gives $1$.

- **If $n\not\equiv a\pmod q$:** then $\beta\not\equiv\alpha\pmod N$, since $g^\beta\equiv g^\alpha$ would force $n\equiv a$. Let $d=\gcd(\beta-\alpha,N)$ and $m=N/d$. Then:
  - $d<N$, so $m>1$;
  - $z=e^{2\pi i(\beta-\alpha)/N}=e^{2\pi i r/m}$ with $r=(\beta-\alpha)/d$ and $\gcd(r,m)=1$.

  So $z$ is a primitive $m$-th root of unity. Its powers $z^0,z^1,\dots,z^{m-1}$ are exactly the $m$ distinct $m$-th roots of unity, and $z^{j}$ depends only on $j \bmod m$. As $j$ runs over $0,\dots,N-1$, it covers each residue class mod $m$ exactly $d=N/m$ times. Hence
  $$
  \sum_{j=0}^{N-1}z^j=d\sum_{\zeta^m=1}\zeta=d\cdot 0=0,
  $$
  using the given fact that the $m$-th roots of unity sum to $0$ for $m>1$.

  (Equivalently, as a geometric series: $z\neq1$ and $z^N=1$, so $\sum_{j=0}^{N-1}z^j=(z^N-1)/(z-1)=0$.)

Dividing by $\varphi(q)$ gives
$$
\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\,\chi(n)=\begin{cases}1,& n\equiv a\pmod q,\\ 0,&\text{otherwise,}\end{cases}
$$
which proves Lemma C.2 when $(\mathbb{Z}/q\mathbb{Z})^\times$ is cyclic. $\blacksquare$

*Check against the text:* for $q=5$, $g=2$, $N=4$, the characters $\chi_j(2)=i^j$ are exactly the table in §C.1. For example, with $a=1$ and $n=4\equiv 2^2$, the sum is $1+(-1)+1+(-1)=0$, as predicted.

::: rubric
**Essential components** (a complete answer contains all of these, in some form):

1. **Reduction to the generator.** Fix a generator $g$ of order $N=\varphi(q)$, and write each reduced residue as $g^k$ with $k$ unique mod $N$. Show $\chi(n)=\chi(g)^k$, so $\chi$ is determined by $\chi(g)$. This includes $\chi(1)=1$, or an equivalent justification.
2. **Upper bound.** $\chi(g)^N=\chi(1)=1$, so $\chi(g)$ is an $N$-th root of unity and there are at most $N$ characters.
3. **Existence.** For each $N$-th root of unity $\zeta$, the rule $g^k\mapsto\zeta^k$ (and $0$ off the reduced residues) defines a character. The answer must check that it is well defined (independent of $k$ mod $N$) and completely multiplicative, including when a factor is not coprime to $q$. Distinct $\zeta$ give distinct characters. Hence exactly $N$ characters.
4. **Computing the sum.** Use $|\chi(a)|=1$, so $\overline{\chi(a)}=\chi(a)^{-1}$, to reduce the sum to $\sum_{j=0}^{N-1}z^j$ with $z=\omega^{\beta-\alpha}$. This relies on the explicit list of *all* characters from step 3.
5. **Case $n\equiv a$.** All terms equal 1, the sum is $N$, and dividing gives 1.
6. **Case $n\not\equiv a$.** Show $z\neq1$ is a root of unity and the sum is 0. Either:
   - show $z$ is a primitive $m$-th root with $m>1$ and that the sum is $(N/m)$ times the sum of all $m$-th roots; or
   - use the geometric series $(z^N-1)/(z-1)$.

**Acceptable alternatives**

- The geometric-series argument in place of the roots-of-unity fact is fully acceptable, even though the exercise suggests the latter.
- Indexing characters as $\chi_j(g^k)=e^{2\pi ijk/N}$ from the start is fine, provided it is shown that these are all the characters.
- Treating the case $\gcd(a,q)>1$ is optional. The intended reading has $a$ coprime to $q$. Do not penalize omission; give credit if handled.
- A group-theoretic phrasing (characters $=\operatorname{Hom}(C_N,\mathbb{C}^\times)\cong C_N$) is fine if steps 2–3 are actually justified, not merely asserted.

**Common mistakes and their cost**

- *Claiming the sum equals "the sum of all $N$-th roots of unity" when $n\not\equiv a$.* This is true only when $z$ is primitive, which fails, e.g., when $\beta-\alpha$ shares a factor with $N$. It is a genuine gap: moderate deduction, partly correct unless otherwise excellent and the gap is minor in context.
- *Proving only the upper bound* "at most $\varphi(q)$" (or only existence). Count is incomplete: partly correct.
- *Not checking well-definedness or multiplicativity* of the constructed characters. Minor to moderate deduction.
- *Using $\overline{\chi(a)}=1/\chi(a)$ without noting the values have modulus 1.* Minor deduction. Citing §C.1's remark that values are roots of unity is enough.
- *Proving the dual relation $\sum_{n \bmod q}\chi(n)=0$ for $\chi\ne\chi_0$ instead of the sum over characters.* This is a different statement (closer to Ex. C.3): incorrect for the orthogonality part, though the counting part may earn partial credit.
- *Assuming the group is cyclic for all $q$*, or proving it, is unnecessary. Not penalized unless false claims are made, e.g. "$(\mathbb{Z}/8\mathbb{Z})^\times$ is cyclic", which is a minor deduction.

**Verdicts**

- **Correct:** all six components present, with the $n\not\equiv a$ case justified rigorously by either method. Small omissions such as $\chi(1)=1$ are fine.
- **Partly correct:** orthogonality computed correctly but the count incomplete (missing existence or the upper bound); or the count done but the vanishing case has the primitivity gap; or several verification steps missing.
- **Incorrect:** the wrong relation is proved; or the argument is circular (assuming orthogonality); or the vanishing case is asserted without any argument; or the count of characters is wrong.
:::
::::

:::: {.solution for="ex-C.3" status="draft"}
**Claim.** Let $\chi$ be a Dirichlet character mod $q$ with $\chi \ne \chi_0$. Then for every integer $N$,
$$
\sum_{n=N+1}^{N+q}\chi(n) = 0 .
$$

**Step 1: reduce to one full period.** The integers $N+1, N+2, \dots, N+q$ are $q$ consecutive integers, so they fall into the $q$ residue classes mod $q$, one in each class. Since $\chi$ has period $q$ (§C.1), $\chi(n)$ depends only on $n \bmod q$. Therefore
$$
\sum_{n=N+1}^{N+q}\chi(n) = \sum_{r=1}^{q}\chi(r) =: S ,
$$
and $S$ does not depend on $N$. By definition $\chi(r) = 0$ when $\gcd(r,q) > 1$, so
$$
S = \sum_{\substack{1 \le r \le q \\ \gcd(r,q)=1}} \chi(r),
$$
which is the sum of $\chi$ over the reduced residues mod $q$.

**Step 2: find a reduced residue where $\chi$ is not $1$.** The principal character $\chi_0$ is $1$ on integers coprime to $q$. Like every character, it is $0$ on integers sharing a factor with $q$. Every character mod $q$ vanishes on exactly those integers, so $\chi$ and $\chi_0$ agree there. Since $\chi \ne \chi_0$, they must differ at some $b$ with $\gcd(b,q) = 1$. That is, $\chi(b) \ne 1$.

**Step 3: the shifting trick.** Because $\gcd(b,q)=1$, $b$ is invertible mod $q$. So the map $r \mapsto br \bmod q$ is a bijection of the set of reduced residues mod $q$ onto itself. It is injective because $br \equiv br' \pmod q$ implies $r \equiv r' \pmod q$, and a map from a finite set to itself that is injective is a bijection. Re-indexing the sum $S$ by this bijection, and using periodicity and complete multiplicativity,
$$
S = \sum_{\gcd(r,q)=1}\chi(br) = \sum_{\gcd(r,q)=1}\chi(b)\chi(r) = \chi(b)\,S .
$$
Hence $(1-\chi(b))\,S = 0$. Since $\chi(b) \ne 1$, it follows that $S = 0$. $\blacksquare$

**Check with the table of §C.1 ($q=5$).**

- For $\chi_1$: $\chi_1(1)+\chi_1(2)+\chi_1(3)+\chi_1(4) = 1 + i - i - 1 = 0$, and $\chi_1(5) = 0$.
- For $\chi_2$: $1 - 1 - 1 + 1 = 0$.
- For $\chi_0$: the sum is $4 = \varphi(5) \ne 0$, which shows the hypothesis $\chi \ne \chi_0$ is needed.

In general, for $\chi_0$ the period sum is $\varphi(q)$.

**Alternative argument (also fine).** The values of $\chi$ on reduced residues form the image of a homomorphism $(\mathbb{Z}/q\mathbb{Z})^\times \to \mathbb{C}^\times$. This image is a finite subgroup of $\mathbb{C}^\times$, hence equal to the group of $m$-th roots of unity for some $m$. We have $m > 1$ because $\chi \ne \chi_0$. Each value in the image is taken exactly $\varphi(q)/m$ times, once for each element of a coset of the kernel. So
$$
S = \frac{\varphi(q)}{m}\sum_{\zeta^m=1}\zeta = 0 ,
$$
using the fact (quoted in Exercise C.2) that the $m$-th roots of unity sum to $0$ for $m>1$.

**Remark (consequence used in §C.2).** Combining with Step 1, the partial sums $A(x)=\sum_{n\le x}\chi(n)$ satisfy $|A(x)| \le \varphi(q)$. To see this, write $x$ as a whole number of full periods plus fewer than $q$ leftover terms. The full periods contribute $0$, and each leftover term has absolute value at most $1$, being nonzero only on reduced residues. This bound on partial sums is what Cahen's formula (Theorem 11.4) needs to give convergence of $L(s,\chi)$ for $\sigma>0$.

Note on terminology: §C.2 calls this fact "orthogonality". It is the dual relation (a sum over $n$ for fixed $\chi$), not the relation stated in Lemma C.2, which is a sum over $\chi$ for fixed $n$. The exercise supplies exactly this dual relation.

::: rubric
**Essential elements of a correct answer**

1. **Reduction to a complete period.** The answer must observe that $q$ consecutive integers represent each residue class mod $q$ exactly once. By periodicity, the sum therefore equals $S=\sum_{r \bmod q}\chi(r)$, independent of the starting point. Merely saying "by periodicity it suffices to take $1,\dots,q$" is acceptable.
2. **Existence of $b$ with $\gcd(b,q)=1$ and $\chi(b)\ne 1$.** The answer must derive this from $\chi\ne\chi_0$. Full rigor notes that both characters vanish off the reduced residues, so they must differ at a reduced residue. A brief "since $\chi\ne\chi_0$, pick $b$ coprime to $q$ with $\chi(b)\neq1$" is acceptable.
3. **The key idea.** One of:
   - multiplication by $b$ permutes the reduced residues mod $q$, giving $S=\chi(b)S$ and hence $S=0$; or
   - an equivalent argument.

   The bijectivity of $r\mapsto br$ should be justified or at least stated, for example "$b$ is invertible mod $q$".
4. **Conclusion** $S=0$, using $\chi(b)\ne1$.

**Acceptable alternatives**

- Image-of-homomorphism argument: the image is the group of $m$-th roots of unity with $m>1$, each value is attained equally often via kernel cosets, and the roots of unity sum to $0$.
- Using a decomposition of $(\mathbb{Z}/q\mathbb{Z})^\times$ into cyclic factors with full justification.
- Citing the second orthogonality relation $\sum_{n \bmod q}\chi(n)=0$ for $\chi\ne\chi_0$ is acceptable **only if** the answer proves it; otherwise see the mistakes below.

**Common mistakes and their cost**

- **Assuming $(\mathbb{Z}/q\mathbb{Z})^\times$ is cyclic.** For example: take a generator $g$, so the values are $\chi(g)^k$, and sum a geometric series. This fails for $q=8$, as Exercise C.1 shows. If the argument is otherwise correct, grade as partly correct (major gap).
- **Citing Lemma C.2 directly.** That lemma sums over characters for fixed $n$, not over $n$ for fixed $\chi$. Using it as if it were the required statement, or citing "orthogonality" without proof, is circular or a misapplication. Grade as incorrect, or partly correct if the reduction to one period (item 1) is done properly.
- **Not using $\chi\ne\chi_0$, or using it vaguely.** For example, "some value isn't 1" without placing it at a coprime argument. This is a minor gap if the rest is right.
- **Omitting why $r\mapsto br$ is a bijection** on the reduced residues. Minor gap.
- **Treating only the special case $q=5$ or another specific modulus** by checking tables. Incorrect as a proof, though a correct check can be noted.
- **Forgetting non-coprime residues** in a way that makes the argument wrong. For example, applying the shift $r\mapsto br$ to all residues while claiming $\chi(r)\neq0$ for all of them. A small gap if harmless: shifting all residues mod $q$ by $b$ is also a bijection, so it is fine if done correctly.

**Verdicts**

- **Correct:** items 1–4 present, with the shift (or equivalent) argument valid for arbitrary $q$. Minor omissions of routine justifications are allowed.
- **Partly correct:** right idea but with one substantive gap, such as assuming cyclicity, an unproved citation of the dual orthogonality relation, or a missing reduction from arbitrary consecutive blocks to $1,\dots,q$.
- **Incorrect:** no valid mechanism showing the period sum vanishes, a circular argument, or only numerical checks.
:::
::::

:::: {.solution for="ex-C.4" status="draft"}
Throughout, $\chi$ is a real-valued Dirichlet character mod $q$, possibly the principal one, and $n \ge 1$. We write

$$
c(n) = \sum_{d \mid n} \chi(d).
$$

**Step 1: the values of $\chi$.**

- Since $\chi$ is completely multiplicative and not identically zero (it is non-zero on integers coprime to $q$), we have $\chi(1) = \chi(1)^2$ with $\chi(1) \ne 0$. Hence $\chi(1) = 1$.
- If $\gcd(n, q) > 1$ then $\chi(n) = 0$.
- If $\gcd(n, q) = 1$ then $\chi(n)$ is a root of unity (§C.1). The only real roots of unity are $\pm 1$.

So for every prime $p$, $\chi(p) \in \{0, 1, -1\}$.

**Step 2: $c$ is multiplicative.**

Clearly $c(1) = \chi(1) = 1$.

Let $\gcd(m, n) = 1$. Every divisor $d$ of $mn$ can be written uniquely as $d = d_1 d_2$ with $d_1 \mid m$ and $d_2 \mid n$, namely $d_1 = \gcd(d, m)$ and $d_2 = \gcd(d, n)$. Conversely, every such product is a divisor of $mn$. Since $\chi$ is (completely) multiplicative, $\chi(d_1 d_2) = \chi(d_1)\chi(d_2)$. Therefore

$$
c(mn) = \sum_{d_1 \mid m}\sum_{d_2 \mid n}\chi(d_1)\chi(d_2) = c(m)\,c(n).
$$

Factor $n = \prod_{i} p_i^{k_i}$ into distinct primes. Then

$$
c(n) = \prod_i c(p_i^{k_i}).
$$

Note that $c$ is multiplicative but in general not *completely* multiplicative; see Step 3.

**Step 3: prime powers.**

The divisors of $p^k$ are $1, p, \dots, p^k$. Using $\chi(p^j) = \chi(p)^j$ for $j \ge 1$ and $\chi(1) = 1$,

$$
c(p^k) = 1 + \chi(p) + \chi(p)^2 + \cdots + \chi(p)^k .
$$

By Step 1 there are three cases:

- $\chi(p) = 0$ (that is, $p \mid q$): $c(p^k) = 1$.
- $\chi(p) = 1$: $c(p^k) = k + 1$.
- $\chi(p) = -1$: $c(p^k) = 1 - 1 + 1 - \cdots + (-1)^k$, which is $1$ if $k$ is even and $0$ if $k$ is odd.

In every case $c(p^k) \ge 0$. If $k$ is even, then $c(p^k) \ge 1$: the values are $1$, $k+1$ and $1$ respectively.

**Step 4: conclusion.**

By Step 2, $c(n)$ is a product of factors $c(p_i^{k_i})$, each of which is $\ge 0$ by Step 3. Hence $c(n) \ge 0$ for all $n \ge 1$.

If $n = m^2$, every exponent $k_i = 2\,v_{p_i}(m)$ is even. So each factor is $\ge 1$, and therefore $c(n) \ge 1$. The empty product, $n = 1$, gives $c(1) = 1$. $\blacksquare$

**Check with $\chi_2$ mod 5** (values $1, -1, -1, 1$ on the classes $1, 2, 3, 4$):

| $n$ | Computation | $c(n)$ |
| --- | --- | --- |
| $2$ | $1 + \chi_2(2) = 1 - 1$ | $0$ |
| $4$ | $1 - 1 + 1$ | $1$ |
| $5$ | $1 + 0$ | $1$ |
| $6$ | $c(2)\,c(3) = 0 \cdot 0$ | $0$ |
| $9$ | $1 - 1 + 1$ | $1$ |
| $25$ | $1 + 0 + 0$ | $1$ |

Note that $c(4) = 1 \ne c(2)^2 = 0$, which confirms that $c$ is not completely multiplicative.

*Equivalent route.* For $\sigma > 1$ one may instead expand

$$
\zeta(s)L(s,\chi) = \prod_p (1 - p^{-s})^{-1}(1 - \chi(p)p^{-s})^{-1}.
$$

The coefficient of $p^{-ks}$ in the $p$-factor is $\sum_{j=0}^{k}\chi(p)^j$. Uniqueness of Dirichlet series coefficients then identifies $c(n)$ as the product of these coefficients. This is the same computation as Steps 2–3.

::: rubric
**Essential elements of a correct answer**

1. **Values of $\chi$ at primes.** The answer shows that $\chi(p) \in \{0, 1, -1\}$ for primes $p$. The reasons are:
   - $\chi$ is $0$ on integers not coprime to $q$;
   - otherwise its value is a root of unity;
   - the only real roots of unity are $\pm 1$.

   The answer should also use, or note, $\chi(1) = 1$.
2. **Multiplicativity of $c$.** The answer shows that $c(mn) = c(m)c(n)$ for coprime $m, n$, and reduces $c(n)$ to the product of $c(p^k)$ over prime powers.
   - The cleanest justification is the bijection between divisors of $mn$ and pairs $(d_1, d_2)$ with $d_1 \mid m$, $d_2 \mid n$.
   - Since the chapter text asserts that "$c$ is multiplicative", an answer that cites this without proof should lose only a small amount.
3. **Prime powers.** The answer gives the formula $c(p^k) = \sum_{j=0}^{k}\chi(p)^j$ and evaluates it in all three cases: $1$, $k+1$, and ($1$ or $0$ by parity of $k$).
4. **Non-negativity.** The answer concludes that $c(n) \ge 0$ as a product of non-negative factors.
5. **Squares.** The answer notes that for $n = m^2$ all exponents are even, so every factor is $\ge 1$ and hence $c(n) \ge 1$.

**Acceptable alternatives**

- Expanding the Euler product of $\zeta(s)L(s,\chi)$ and reading off coefficients. This requires a word on why the coefficients equal $c(n)$, via the product formula or uniqueness of coefficients.
- A direct argument via the factorisation of $n$ without naming "multiplicativity", provided it correctly rewrites $\sum_{d \mid n}\chi(d)$ as $\prod_i \sum_{j=0}^{k_i}\chi(p_i)^j$.
- Handling $\chi_0$ separately, or excluding it. The exercise concerns real $\chi$ and the argument covers $\chi_0$ too. Either choice is fine.

**Common mistakes and their cost**

- **Omitting the case $\chi(p) = 0$** (primes dividing $q$): minor. The result is unchanged, but the case analysis is incomplete.
- **Claiming $c$ is completely multiplicative, or using $c(p^k) = c(p)^k$:** serious. This is false; for example $\chi_2$ mod 5 gives $c(4) = 1$ but $c(2)^2 = 0$. It usually leads to wrong prime-power values.
- **Using the geometric-series formula $(1 - \chi(p)^{k+1})/(1 - \chi(p))$ without treating $\chi(p) = 1$ separately:** minor gap.
- **Concluding $c(m^2) \ge 1$ from non-negativity alone:** serious gap. Showing every factor is $\ge 1$ is the point of the second claim.
- **Asserting $\chi(p) = \pm 1$ for all $p$ without justification, or mis-justifying it** (e.g. "$\chi$ is real so $|\chi| = 1$"): minor to moderate.
- **Checking only examples numerically:** incorrect as a proof.

**Verdicts**

- **Correct:** items 1–5 are all present, or an equivalent alternative is given, with at most a minor gap.
- **Partly correct:** the prime-power analysis and non-negativity are right, but the squares part is missing or flawed. Also partly correct: the overall structure is right but multiplicativity is misused (e.g. treated as complete multiplicativity), or a case is mishandled in a way that affects a conclusion.
- **Incorrect:** no reduction to prime powers, a wrong evaluation of $c(p^k)$, or a purely numerical or heuristic argument.
:::
::::

:::: {.solution for="ex-C.5" status="draft"}
**What is being computed.** The real character mod 5 is $\chi_2$, with values $1,-1,-1,1,0$ on $n\equiv 1,2,3,4,0 \pmod 5$ (table in §C.1). Since $\chi_2\neq\chi_0$, the series

$$
L(1,\chi_2)=1-\tfrac12-\tfrac13+\tfrac14+\tfrac16-\tfrac17-\tfrac18+\tfrac19+\tfrac1{11}-\cdots
$$

converges (§C.2, via @thm-11.4). The convergence is conditional and slow.

**Step 1: do not use raw partial sums.** The partial sums $S_N=\sum_{n\le N}\chi_2(n)/n$ swing by about $1/N$ within each period of 5. For example:

- $S_{20}=0.42942$
- $S_{21}=0.47704$
- $S_{22}=0.43159$
- $S_{23}=0.38811$
- $S_{24}=S_{25}=0.42977$

Stopping at an arbitrary $N$ gives only about $1/N$ accuracy. The fix is to sum whole periods.

**Step 2: group by periods.** Put

$$
b_k=\frac1{5k+1}-\frac1{5k+2}-\frac1{5k+3}+\frac1{5k+4}.
$$

Pair the outer and inner terms:

$$
\frac1{5k+1}+\frac1{5k+4}=\frac{10k+5}{(5k+1)(5k+4)},\qquad \frac1{5k+2}+\frac1{5k+3}=\frac{10k+5}{(5k+2)(5k+3)}.
$$

Since $(5k+2)(5k+3)-(5k+1)(5k+4)=2$, this gives

$$
b_k=\frac{2(10k+5)}{(5k+1)(5k+2)(5k+3)(5k+4)}=\frac{4m}{(m^2-\frac94)(m^2-\frac14)},\qquad m=5k+\tfrac52 .
$$

So $b_k>0$ and $b_k\approx 4/m^3$. The grouped series converges like $\sum k^{-3}$, and $S_{5K}=\sum_{k<K}b_k$.

A useful by-product: every $b_k>0$, so $L(1,\chi_2)>b_0=5/12>0$. This is @thm-C.3 for this character, with no Landau argument needed.

**Step 3: numbers.** Exact block values:

- $b_0=5/12$
- $b_1=30/3024$
- $b_2=50/24024$
- $b_3=70/93024$
- $b_4=90/255024$

| $K$ | $N=5K$ | $S_N$ | $L(1,\chi_2)-S_N$ | tail estimate $0.016/K^2$ |
|---|---|---|---|---|
| 1 | 5 | 0.4166667 | 0.0137423 | 0.0160 |
| 2 | 10 | 0.4265873 | 0.0038216 | 0.0040 |
| 3 | 15 | 0.4286686 | 0.0017404 | 0.00178 |
| 4 | 20 | 0.4294210 | 0.0009879 | 0.00100 |
| 5 | 25 | 0.4297740 | 0.0006350 | 0.00064 |

The tail estimate comes from

$$
\sum_{k\ge K}\frac{4}{(5k+\frac52)^3}\approx\int_{K-1/2}^\infty\frac{4\,dx}{(5x+\frac52)^3}=\frac{2}{125K^2}=\frac{0.4}{N^2}.
$$

Adding this correction to $S_{25}$ gives $0.429774+0.00064=0.430414$. Taking more terms, $S_{1000}$ is about $4\times10^{-7}$ below the limit and $S_{10^4}$ about $4\times10^{-9}$ below. A computer sum of the grouped series, or Richardson extrapolation, gives

$$
L(1,\chi_2)=0.4304089410\ldots
$$

**Step 4: the comparison.** We have $\log\frac{1+\sqrt5}{2}=0.4812118251$ and $2/\sqrt5=0.8944271910$. Their product is

$$
\frac{2\log\frac{1+\sqrt5}2}{\sqrt5}=0.4304089410\ldots,
$$

which agrees with the numerical value to every digit computed.

This is the class number formula $L(1,\chi)=2h\log\varepsilon/\sqrt D$ for the real quadratic field $\mathbb{Q}(\sqrt5)$. Here $D=5$, the class number is $h=1$, and the fundamental unit is $\varepsilon=\frac{1+\sqrt5}2$ (@app-A).

**Step 5 (optional, for a strong answer): exact proof by calculus.** For $0\le x<1$, summing whole periods,

$$
\sum_{n=1}^{5K}\chi_2(n)x^{n-1}=(1-x-x^2+x^3)\frac{1-x^{5K}}{1-x^5}=g(x)\,(1-x^{5K}),
\qquad g(x)=\frac{1-x^2}{1+x+x^2+x^3+x^4}.
$$

The second form of $g$ uses $1-x-x^2+x^3=(1-x)^2(1+x)$. Integrating over $[0,1]$ gives

$$
S_{5K}=\int_0^1 g-\int_0^1 g\,x^{5K}.
$$

Since $0\le g\le1$, the last integral lies in $[0,1/(5K+1)]$, so $L(1,\chi_2)=\int_0^1g$.

Next, factor $1+x+\cdots+x^4=(x^2+\varphi x+1)(x^2-\varphi^{-1}x+1)$ with $\varphi=\frac{1+\sqrt5}2$. Partial fractions give

$$
g(x)=\frac1{\sqrt5}\left[\frac{2x+\varphi}{x^2+\varphi x+1}-\frac{2x-\varphi^{-1}}{x^2-\varphi^{-1}x+1}\right].
$$

The arctangent terms cancel exactly. Hence

$$
\int_0^1g=\frac1{\sqrt5}\log\frac{2+\varphi}{2-\varphi^{-1}}=\frac1{\sqrt5}\log\frac{5+\sqrt5}{5-\sqrt5}=\frac1{\sqrt5}\log\varphi^2=\frac{2\log\varphi}{\sqrt5}.
$$

So the agreement is an identity, not a coincidence. As a check, Simpson's rule with $h=1/4$ on $\int_0^1 g$ already gives $0.43026$.

::: rubric
- **Essential content (needed for "correct"):**
  - Correct values of $\chi_2$: $+1$ on $n\equiv1,4$, $-1$ on $n\equiv2,3$, $0$ on multiples of 5.
  - A numerical value of $L(1,\chi_2)$ accurate to at least 4 significant figures ($0.4304$), obtained by a stated method. Acceptable methods: grouped or periodic partial sums with an error estimate; averaging; extrapolation; software summing many terms; the integral $\int_0^1 (1-x^2)/(1+x+x^2+x^3+x^4)\,dx$; or a digamma formula evaluated by software.
  - Correct evaluation of $2\log\frac{1+\sqrt5}{2}/\sqrt5\approx0.430409$.
  - An explicit statement that the two values agree, to the stated precision.
- **Marks of a strong answer (not required):**
  - Notices that raw partial sums oscillate with size about $1/N$, and sums over full periods of 5.
  - Gives an error estimate of order $N^{-2}$ for period sums. Any reasonable heuristic or bound is fine.
  - Observes $b_k>0$, hence $L(1,\chi_2)\ge5/12>0$, linking to Thm C.3.
  - Identifies $h=1$, $\varepsilon=\varphi$, $D=5$ in the class number formula.
  - Proves the identity exactly, by the integral and partial fractions or by any other valid route.
- **Common mistakes:**
  - Wrong character values, e.g. using $\chi_1$ or the mod-4 character. This makes the answer **incorrect**.
  - Truncating raw partial sums at an arbitrary $N$ and claiming more digits than the $\sim1/N$ error allows. If the value is still within about 1% and the comparison is made, grade **partly correct**. If spurious agreement or disagreement is claimed, grade **incorrect**.
  - Arithmetic slips in the closed form, e.g. using $\log_{10}$, or forgetting the factor 2 (giving $0.2152$). Grade **partly correct** if the series computation itself is sound.
  - Claiming the two values differ, when the difference is really truncation error. Grade **partly correct** at best.
- **Verdicts:**
  - **Correct:** all essential items, with agreement to at least 4 significant figures.
  - **Partly correct:** a sound method but only 2–3 figures, or a missing or flawed evaluation of one of the two sides.
  - **Incorrect:** wrong character, wrong series, or no meaningful numerical comparison.
:::
::::
