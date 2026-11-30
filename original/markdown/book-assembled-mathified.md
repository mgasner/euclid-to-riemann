# Preface {.unnumbered}

This book starts from three facts that a good student knows at the end of a first calculus course (that there are infinitely many primes, how to differentiate and integrate, and what the complex plane is) and ends with a complete proof of the Prime Number Theorem, a precise statement of the Riemann Hypothesis, and an explanation of why that hypothesis is the same as the statement that Gauss's 1792 guess about the primes is as accurate as it could possibly be.

The book is organized around a single question, asked in Chapter 3 and answered in stages: how many primes are there up to $x$? Euclid showed that the answer is not finite. Gauss guessed that it is about $\operatorname{li} (x)$. Chebyshev showed that it is of the right order of magnitude. Riemann showed that the question is controlled by the zeros of a function of a complex variable. Hadamard and de la Vallée Poussin proved Gauss right. And whether the error in his guess is as small as the data suggest is the Riemann Hypothesis, still open after more than a century and a half.

## What you need

Single-variable calculus, including improper integrals and Taylor series; complex numbers as points in the plane; and the habit of following a proof. Everything else, including all the complex analysis, Fourier analysis and real analysis that the book uses, is developed in the text. Chapter 4 reviews series carefully, and Part III is a short course in complex analysis aimed at exactly what Parts IV–VI need.

## How the book is organized

- **Part $I$, Counting Primes (Chapters 1–3)**, sets the question: Euclid's theorem and its descendants, sieves, and Gauss's guess.
- **Part II, Series and Products (Chapters 4–6)**, develops the elementary analytic tools: convergence, Euler's product, Mertens' theorems, and what sieves can and cannot do.
- **Part III, The Complex-Analysis Toolkit (Chapters 7–10)**: holomorphic functions, Cauchy's theorem, analytic continuation and the Gamma function.
- **Part IV, The Zeta Function (Chapters 11–12)**: Dirichlet series and the continuation of $\zeta$ across the line $\sigma  = 1$.
- **Part $V$, The Prime Number Theorem (Chapters 13–15)**: Chebyshev's bounds, the absence of zeros on $\sigma  = 1$, and Newman's proof.
- **Part VI, The Riemann Hypothesis (Chapters 16–22)**: the functional equation, the statement of the hypothesis, the explicit formula, its equivalents and consequences, counting zeros, and computing them.

A reader in a hurry to reach the Prime Number Theorem can read Chapters 1, 3, 4, 5, 7, 8 (§8.1–8.4), 12 (§12.1), 13, 14 and 15. A reader who wants the shortest correct statement of the Riemann Hypothesis needs only §7.1, §9.1–9.2 and §12.2.

## Exercises

Each chapter ends with exercises in three grades: **◦** routine checks of the text, **•** problems that need an idea, and **\symstar{}** explorations, often computational or historical, with no single right answer. Readers with a computer are strongly encouraged to try the \symstar{} problems: the subject was built on calculation, from Gauss's tables to the twelve trillion zeros checked today. Each chapter also ends with Computational Projects, which build cumulatively on the reference code of Appendix $K$: by the end of the book, a reader who does them has a small working toolkit for primes and the zeta function.

## Computations

Every numerical value in the book was computed for it, mostly in Python with the mpmath and sympy libraries, and can be reproduced. Where a value comes from the literature (records for $\pi (x)$, counts of verified zeros), the source is given in the Notes.

## Conventions

Throughout, $p$ denotes a prime and $\log$ the natural logarithm. A complex variable is written $s = \sigma  +$ it, with $\sigma  = \operatorname{Re}  s$ and $t = \operatorname{Im}  s$, following Riemann. We write $f(x) \sim  g(x)$ when $f(x)/g(x) \to  1$, $f(x) = O(g(x))$ when $|f(x)| \le  C g(x)$ for some constant $C$ and all large $x$, and $f(x) = o(g(x))$ when $f(x)/g(x) \to  0$.




```{=latex}
\part[Counting Primes]{Counting Primes\\[2.5em]\parbox{0.8\textwidth}{\normalfont\normalsize\itshape\raggedright Part I asks the question the whole book answers: how many primes are there up to x? Chapter 1 shows there are infinitely many and introduces the ideas that recur throughout, from unique factorization to primes in progressions and the patterns that fool us. Chapter 2 counts primes exactly, with sieves, and finds that exact counting cannot tell us how fast they grow. Chapter 3 presents Gauss's guess, $\operatorname{li}(x)$, the data that made it convincing, and the precise statement of the Prime Number Theorem that Parts II--V will prove.}}
```


# Chapter 1. Euclid and His Successors


The primes are the atoms of arithmetic: every whole number is built from them in exactly one way, and there is no end to them. This chapter proves both facts, the Fundamental Theorem of Arithmetic and Euclid's theorem, and then surveys what can be learned about primes with nothing more than ingenuity and the integers themselves.

The chapter has a second purpose. Almost every section ends with a pattern that holds for many small cases and then fails. Number theory is unusually rich in such traps, and the rest of this book, which builds an analytic machine to answer questions about primes, is motivated in large part by the need to replace guessing with proof.

**What you need.** Nothing beyond school algebra and the idea of a proof by contradiction. The ◦, • and \symstar{} grading of exercises is explained in the Preface: ◦ exercises check the text, • exercises need an idea, and \symstar{} exercises are open-ended or computational.

## 1.1 Primes, units and composites

We write $a | b$ ("a divides $b$") when $b = ac$ for some integer $c$. Every integer $n$ is divisible by ±1 and $\pm n$; the question is whether it has any other divisors.

**Definition 1.1.** An integer $p > 1$ is **prime** if its only positive divisors are 1 and $p$. An integer $n > 1$ that is not prime is **composite**: it can be written $n = ab$ with $1 < a$, $b < n$. The integers ±1, which divide everything, are **units**.

The primes below 100 are

$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47,\ 53,\ 59,\ 61,\ 67,\ 71,\ 73,\ 79,\ 83,\ 89,\ 97.
$$

There are 25 of them. The only even prime is 2, the only prime ending in 5 is 5, and after that the primes look, at first glance, scattered without pattern. Some composites are good at disguise: $91 = 7 \times  13$ and $221 = 13 \times  17$ are routinely mistaken for primes.

### Why 1 is not a prime

The ancient Greeks did not count 1 as a number at all: for Euclid a number was "a multitude composed of units," so the question did not arise. In later centuries usage varied. Several eighteenth- and nineteenth-century authors listed 1 among the primes, and D. N. Lehmer's *List of Prime Numbers from 1 to 10,006,721* (1914) still began with 1.

The modern convention is not a matter of taste. If 1 were prime, then $6 = 2 \times  3 = 1 \times  2 \times  3 = 1 \times  1 \times  2 \times  3$ would have infinitely many prime factorizations, and the central theorem of the next section would have to be stated with a tiresome exception. Definitions in mathematics are chosen so that theorems come out clean; this one is a good example.

### Every number has a prime factor

**Lemma 1.2.** Every integer $n > 1$ has at least one prime divisor. Moreover, if $n$ is composite, it has a prime divisor $p \le  \sqrt{n}$.

*Proof.* The set of divisors $d$ of $n$ with $d > 1$ is nonempty (it contains $n$), so it has a least element $p$. If $p$ were composite, $p = ab$ with $1 < a < p$, then a would be a smaller divisor of $n$ greater than 1, a contradiction. So $p$ is prime.

If $n$ is composite, write $n = ab$ with $1 < a \le  b$. Then $a^{2}  \le  ab = n$, so $a \le  \sqrt{n}$, and any prime factor of a is a prime factor of $n$ that is at most $\sqrt{n}$. $\blacksquare$

The proof uses the **well-ordering principle**: every nonempty set of positive integers has a least element. It is equivalent to mathematical induction and is used constantly in this chapter.

**Trial division.** Lemma 1.2 gives an algorithm: to test whether $n$ is prime, try dividing by each prime up to $\sqrt{n}$. To show 221 is composite we need only try 2, 3, 5, 7, 11, 13, and 13 succeeds. To show 211 is prime we try 2, 3, 5, 7, 11, 13 (since $17^{2}  = 289 > 211$) and all fail. For numbers with hundreds of digits this is hopeless, and modern primality tests use entirely different ideas (Notes, §1.9), but for hand computation it is the right tool.

## 1.2 The Fundamental Theorem of Arithmetic

Every integer greater than 1 is a product of primes in exactly one way, apart from the order of the factors. Existence is easy; uniqueness is the deep half, and it rests on a single lemma of Euclid's. Because the whole theory of the zeta function depends on uniqueness (it is the content of Euler's product in Chapter 5), we prove it carefully.

### Division with remainder

**Lemma 1.3 (Division algorithm).** For integers a and $b$ with $b > 0$, there are unique integers $q$ and $r$ with $a = qb + r$ and $0 \le  r < b$.

*Proof.* Among the non-negative integers of the form $a - kb (k$ an integer) there is a least one, by well-ordering; call it $r = a - qb$. If $r \ge  b$, then $r - b = a - (q + 1)b$ would be a smaller non-negative member, so $0 \le  r < b$. If $a = qb + r = q'b + r'$ with both remainders in $[0, b)$, then $b$ divides $r - r'$, which lies strictly between $-b$ and $b$, so $r = r'$ and $q = q'$. $\blacksquare$

### Greatest common divisors and Bézout's identity

The **greatest common divisor** $\gcd (a, b)$ of integers $a$, $b$, not both zero, is the largest integer dividing both. We call a and $b$ **coprime** if $\gcd (a, b) = 1$.

**Theorem 1.4 (Bézout's identity).** If a and $b$ are not both zero, there are integers $x$ and $y$ with $ax +$ by $= \gcd (a, b)$. In fact, $\gcd (a, b)$ is the smallest positive integer of the form $ax +$ by.

*Proof.* Let $d$ be the smallest positive integer of the form $ax +$ by (one exists, since $a^{2}  + b^{2}  > 0$ is of that form). Divide a by $d$: $a = qd + r$ with $0 \le  r < d$. Then $r = a - q(ax +$ by$) = a(1 - qx) + b(-qy$) is also of the form $ax +$ by, and $r < d$, so $r$ is not positive: $r = 0$. Hence $d | a$, and likewise $d | b$. Conversely any common divisor of a and $b$ divides $ax +$ by $= d$. So $d$ is the greatest common divisor. $\blacksquare$

The proof shows that $d$ exists without telling us how to find $x$ and $y$. **Euclid's algorithm** (*Elements* VII.1–2) does both. Repeatedly divide, replacing $(a, b)$ by $(b, r)$:

$$
\begin{aligned}
1071 &= 2 \cdot 462 + 147 \\
462 &= 3 \cdot 147 + 21 \\
147 &= 7 \cdot 21 + 0,
\end{aligned}
$$

so $\gcd (1071, 462) = 21$, the last nonzero remainder. Running the equations backward gives $21 = 462 - 3 \cdot  147 = 462 - 3(1071 - 2 \cdot  462) = 7 \cdot  462 - 3 \cdot  1071$. The algorithm is fast: the remainders at least halve every two steps, so the number of steps is at most about twice the number of binary digits of $b$. It is one of the oldest algorithms still in daily use, inside every implementation of RSA encryption.

### Euclid's lemma

**Lemma 1.5 (Euclid, *Elements* VII.30).** If a prime $p$ divides a product ab, then $p$ divides a or $p$ divides $b$.

*Proof.* Suppose $p$ does not divide a. The only positive divisors of $p$ are 1 and $p$, so $\gcd (p$, a$) = 1$, and by Bézout there are $x$, $y$ with $px + ay = 1$. Multiply by $b$: pbx + aby $= b$. Both terms on the left are divisible by $p$ (the second because $p | ab$), so $p | b$. $\blacksquare$

By induction, if $p$ divides a product $a_{1} a_{2} \cdots a_{k}$, then $p$ divides some $a_{i}$. The lemma is false for composite numbers, and the failure is instructive: 6 divides $4 \times  9 = 36$ but divides neither 4 nor 9. Primality is exactly what makes a number "indivisible" in this multiplicative sense.

### The theorem

**Theorem 1.6 (Fundamental Theorem of Arithmetic).** Every integer $n > 1$ can be written as a product of primes,

$$
n = p_1 p_2 \cdots p_k,
$$

and this factorization is unique apart from the order of the factors.

*Proof of existence.* By strong induction on $n$. If $n$ is prime we are done. Otherwise $n = ab$ with $1 < a$, $b < n$, and by the induction hypothesis a and $b$ are products of primes; concatenate the two products.

*Proof of uniqueness.* Suppose $p_{1} p_{2} \cdots p_{k}  = q_{1} q_{2} \cdots q_{l}$ are two factorizations of the same $n$ into primes. Then $p_{1}$ divides the product $q_{1} \cdots q_{l}$, so by Euclid's lemma it divides some $q_{j}$. Since $q_{j}$ is prime and $p_{1}  > 1$, $p_{1}  = q_{j}$. Cancel it from both sides and repeat (formally, induct on $k$). The factors are used up together, so $k = l$ and the lists agree up to order. $\blacksquare$

Grouping equal primes gives the **canonical factorization**

$$
n = p_1^{a_1}\, p_2^{a_2} \cdots p_r^{a_r}, \qquad p_1 < p_2 < \cdots < p_r,\quad a_i \ge 1.
$$

For example, $5040 = 2^{4}  \cdot  3^{2}  \cdot  5 \cdot  7$.

**History.** Euclid proved Lemma 1.5 and, in *Elements* IX.14, that a number which is the *least* common multiple of some primes is divisible by no other prime, which is close to uniqueness. The first explicit statement and proof of the theorem as we know it is due to Gauss, in §16 of the *Disquisitiones Arithmeticae* (1801). That it took two thousand years to state something so basic is a sign that, before Gauss, it was taken for granted.

### Why uniqueness is not automatic

Uniqueness can fail in number systems that look very much like the integers. Three examples:

- **Hilbert's numbers.** Consider only the numbers 1, 5, 9, 13, 17, 21, … that leave remainder 1 on division by 4. Products of such numbers stay in the set. Call a member "prime" if it is not a product of two smaller members. Then 9, 21 and 49 are all "prime" here, yet $441 = 9 \times  49 = 21 \times  21$. Existence of factorization survives; uniqueness does not. (Hilbert used this example in lectures.)
- **The even numbers.** In 2, 4, 6, 8, …, call an even number "prime" if it is not a product of two even numbers: these are 2, 6, 10, 14, …. Then $60 = 6 \times  10 = 2 \times  30$, two different factorizations.
- **$A$ ring of algebraic integers.** In the numbers $a + b\sqrt{-}5$ with $a$, $b$ integers,

$$
6 = 2 \cdot 3 = \left(1 + \sqrt{-5}\right)\left(1 - \sqrt{-5}\right),
$$

and one can show (Exercise 1.10) that none of these four factors can be broken down further. In 1847 Gabriel Lamé announced a proof of Fermat's Last Theorem to the Paris Academy. Joseph Liouville immediately pointed out that it assumed unique factorization in rings like these, and Ernst Kummer had already shown that it fails. Kummer's repair, the theory of ideal numbers, became one of the foundations of modern algebra.

In each example, what breaks is Euclid's lemma: in Hilbert's numbers, the "prime" 9 divides 21 × 21 but not 21. The lemma, and behind it the division algorithm, is what makes the ordinary integers special.

### Where Euclid's lemma holds

In any number system with the usual arithmetic, one can distinguish two notions that coincide for $\mathbb{Z}$: an element is **irreducible** if it cannot be factored except trivially, and **prime** if it satisfies Euclid's lemma ($p | ab$ implies $p | a$ or $p | b$). Every prime is irreducible (Exercise 1.32). The examples above are systems with irreducibles that are not prime, and in general **every irreducible is prime exactly when factorization is unique** (Exercise 1.33). Appendix A develops this further: the hierarchy of rings in which Euclid's lemma holds, Kummer and Dedekind's repair of unique factorization by ideals, and the zeta functions that encode it.

## 1.3 Euclid's theorem

**Theorem 1.7 (Euclid, *Elements* IX.20).** There are infinitely many primes.

*Proof.* Let $p_{1}$, $p_{2}$, …, $p_{n}$ be any finite list of primes, and put

$$
N = p_1 p_2 \cdots p_n + 1.
$$

By Lemma 1.2, $N$ has a prime divisor $q$. If $q$ were equal to some $p_{i}$, then $q$ would divide both $N$ and $p_{1} p_{2} \cdots p_{n}$, hence their difference, which is 1. No prime divides 1. So $q$ is a prime not in the list. Since every finite list of primes omits some prime, the primes are not finite in number. $\blacksquare$

### What Euclid actually wrote

Euclid's statement is *Prime numbers are more than any assigned multitude of prime numbers.* He never speaks of an infinite set, an idea Greek mathematics avoided; he shows instead that any given collection can be exceeded. His proof takes three primes $A$, $B$, $C$ as representative, forms the product plus one, and argues directly, not by contradiction: the new number is either prime itself, or it is measured by some prime $G$, and $G$ is none of $A$, $B$, $C$.

Many modern books present the argument as a proof by contradiction ("suppose there are only finitely many primes; multiply them all…"). That version is correct but adds an unnecessary layer, and it encourages a specific error discussed next. The direct form above is closer to Euclid and logically cleaner. (Hardy and Woodgold, "Prime simplicity," *Mathematical Intelligencer*, 2009, trace how the contradiction form spread.)

### Euclid numbers

Take the first $n$ primes and form $E_{n}  = p_{1} p_{2} \cdots p_{n}  + 1$, the $n$-th **Euclid number**. The product $p_{1} \cdots p_{n}$ is called the **primorial** and written $p_{n} \#$.

| $n$ | $p_{n}$ | $E_{n}  = p_{n} \# + 1$ | Factorization |
| --- | --- | --- | --- |
| 1 | 2 | 3 | prime |
| 2 | 3 | 7 | prime |
| 3 | 5 | 31 | prime |
| 4 | 7 | 211 | prime |
| 5 | 11 | 2,311 | prime |
| 6 | 13 | 30,031 | 59 × 509 |
| 7 | 17 | 510,511 | 19 × 97 × 277 |
| 8 | 19 | 9,699,691 | 347 × 27,953 |
| 9 | 23 | 223,092,871 | 317 × 703,763 |
| 10 | 29 | 6,469,693,231 | 331 × 571 × 34,231 |

The first five Euclid numbers are prime, and a reader who has seen only those might conclude that $E_{n}$ is always prime. It is not. **Euclid's proof never claims that $N$ is prime**; it claims only that $N$ has a prime factor outside the list, and 59, 509, 19, 97, 277, … all qualify. Whether infinitely many Euclid numbers are prime is unknown. Prime values have been found for $p_{n}  = 2$, 3, 5, 7, 11, 31, 379, 1019, 1021, 2657 and a few dozen larger primes, but they are rare.

### The Euclid–Mullin sequence

Euclid's proof can be run as a machine that produces primes. Start with 2. At each step, multiply all the primes found so far, add 1, and take the *smallest* prime factor of the result:

$$
2,\ 3,\ 7,\ 43,\ 13,\ 53,\ 5,\ 6221671,\ \ldots
$$

(For instance $2 \cdot  3 \cdot  7 \cdot  43 + 1 = 1807 = 13 \times  139$, so the fifth term is 13.) By the proof, no prime ever repeats. Albert Mullin asked in 1963 whether every prime eventually appears. Nobody knows. The terms grow so fast that only about fifty have been computed, and the sequence is a good example of how a completely explicit construction can resist analysis.

### How strong is Euclid's argument?

Euclid's proof is also quantitative. It shows that the $(n + 1)$-th prime is at most $p_{1} p_{2} \cdots p_{n}  + 1$, and from this one can prove by induction (Exercise 1.12) that

$$
p_n \le 2^{2^{n-1}} \quad \text{for all } n \ge 1.
$$

So there are at least $n$ primes below that bound, which translates into $\pi (x) \ge  \log _{2}  \log _{2}  x$, roughly. Here $\pi (x)$ denotes the number of primes up to $x$, the function at the center of this book (Chapter 3). The bound is absurdly weak: it promises at least 5 primes below 65,536, where there are in fact 6,542. Euclid's argument proves the primes never run out, but tells us almost nothing about how common they are. Measuring that is the job of Chapters 3 to 15.

## 1.4 Other proofs

Few theorems have been proved in as many ways as Euclid's. The proofs below are chosen because each introduces an idea that returns later in the book: coprimality, counting, topology and, at the end, analysis.

### Goldbach's proof via Fermat numbers (1730)

The **Fermat numbers** are

$$
F_n = 2^{2^n} + 1, \qquad n = 0, 1, 2, \ldots
$$

The first six are:

$$
F_0 = 3,\quad F_1 = 5,\quad F_2 = 17,\quad F_3 = 257,\quad F_4 = 65537,\quad F_5 = 4294967297.
$$

**Theorem 1.8 (Goldbach, in a letter to Euler).** Any two distinct Fermat numbers are coprime. Hence there are infinitely many primes.

*Proof.* We show by induction that $F_{0} F_{1} \cdots F_{n-1}  = F_{n}  - 2$. It holds for $n = 1$, since $3 = 5 - 2$. If it holds for $n$, then

$$
F_0 F_1 \cdots F_n = (F_n - 2)\,F_n = \left(2^{2^n} - 1\right)\left(2^{2^n} + 1\right) = 2^{2^{n+1}} - 1 = F_{n+1} - 2.
$$

Now if $m < n$ and a prime $p$ divides both $F_{m}$ and $F_{n}$, then $p$ divides $F_{n}  - F_{0} \cdots F_{n-1}  = 2$, so $p = 2$; but every Fermat number is odd. So distinct Fermat numbers share no prime factor. Choosing one prime factor of each $F_{n}$ gives infinitely many distinct primes. $\blacksquare$

The same proof works for any infinite sequence of pairwise coprime integers greater than 1. That is the real content: **infinitely many primes is equivalent to the existence of an infinite pairwise coprime sequence.**

### Erdős's counting proof (1938)

This proof gives a genuine lower bound for the number of primes, and it previews the sieve ideas of Chapter 2.

**Theorem 1.9.** For every $N \ge  1$, the number of primes up to $N$ is at least $(\log _{2}  N)/2$.

*Proof.* Every $n \le  N$ can be written $n = rs^{2}$ where $r$ is **squarefree** (not divisible by the square of any prime): let $s^{2}$ be the largest square dividing $n$. Suppose there are $k$ primes up to N. A squarefree $r \le  N$ is a product of a subset of those $k$ primes, so there are at most $2^{k}$ choices for $r$. And $s^{2}  \le  N$ gives at most $\sqrt{N}$ choices for $s$. Every one of the $N$ integers 1, …, $N$ arises from some pair $(r, s)$, so

$$
N \le 2^k \sqrt{N}, \qquad\text{hence}\qquad k \ge \tfrac12 \log_2 N.
$$

If there were only finitely many primes, $k$ would be bounded while $\log _{2}  N$ is not. $\blacksquare$

This is exponentially better than Euclid's $\log _{2}  \log _{2}  x$, though still far from the truth: at $N = 65{,}536$ it guarantees 8 primes. Erdős used the same idea to give a short proof that $\sum  1/p$ diverges (Exercise 1.15), a result we prove analytically in Chapter 5.

### Furstenberg's topological proof (1955)

Hillel Furstenberg published this as an undergraduate. Call a set of integers **open** if it is empty or is a union of arithmetic progressions {$a + bk$ : $k \in  \mathbb{Z}$} with $b \ge  1$. One checks that unions and finite intersections of open sets are open (Exercise 1.16), so this is a topology on $\mathbb{Z}$. Two features matter:

1. Every nonempty open set is infinite, since it contains a whole progression.
2. Each progression is also closed, since its complement is a union of the other $b - 1$ progressions with the same difference $b$.

Every integer except ±1 has a prime factor, so

$$
\mathbb{Z} \setminus \{-1, 1\} = \bigcup_{p \text{ prime}} p\mathbb{Z}.
$$

If there were finitely many primes, the right side would be a finite union of closed sets, hence closed, and its complement {−1, 1} would be open. But {−1, 1} is nonempty and finite, contradicting feature 1. $\blacksquare$

It is a delightful proof, and it has been pointed out that, unwound, it is Euclid's argument in topological clothing. It is included for fun, and as an early instance of the book's habit of looking at the primes through some other mathematical structure.

### Saidak's proof (2006)

For any $n > 1$, the integers $n$ and $n + 1$ are coprime, so $N_{1}  = n(n + 1)$ has at least two distinct prime factors. Then $N_{1}$ and $N_{1}  + 1$ are coprime, so $N_{2}  = N_{1} (N_{1}  + 1)$ has at least three, and so on: $N_{k}$ has at least $k + 1$ distinct prime factors. No contradiction is needed, and nothing is assumed about which primes exist.

### A preview: Euler's proof (1737)

Euler showed that

$$
\sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p} \frac{1}{1 - p^{-s}} \qquad (s > 1),
$$

an identity equivalent to the Fundamental Theorem of Arithmetic. As $s$ decreases to 1 the left side tends to infinity, because the harmonic series diverges; a finite product on the right could not. This proof is the seed of the entire book. Chapter 5 develops it fully, and every later chapter grows from it.

## 1.5 Primes in arithmetic progressions

Every odd prime leaves remainder 1 or 3 on division by 4. Are there infinitely many of each kind? Euclid's idea answers one case directly and the other with a little more work; the general question needs the analytic methods of this book.

### Congruences

We write $a \equiv  b \pmod{m}$, read "a is congruent to $b$ modulo $m$," when $m$ divides $a - b$. Congruences can be added and multiplied like equations: if $a \equiv  b$ and $c \equiv  d \pmod{m}$, then $a + c \equiv  b + d$ and $ac \equiv  bd \pmod{m}$. Gauss introduced the notation in the *Disquisitiones* (1801), and it turns statements about remainders into algebra.

### Primes of the form $4k + 3$

**Theorem 1.10.** There are infinitely many primes $p \equiv  3 \pmod{4}$.

*Proof.* Let $p_{1}$, …, $p_{n}$ be any finite list of primes congruent to $3 \mathbin{\mathrm{mod}}  4$, and put $N = 4p_{1} p_{2} \cdots p_{n}  - 1$. Then $N \equiv  3 \pmod{4}$ and $N$ is odd. A product of numbers that are all $\equiv  1 \pmod{4}$ is $\equiv  1 \pmod{4}$, so $N$ must have at least one prime factor $q \equiv  3 \pmod{4}$. If $q = p_{i}$, then $q$ divides $4p_{1} \cdots p_{n}  - N = 1$, impossible. So $q$ is a new prime of the form $4k + 3$. $\blacksquare$

The same argument with $N = 6p_{1} \cdots p_{n}  - 1$ shows there are infinitely many primes $\equiv  5 \pmod{6}$ (Exercise 1.18).

**Why this does not work for $4k + 1$.** Try $N = 4p_{1} \cdots p_{n}  + 1$ with each $p_{i}  \equiv  1 \pmod{4}$. Then $N \equiv  1 \pmod{4}$, but a number $\equiv  1 \pmod{4}$ can be a product of primes $\equiv  3 \pmod{4}$: $21 = 3 \times  7$. Nothing forces $N$ to have a prime factor of the form $4k + 1$. A different idea is needed.

### Primes of the form $4k + 1$

The idea is to use numbers of the form $n^{2}  + 1$, whose odd prime factors turn out to be $\equiv  1 \pmod{4}$. The tool is a theorem Fermat stated in 1640.

**Theorem 1.11 (Fermat's little theorem).** If $p$ is prime and $p$ does not divide $a$, then

$$
a^{p-1} \equiv 1 \pmod p.
$$

*Proof.* The numbers $a$, $2a$, $3a$, …, $(p - 1)$a are pairwise incongruent $\mathbin{\mathrm{mod}}  p$ (if $ia \equiv  ja$ then $p | (i - j)a$, so $p | i - j$ by Euclid's lemma, forcing $i = j$), and none is $\equiv  0$. So they are congruent, in some order, to 1, 2, …, $p - 1$. Multiplying,

$$
a^{p-1}\,(p-1)! \equiv (p-1)! \pmod p.
$$

Since $p$ does not divide $(p - 1)!$, we may cancel it (Euclid's lemma again). $\blacksquare$

**Lemma 1.12.** If an odd prime $p$ divides $n^{2}  + 1$, then $p \equiv  1 \pmod{4}$.

*Proof.* We have $n^{2}  \equiv  -1 \pmod{p}$, so $p$ does not divide $n$, and $n^{4}  \equiv  1 \pmod{p}$. Let $d$ be the smallest positive integer with $n^{d}  \equiv  1 \pmod{p}$. Dividing 4 by $d$ shows $d$ divides 4 (Exercise 1.19), and $d \ne  1$, 2 because $n^{2}  \equiv  -1 \not\equiv  1 (p$ is odd). So $d = 4$. By Fermat, $n^{p-1}  \equiv  1$, and the same division argument shows $d$ divides $p - 1$. So 4 divides $p - 1$. $\blacksquare$

**Theorem 1.13.** There are infinitely many primes $p \equiv  1 \pmod{4}$.

*Proof.* Given primes $p_{1}$, …, $p_{n}  \equiv  1 \pmod{4}$, let $N = (2p_{1} \cdots p_{n} )^{2}  + 1$. $N$ is odd, so all its prime factors are odd, and by Lemma 1.12 each is $\equiv  1 \pmod{4}$. None equals any $p_{i}$, since each $p_{i}$ divides $N - 1$. $\blacksquare$

### Dirichlet's theorem

The pattern of these results is captured by a single great theorem.

**Theorem 1.14 (Dirichlet, 1837).** If a and $q$ are coprime positive integers, there are infinitely many primes $p \equiv  a \pmod{q}$.

The coprimality condition is necessary: if $d = \gcd (a, q) > 1$, then every number $\equiv  a \pmod{q}$ is divisible by $d$, so at most one of them ($d$ itself) can be prime. Dirichlet's proof generalizes Euler's product by twisting it with periodic functions called *characters*, producing functions now called Dirichlet $L$-functions. It was the first major theorem proved by analysis about the primes, and it founded analytic number theory. We do not prove it in the main text, but the methods of Chapters 5, 11 and 13–15 are exactly the ones it needs, and §15.5 sketches how; Appendix $C$ gives a complete proof.

How far can Euclid-style proofs go? Ram Murty showed in 1988 that a "Euclidean" proof (one built from a polynomial whose prime divisors are controlled, as above) exists for the progression a $\mathbin{\mathrm{mod}}  q$ if and only if $a^{2}  \equiv  1 \pmod{q}$. So progressions like $2 \mathbin{\mathrm{mod}}  5$ are out of reach for these methods, and analysis is unavoidable.

### A race between residue classes

Dirichlet's theorem was later sharpened to show that the primes are *equally* distributed among the allowed residue classes: in the long run, half the odd primes are $\equiv  1 \pmod{4}$ and half are $\equiv  3 \pmod{4}$. But in the short run, the race looks lopsided:

| $x$ | Primes $\le  x$ that are $\equiv  1 \pmod{4}$ | Primes $\le  x$ that are $\equiv  3 \pmod{4}$ |
| --- | --- | --- |
| 100 | 11 | 13 |
| 1,000 | 80 | 87 |
| 10,000 | 609 | 619 |
| 26,860 | 1,472 | 1,472 |
| 26,861 | 1,473 | 1,472 |
| 100,000 | 4,783 | 4,808 |

Chebyshev noticed in 1853 that the $4k + 3$ team seems never to fall behind. It does not, until $x = 26{,}861$, a prime $\equiv  1 \pmod{4}$ which briefly puts the other team in front (Leech, 1957). Littlewood proved in 1914 that the lead changes hands infinitely often. Yet the bias is real in a precise sense: Rubinstein and Sarnak (1994) showed, assuming a generalized form of the Riemann Hypothesis, that the $4k + 3$ team leads for about 99.59% of all $x$, measured logarithmically. The explanation lies in the zeros of $L$-functions, the same objects whose study this book prepares.

![Computed for this book · sampled values of the lead for $x \le  30{,}000$, with the exact crossing at 26,861](fig1.pdf){width=95%}

## 1.6 Gaps and clusters

The primes have arbitrarily long gaps between them, and yet they also seem to cluster: pairs like 41 and 43 keep appearing as far as anyone has looked. Both phenomena can be stated with elementary words, and both lead quickly to questions that are still open.

### Arbitrarily long gaps

**Theorem 1.15.** For every $n \ge  2$ there are $n - 1$ consecutive composite numbers.

*Proof.* Consider $n! + 2$, $n! + 3$, …, $n! + n$. For $2 \le  k \le  n$, the number $k$ divides $n!$ and $k$, so it divides $n! + k$, and $n! + k > k$. Each of the $n - 1$ numbers is therefore composite. $\blacksquare$

The construction is wasteful: 5! + 2, …, 5! + 5 gives the run 122–125, but a run of five composites already occurs at 24–28. Writing $g_{n}  = p_{n+1}  - p_{n}$ for the $n$-th **prime gap**, the gaps that set a new record are:

| Gap | Between |
| --- | --- |
| 1 | 2 and 3 |
| 2 | 3 and 5 |
| 4 | 7 and 11 |
| 6 | 23 and 29 |
| 8 | 89 and 97 |
| 14 | 113 and 127 |
| 18 | 523 and 541 |
| 20 | 887 and 907 |
| 22 | 1,129 and 1,151 |
| 34 | 1,327 and 1,361 |
| 36 | 9,551 and 9,587 |
| 44 | 15,683 and 15,727 |
| 52 | 19,609 and 19,661 |
| 72 | 31,397 and 31,469 |
| 86 | 155,921 and 156,007 |

The record gaps grow, but slowly. Since the average gap near $x$ is about $\log  x$ (Chapter 3), a gap of 86 near 156,000, where $\log  x \approx  12$, is about seven times the average. Harald Cramér conjectured in 1936, from a probabilistic model, that gaps never exceed a constant times $(\log  p_{n} )^{2}$. This is open, and it is known that the simplest form of his model is not exactly right.

### Bertrand's postulate

Gaps can be long, but not *too* long relative to the size of the primes.

**Theorem 1.16 (Bertrand's postulate; Chebyshev, 1852).** For every $n \ge  1$ there is a prime $p$ with $n < p \le  2n$.

Joseph Bertrand checked it up to three million in 1845 and used it in work on permutation groups; Chebyshev proved it seven years later. We prove it in Chapter 13, using an idea of Erdős. A consequence is that $g_{n}  < p_{n}$ for every $n$. The Riemann Hypothesis would give much more: gaps of size at most about $\sqrt{p}_{n}  \log  p_{n}$ (Chapter 20).

### Twin primes

Primes $p$ and $p + 2$ that are both prime are **twin primes**:

$$
(3, 5),\ (5, 7),\ (11, 13),\ (17, 19),\ (29, 31),\ (41, 43),\ (59, 61),\ (71, 73),\ \ldots
$$

There are 35 twin pairs below 1,000. Whether there are infinitely many is the **twin prime conjecture**, one of the oldest open problems in mathematics. Three results frame it:

- **Brun (1919).** The sum of the reciprocals of the twin primes converges. So twin primes are much rarer than primes, even if infinitely many. Brun invented the first modern sieve to prove this (Chapter 6).
- **Zhang (2013).** Yitang Zhang proved that there is some gap size, at most 70,000,000, that occurs infinitely often among consecutive primes (Appendix $E$ explains the method). It was the first proof that bounded gaps occur infinitely often.
- **Maynard, Tao and Polymath (2013–2014).** James Maynard (and independently Terence Tao) simplified and strengthened the method, and a collaborative project lowered the bound to 246. Reaching 2 seems to require a genuinely new idea.

### Constellations, and a local obstruction

What about three primes in a row, $p$, $p + 2$, $p + 4$? This happens once, for 3, 5, 7, and never again: among any three numbers $p$, $p + 2$, $p + 4$, exactly one is divisible by 3 (Exercise 1.22). So that pattern is ruled out by $a$ *local* obstruction, a condition modulo a single small prime. In contrast $p$, $p + 2$, $p + 6$ has no such obstruction, and examples abound: (5, 7, 11), (11, 13, 17), (17, 19, 23), (41, 43, 47), ….

To make this precise, describe a pattern by a finite set of integer **offsets** $H =$ {$h_{1}$, $h_{2}$, …, $h_{k}$}, standing for the numbers $n + h_{1}$, $n + h_{2}$, …, $n + h_{k}$. Thus {0, 2} describes twin primes and {0, 2, 4} describes the triples above.

**Definition 1.17.** Let $q$ be a prime. The pattern $H$ has $a$ **local obstruction at $q$** if the offsets $h_{1}$, …, $h_{k}$ together cover every residue class modulo $q$. A pattern with no local obstruction at any prime is called **admissible**.

If $H$ is obstructed at $q$, then for every integer $n$, one of $n + h_{1}$, …, $n + h_{k}$ is divisible by $q$, because $n + h_{i}$ runs through all classes $\mathbin{\mathrm{mod}}  q$ as $i$ varies. Once $n$ is large enough that every $n + h_{i}$ exceeds $q$, that number is divisible by $q$ without being $q$ itself, so it is composite. An obstructed pattern can therefore be realized by primes only finitely often, and only when one of the numbers is $q$ itself, as 3 is in (3, 5, 7).

The word **local** reflects that the obstruction is visible in the integers modulo a single prime $q$, without any information about the size of $n$. Admissibility can be checked in finitely many steps: $k$ offsets cannot cover all $q$ classes when $q > k$, so only the primes $q \le  k$ need testing. For example:

- {0, 2, 4} is obstructed at 3, since 0, 2, 4 leave remainders 0, 2, 1.
- {0, 1} is obstructed at 2, since it covers both classes $\mathbin{\mathrm{mod}}  2$; only (2, 3) escapes.
- {0, 2} and {0, 2, 6} are admissible: $\mathbin{\mathrm{mod}}  2$ each misses the class 1, and {0, 2, 6} leaves remainders 0, 2, $0 \mathbin{\mathrm{mod}}  3$, missing 1.

Exercise 1.23 asks you to test more patterns this way.

Hardy and Littlewood conjectured in 1923 that every pattern without a local obstruction occurs infinitely often, and predicted *how* often. For twin primes their prediction is that the number of pairs up to $x$ is about

$$
2C_2 \frac{x}{(\log x)^2}, \qquad C_2 = \prod_{p > 2}\left(1 - \frac{1}{(p-1)^2}\right) \approx 0.6602,
$$

and this agrees impressively with every count ever made. Like Gauss's guess for $\pi (x)$ in Chapter 3, it is a heuristic that the theory has not yet caught up with.

### Primes in arithmetic progression

The five primes 5, 11, 17, 23, 29 form an arithmetic progression with common difference 6. Ben Green and Terence Tao proved in 2004 that the primes contain arithmetic progressions of every finite length. Their proof is an existence argument: it gives no practical way to find long examples. Computer searches have found progressions of 27 primes.

## 1.7 A gallery of failed patterns

Richard Guy called it the **Strong Law of Small Numbers**: there are not enough small numbers to meet the many demands made of them, so coincidences among small numbers are common and misleading. The primes are its favorite hunting ground. Each exhibit below is a pattern that held long enough to be believed.

**1. Euclid numbers.** $p_{1} p_{2} \cdots p_{n}  + 1$ is prime for $n = 1$, …, 5, and composite for $n = 6$: $30{,}031 = 59 \times  509$ (§1.3).

**2. Euler's polynomial.** In 1772 Euler noted that $n^{2}  + n + 41$ is prime for every $n = 0$, 1, 2, …, 39: the values 41, 43, 47, 53, 61, 71, … are forty primes in a row. At $n = 40$ the value is $1{,}681 = 41^{2}$, and at $n = 41$ it is 41 × 43. No nonconstant polynomial can take only prime values (Exercise 1.24). Euler's polynomial is nonetheless remarkable, for reasons connected to unique factorization in the ring of numbers $a + b(1 + \sqrt{-}163)/2$, a fact discovered only in the twentieth century.

**3. Fermat's conjecture.** Fermat believed that all the Fermat numbers $F_{n}$ of §1.4 are prime. $F_{0}$ through $F_{4}  (3, 5, 17, 257, 65{,}537)$ are. Euler showed in 1732 that

$$
F_5 = 2^{32} + 1 = 4{,}294{,}967{,}297 = 641 \times 6{,}700{,}417.
$$

Today every Fermat number from $F_{5}$ to $F_{32}$ is known to be composite, and no Fermat prime beyond $F_{4}$ has ever been found. The pattern did not merely fail once; it may never hold again. (Gauss showed in 1796 that a regular polygon with a Fermat prime number of sides, such as 17, can be constructed with ruler and compass; Wantzel proved in 1837 that for a prime number of sides, Fermat primes are the only ones that work.)

**4. Mersenne numbers.** If $2^{n}  - 1$ is prime, then $n$ must be prime (Exercise 1.25). The converse fails: $2^{2}  - 1$, $2^{3}  - 1$, $2^{5}  - 1$, $2^{7}  - 1$ are prime (3, 7, 31, 127), but $2^{11}  - 1 = 2{,}047 = 23 \times  89$. Marin Mersenne's 1644 list of exponents giving primes contained errors. One was 67. In 1903 Frank Nelson Cole walked to the blackboard at a meeting of the American Mathematical Society, computed $2^{67}  - 1$ in silence, then multiplied out 193,707,721 × 761,838,257,287 beside it. The products matched, and he sat down to applause without having said a word. The largest known primes are almost always Mersenne primes, because they have a fast special test.

**5. The "Chinese hypothesis."** By Fermat's little theorem, if $n$ is prime then $2^{n}  \equiv  2 \pmod{n}$. The converse was long believed and is sometimes attributed, without good evidence, to ancient Chinese mathematicians. It fails: $341 = 11 \times  31$, yet $2^{341}  \equiv  2 \pmod{341}$ (Sarrus, 1819). Numbers like 341 are called **pseudoprimes**, and they are the reason that practical primality tests need more than Fermat's theorem.

**6. Threes and a one.** The numbers 31, 331, 3,331, 33,331, 333,331, 3,333,331 and 33,333,331 are all prime. The next, $333{,}333{,}331 = 17 \times  19{,}607{,}843$, is not.

**7. Circle regions (not about primes, but irresistible).** Place $n$ points on a circle in general position and join every pair by a chord. The number of regions inside the circle is 1, 2, 4, 8, 16 for $n = 1$, …, 5. For $n = 6$ it is 31, not 32. The true formula is a polynomial of degree 4 (Exercise 1.26).

**8. Pólya's conjecture.** Call $n$ "even type" if it has an even number of prime factors counted with multiplicity, and "odd type" otherwise. George Pólya conjectured in 1919 that for every $n \ge  2$, at least half of the numbers 1, …, $n$ are of odd type. It was checked to the millions. C. B. Haselgrove disproved it in 1958 without exhibiting a counterexample, and in 1980 M. Tanaka found the smallest: $n = 906{,}150{,}257$.

**9. Two exhibits from later chapters.** Gauss believed that his estimate $\operatorname{li} (x)$ for $\pi (x)$ is always too large. It is, for every $x$ ever computed, but Littlewood proved in 1914 that it fails infinitely often, the first failure lying somewhere around $10^{316}$ (Chapter 3). And Mertens conjectured in 1897 a bound on a sum related to Pólya's that would have implied the Riemann Hypothesis; it was disproved in 1985, and no explicit counterexample is known (Chapter 20).

The moral is not that patterns are worthless. Patterns are how conjectures are found, and most of this book's theorems began as patterns noticed in tables. The moral is that a pattern is a question, not an answer.

## 1.8 Exercises

1.1 ◦ Use trial division to decide whether 1,001, 2,027 and 10,403 are prime. For each, state the largest prime you needed to try.

1.2 ◦ Use Euclid's algorithm to find $\gcd (6765, 4181)$, and express it as $6765x + 4181y$. Count the division steps.

1.3 • (Lamé, 1844.) The numbers in Exercise 1.2 are consecutive Fibonacci numbers. Show that consecutive Fibonacci numbers make Euclid's algorithm take as many steps as possible for their size, and deduce that the number of steps for $\gcd (a, b)$ with $b < a$ is at most about 4.8 times the number of decimal digits of $b$.

1.4 ◦ Using canonical factorizations, show that $\gcd (a, b) \cdot  \operatorname{lcm} (a, b) = ab$.

1.5 • Use the Fundamental Theorem of Arithmetic to prove that √2 is irrational. More generally, show that $\sqrt{n}$ is irrational unless $n$ is a perfect square.

1.6 • If $n$ has the canonical factorization of §1.2, with exponents $a_{1}$, …, $a_{r}$, show that $n$ has $(a_{1}  + 1)\cdots (a_{r}  + 1)$ positive divisors, and find a formula for their sum $\sigma (n)$.

1.7 ◦ Factor 5040 and use Exercise 1.6 to show it has 60 divisors. (Plato recommended 5040 as the ideal number of citizens in a city for this reason.)

1.8 • Show that if $a | c$, $b | c$ and $\gcd (a, b) = 1$, then $ab | c$. Give a counterexample when $\gcd (a, b) > 1$.

1.9 • (Hilbert's numbers.) Show that every Hilbert number greater than 1 is a product of Hilbert primes. Show that $693 = 9 \times  77 = 21 \times  33$ is another failure of uniqueness, and check that all four factors are Hilbert primes.

1.10 • For $\alpha  = a + b\sqrt{-}5$, define the norm $N(\alpha ) = a^{2}  + 5b^{2}$. Show that $N(\alpha \beta ) = N(\alpha )N(\beta )$. Use norms to show that none of 2, 3, 1 + √−5, 1 − √−5 can be written as a product of two numbers of this form neither of which is ±1. Conclude that factorization in this system is not unique.

1.11 ◦ Verify that $30{,}031 = 59 \times  509$, and check directly that none of 2, 3, 5, 7, 11, 13 divides it.

1.12 • Using $p_{n+1}  \le  p_{1} p_{2} \cdots p_{n}  + 1$, prove by strong induction that

$$
p_n \le 2^{2^{n-1}} \qquad (n \ge 1).
$$

Deduce that $\pi (x) \ge  \log _{2}  \log _{2}  x$ for $x \ge  2$.

1.13 • Compute the first six terms of the Euclid–Mullin sequence by hand, checking the values in §1.3. Then define a second sequence by taking the *largest* prime factor at each step. (Andrew Booker proved in 2012 that this second sequence misses infinitely many primes.)

1.14 • Show that Euclid's proof also works with $N = p_{1} p_{2} \cdots p_{n}  - 1$ (when this exceeds 1). Which primes does this version produce from the list 2, 3, 5, 7?

1.15 • (Erdős's proof that $\sum  1/p$ diverges.) Suppose the series converges. Choose $k$ so that the sum of $1/p$ over primes $p > p_{k}$ is less than 1/2, and let $N = 2^{2k+2}$. Show that the number of $n \le  N$ divisible by some prime $p > p_{k}$ is less than $N/2$, and that the number of $n \le  N$ with all prime factors among $p_{1}$, …, $p_{k}$ is at most $2^{k} \sqrt{N} = N/2$. Derive a contradiction.

1.16 • Verify that Furstenberg's open sets form a topology: show that the intersection of two arithmetic progressions is either empty or an arithmetic progression.

1.17 ◦ Run Saidak's construction starting from $n = 2$ for three steps, and factor $N_{1}$, $N_{2}$, $N_{3}$ completely.

1.18 ◦ Prove that there are infinitely many primes $p \equiv  5 \pmod{6}$.

1.19 • Suppose $a^{m}  \equiv  1$ and $a^{n}  \equiv  1 \pmod{p}$. Use Bézout to show that $a^{d}  \equiv  1 \pmod{p}$ for $d = \gcd (m, n)$. Deduce that the smallest positive $d$ with $a^{d}  \equiv  1$ divides every $n$ with $a^{n}  \equiv  1$, as used in the proof of Lemma 1.12.

1.20 • Show that every prime $p \ne  3$ dividing $n^{2}  + n + 1$ satisfies $p \equiv  1 \pmod{3}$. Deduce that there are infinitely many primes $p \equiv  1 \pmod{3}$.

1.21 • (Wilson's theorem.) Prove that $(p - 1)! \equiv  -1 \pmod{p}$ for every prime $p$, by pairing each of 1, …, $p - 1$ with its inverse $\mathbin{\mathrm{mod}}  p$. Show that if $n > 4$ is composite, then $(n - 1)! \equiv  0 \pmod{n}$. Why is Wilson's theorem useless as a practical primality test?

1.22 ◦ Show that among $p$, $p + 2$, $p + 4$, one number is divisible by 3. Conclude that (3, 5, 7) is the only prime triple of this form.

1.23 • A pattern $(p, p + a_{1} , \ldots , p + a_{k} )$ is **admissible** if for every prime $q$, the offsets 0, $a_{1}$, …, $a_{k}$ do not cover every residue class $\mathbin{\mathrm{mod}}  q$. Show that $(p, p + 2, p + 6)$ and $(p, p + 2, p + 6, p + 8)$ are admissible, and that $(p, p + 2, p + 4, p + 6)$ is not. List the **prime quadruplets** $(p, p + 2, p + 6, p + 8)$ below 1,000.

1.24 • Show that no nonconstant polynomial $f$ with integer coefficients is prime at every non-negative integer. (Hint: if $f(n_{0} ) = p$, consider $f(n_{0}  + kp)$.)

1.25 ◦ Show that if $2^{n}  - 1$ is prime then $n$ is prime, using $x^{ab}  - 1 = (x^{a}  - 1)(x^{a(b-1)}  + \cdots  + 1)$. Show similarly that if $2^{n}  + 1$ is prime then $n$ is a power of 2.

1.26 • Show that $n$ points in general position on a circle, joined by all chords, divide the disk into $C(n, 4) + C(n, 2) + 1$ regions. Check the values 1, 2, 4, 8, 16, 31, 57.

1.27 • Euler showed that every prime factor of $F_{n}$ has the form $k \cdot  2^{n+1}  + 1$. Use this to find the factor 641 of $F_{5}$ with very little trial division: which values of $k$ do you need to test?

1.28 \symstar{} Compute the number of twin prime pairs up to $10^{6}$ and compare it with the Hardy–Littlewood prediction, using both $2C_{2}  x/(\log  x)^{2}$ and the integral of $2C_{2} /(\log  t)^{2}$ from 2 to $x$. Which is better? Compare with how $\operatorname{li} (x)$ beats $x/\log  x$ in Chapter 3.

1.29 \symstar{} Run the prime race between the classes 1 and $2 \mathbin{\mathrm{mod}}  3$ up to $10^{7}$. Who leads? (The class $1 \mathbin{\mathrm{mod}}  3$ first takes the lead at $x = 608{,}981{,}813{,}029$, found by Bays and Hudson in 1978.)

1.30 \symstar{} Draw the **Ulam spiral**: write 1, 2, 3, … in a square spiral and mark the primes. Explain the diagonal lines you see in terms of quadratic polynomials such as $4n^{2}  + 2n + 41$ and Euler's polynomial.

1.31 \symstar{} (History.) Write a short account of the events of 1847 in the Paris Academy, when Lamé announced a proof of Fermat's Last Theorem. What exactly went wrong, and what did Kummer's ideal numbers repair?

1.32 ◦ In any integral domain, show that every prime element is irreducible. (If $p = ab$ is prime, then $p$ divides a or $b$; write $a = pc$ and cancel.)

1.33 • In an integral domain in which factorization into irreducibles is unique, show that every irreducible is prime. Then show that in the Gaussian integers $\mathbb{Z} [i]$, the prime 2 is not irreducible, while 3 is irreducible and therefore prime there. Which ordinary primes remain irreducible in $\mathbb{Z} [i]$? (Hint: Lemma 1.12.)

## 1.9 Notes and further reading

**Primality testing.** Trial division (§1.1) takes time roughly $\sqrt{n}$. Fermat's little theorem suggests a far faster test, but pseudoprimes like 341 defeat it (§1.7), and worse, Carmichael numbers such as $561 = 3 \times  11 \times  17$ pass it for every base. The Miller–Rabin test (1976–1980) repairs this with a probabilistic guarantee, and becomes deterministic if a generalized Riemann Hypothesis holds. In 2002 Agrawal, Kayal and Saxena gave a deterministic polynomial-time test with no hypothesis at all. Appendix $J$ explains these tests and their use in cryptography. A clear account of all of them is R. Crandall and C. Pomerance, *Prime Numbers: A Computational Perspective* ($2nd$ ed., 2005).

**Proofs of Euclid's theorem.** M. Aigner and G. Ziegler, *Proofs from THE BOOK*, opens with six proofs of the infinitude of primes. P. Ribenboim, *The Little Book of Bigger Primes* ($2nd$ ed., 2004), collects many more, along with records for primes of special forms. On the history of Euclid's proof and its common misstatement, see M. Hardy and C. Woodgold, "Prime simplicity," *Mathematical Intelligencer* 31 (2009).

**Arithmetic progressions.** Murty's characterization of Euclidean proofs is in M. R. Murty, "Primes in certain arithmetic progressions," *Journal of the Madras University* (1988). For prime races, A. Granville and G. Martin, "Prime number races," *American Mathematical Monthly* 113 (2006), is an excellent and readable survey.

**Gaps and patterns.** R. K. Guy, "The strong law of small numbers," *American Mathematical Monthly* 95 (1988), is the source of §1.7's title and of many more examples. A. Granville, "Harald Cramér and the distribution of prime numbers," *Scandinavian Actuarial Journal* (1995), explains Cramér's model and where it goes wrong.

**The classic reference.** G. H. Hardy and E. M. Wright, *An Introduction to the Theory of Numbers* ($6th$ ed., revised by Heath-Brown and Silverman, 2008), covers everything in this chapter and much of Chapters 2–6, in a style that has taught number theory to generations.

**Looking ahead.** Chapter 2 turns from proving that primes exist to *counting* them, using the sieve of Eratosthenes and its descendants. Chapter 3 introduces the function $\pi (x)$ and Gauss's guess about it, which the rest of the book proves and then refines.

## Computational projects

These projects build on the reference code of Appendix $K$ and on one another across chapters.

**$P1.1$ Euclid numbers.** Factor $p_{1} p_{2} \cdots p_{n}  + 1$ for $n \le  15$ by trial division and confirm the table of §1.3. Then extend the Euclid–Mullin sequence as far as your factoring allows (the first eight terms are easy; the ninth needs a better algorithm).

**$P1.2$ Prime races.** Using `primes_upto`, compute the lead $\pi (x$; 4, $3) - \pi (x$; 4, 1) for $x \le  10^{7}$ and find every $x$ where it is negative. Repeat for the race $\mathbin{\mathrm{mod}}  3$ and the races $\mathbin{\mathrm{mod}}  8$. Which races change leader below $10^{7}$?

**$P1.3$ Record gaps.** List the record gaps between consecutive primes below $10^{8}$, and compare each record with $(\log  p)^{2}$.


# Chapter 2. Sieves and Counting

Chapter 1 proved that the primes never run out. This chapter asks how many there are below a given bound, and answers with the oldest tool in the subject: the sieve. A sieve finds primes by removing everything that is not prime, and its arithmetic twin, inclusion–exclusion, counts what survives without listing it.

The chapter has three goals. The first is computational: to count primes exactly, by hand and by machine, using the formulas of Legendre and Meissel that remain the basis of every record computation of $\pi (x)$. The second is theoretical: to prove, from sieving alone, that the primes have density zero among the integers. The third is to see where sieving runs out of power. The error terms that accumulate in inclusion–exclusion are the reason that the deeper questions of Chapter 3 need analysis, and Chapter 6 returns to make that precise.

Throughout, $\pi (x)$ denotes the number of primes $p \le  x$, for any real $x$. So $\pi (10) = 4$, $\pi (10.5) = 4$, and $\pi (x)$ jumps by 1 at each prime. The floor function $\lfloor y\rfloor$ is the largest integer at most $y$, so the number of multiples of $d$ up to $x$ is $\lfloor x/d\rfloor$.

## 2.1 The sieve of Eratosthenes

Eratosthenes of Cyrene ($c$. 276–194 BCE) was chief librarian at Alexandria, a geographer who estimated the circumference of the Earth from the angle of shadows, and, by tradition, the inventor of the sieve that bears his name. The earliest surviving description is in Nicomachus of Gerasa's *Introduction to Arithmetic* ($c$. 100 CE), who credits Eratosthenes and gives the method its name, *koskinon*, a sieve.

### The algorithm

To find all primes up to $x$:

1. Write down the integers 2, 3, 4, …, $x$.
2. Let $p$ be the smallest number not yet crossed out or circled. Circle it.
3. Cross out the multiples of $p$ from $p^{2}$ to $x$, in steps of $p$.
4. If $p^{2}  > x$, stop: every number not crossed out is prime. Otherwise return to step 2.

For $x = 100$, the sieve circles 2, 3, 5 and 7 and crosses out their multiples. The next survivor is 11, and $11^{2}  = 121 > 100$, so the sieve stops. The 21 survivors from 11 to 97, together with the four circled primes, are the 25 primes below 100.

**Theorem 2.1.** When the sieve stops, the numbers not crossed out are exactly the primes up to $x$.

*Proof.* Only multiples mp with $m \ge  p \ge  2$ are crossed out, and these are composite; so no prime is ever crossed out. Conversely, let $n \le  x$ be composite. By Lemma 1.2 its smallest prime factor $p$ satisfies $p \le  \sqrt{n} \le  \sqrt{x}$, so $p$ is circled before the sieve stops, and $n = p \cdot  (n/p)$ with $n/p \ge  p$, so $n$ is a multiple of $p$ that is at least $p^{2}$. It is crossed out in step 3. $\blacksquare$

Two refinements are already in the theorem. Crossing out may start at $p^{2}$, since smaller multiples kp with $k < p$ have a smaller prime factor and were removed earlier. And the sieve may stop at $\sqrt{x}$, which is the same fact as Lemma 1.2.

### How much work?

Sieving by $p$ crosses out about $x/p$ numbers, so the total work is about

$$
\sum_{p \le \sqrt{x}} \frac{x}{p} \;\approx\; x \log\log x,
$$

using Mertens' estimate, proved in Chapter 5, that the sum of $1/p$ over primes $p \le  y$ is about $\log  \log  y$. Since $\log  \log  x$ grows extraordinarily slowly (it is below 4 for every $x$ less than $10^{23}$), the sieve does nearly constant work per integer. For producing *all* primes up to $x$ it is close to optimal, and well-engineered implementations list or count every prime below $10^{10}$ in well under a second on an ordinary laptop.

### Wheels

A cheap improvement removes the smallest primes before sieving begins. Every prime greater than 5 is congruent to one of

$$
1,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29 \pmod{30},
$$

the eight residues coprime to $30 = 2 \cdot  3 \cdot  5$. Sieving only these classes, $a$ **wheel** of circumference 30, discards $22/30 \approx  73\%$ of the integers for free. Larger wheels help less each time: the fraction surviving a wheel built from the primes up to $y$ is $\prod (1 - 1/p)$, which decreases only like $1/\log  y$ (Chapter 5). A wheel of $2 \cdot  3 \cdot  5 \cdot  7 \cdot  11 \cdot  13 = 30{,}030$ keeps about 19% of the integers.

### Segmented sieves

The naive sieve needs memory proportional to $x$, which fails long before time does. The fix is to sieve one block $[N, N + L)$ at a time, using only the primes up to $\sqrt{N + L}$, which are found first by a small sieve. In each block, the first multiple of $p$ to cross out is the least multiple of $p$ that is at least $\max (N, p^{2} )$. Memory is now about $\sqrt{x} + L$, so counting primes up to $10^{12}$ needs only about a million primes and a block that fits in fast memory. Segmented sieves were introduced by Bays and Hudson in 1977 for exactly the prime races of §1.5, and they remain the standard tool for scanning long ranges.

## 2.2 Inclusion–exclusion and the Möbius function

The sieve of Eratosthenes lists the survivors. To *count* them without listing, we count what is removed, correcting for numbers removed more than once. This is the principle of inclusion–exclusion, and the bookkeeping it needs is captured by a single arithmetic function.

### Inclusion–exclusion

**Theorem 2.2.** Let A be a finite set and $A_{1}$, …, $A_{k}$ subsets of A. The number of elements of A lying in none of the $A_{i}$ is

$$
|A| - \sum_i |A_i| + \sum_{i<j} |A_i \cap A_j| - \sum_{i<j<l} |A_i \cap A_j \cap A_l| + \cdots + (-1)^k |A_1 \cap \cdots \cap A_k|.
$$

*Proof.* Fix an element $a$, and let $T$ be the set of indices $i$ with $a \in  A_{i}$, with $|T| = t$. On the right side, a is counted once for each subset $S \subseteq  T$, with sign $(-1)^{s}$, where $s = |S|$. The total is

$$
\sum_{j=0}^{t} (-1)^j \binom{t}{j} = (1 - 1)^t,
$$

which is 1 if $t = 0$ and 0 if $t \ge  1$. So a contributes 1 exactly when it lies in no $A_{i}$. $\blacksquare$

### The Möbius function

**Definition 2.3.** The **Möbius function** $\mu (n)$ is defined for positive integers $n$ by

$$
\mu(n) = \begin{cases} 1 & n = 1, \\ (-1)^r & n = p_1 p_2 \cdots p_r \text{ with distinct primes } p_i, \\ 0 & \text{if } p^2 \mid n \text{ for some prime } p. \end{cases}
$$

So $\mu (1) = 1$, $\mu (2) = \mu (3) = -1$, $\mu (4) = 0$, $\mu (6) = 1$, $\mu (30) = -1$. August Möbius introduced it in 1832 while studying the inversion of series. It records exactly the signs of inclusion–exclusion: a squarefree $d$ is an intersection of as many sets as it has prime factors, and squares never arise.

**Lemma 2.4.** For every positive integer $n$,

$$
\sum_{d \mid n} \mu(d) = \begin{cases} 1 & n = 1, \\ 0 & n > 1. \end{cases}
$$

*Proof.* For $n = 1$ the sum is $\mu (1) = 1$. If $n > 1$ has $r \ge  1$ distinct prime factors, the divisors $d$ with $\mu (d) \ne  0$ are the products of subsets of those $r$ primes, and there are $C(r, j)$ of them with $j$ factors. So the sum is $\sum  (-1)^{j}  C(r, j) = (1 - 1)^{r}  = 0$. $\blacksquare$

Lemma 2.4 is inclusion–exclusion in arithmetic form, and it is one of the most useful identities in this book. In Chapter 5 it becomes the statement that the series $\sum  \mu (n)/n^{s}$ equals $1/\zeta (s)$, where $\zeta (s) = 1 + 2^{-s}  + 3^{-s}  + \cdots$ is the Riemann zeta function (defined properly in §4.3), and in Chapter 20 the size of the partial sums of $\mu$ turns out to be equivalent to the Riemann Hypothesis.

### Legendre's formula

Let $P$ be a product of distinct primes. Write $\Phi (x, P)$ for the number of integers $n$ with $1 \le  n \le  x$ that are coprime to $P$, that is, divisible by none of its prime factors.

**Theorem 2.5.** For $x \ge  1$,

$$
\Phi(x, P) = \sum_{d \mid P} \mu(d) \left\lfloor \frac{x}{d} \right\rfloor.
$$

*Proof.* By Lemma 2.4 applied to $\gcd (n, P)$, the sum of $\mu (d)$ over the divisors $d$ of $\gcd (n, P)$ is 1 if $n$ is coprime to $P$ and 0 otherwise. So

$$
\Phi(x, P) = \sum_{n \le x} \;\sum_{d \mid \gcd(n, P)} \mu(d) = \sum_{d \mid P} \mu(d) \cdot \#\{n \le x : d \mid n\} = \sum_{d \mid P} \mu(d) \left\lfloor \frac{x}{d} \right\rfloor,
$$

where we swapped the order of summation. $\blacksquare$

Now take $P$ to be the product of all primes up to $\sqrt{x}$. The integers in $[1, x]$ coprime to $P$ are 1 and the primes in $(\sqrt{x}, x]$, by Lemma 1.2. This gives **Legendre's formula** (1808):

$$
\pi(x) - \pi(\sqrt{x}) + 1 = \sum_{d \mid P} \mu(d) \left\lfloor \frac{x}{d} \right\rfloor, \qquad P = \prod_{p \le \sqrt{x}} p.
$$

For $x = 100$ the primes up to 10 are 2, 3, 5, 7 and the sixteen divisors of $P = 210$ give

$$
100 - (50 + 33 + 20 + 14) + (16 + 10 + 7 + 6 + 4 + 2) - (3 + 2 + 1 + 0) + 0 = 22,
$$

so $\pi (100) = 22 + \pi (10) - 1 = 25$.

### Where the floors come from

Compare Legendre's formula with the count of integers in $[1, n]$ coprime to $n$ itself, Euler's totient $\varphi (n)$. Taking $x = n$ and $P$ the product of the primes dividing $n$, every $d | P$ also divides $n$, so $\lfloor n/d\rfloor  = n/d$ exactly, and

$$
\varphi(n) = \sum_{d \mid P} \mu(d)\,\frac{n}{d} = n \prod_{p \mid n}\left(1 - \frac{1}{p}\right).
$$

This product formula is exact. Legendre's formula would be equally clean, $\lfloor x/d\rfloor$ replaced by $x/d$, if every $d$ divided $x$. In general it does not, and each floor introduces an error between 0 and 1. With $2^{k}$ terms, those errors are the entire difficulty of counting primes by sieving, as §2.5 shows.

## 2.3 Legendre's function and its recursion

Legendre's formula has $2^{k}$ terms when there are $k$ primes up to $\sqrt{x}$, and most of them are zero or tiny. A recursive reformulation computes the same number far more efficiently, and it is the engine inside every practical prime-counting method.

**Definition 2.6.** Let $p_{1}  = 2$, $p_{2}  = 3$, $p_{3}  = 5$, … be the primes in order. For real $x \ge  0$ and integer $a \ge  0$, **Legendre's function** $\varphi (x$, a) is the number of integers $n$ with $1 \le  n \le  x$ divisible by none of $p_{1}$, …, $p_{a}$.

(The letter $\varphi$ here is not Euler's totient; context always distinguishes them.) So $\varphi (x, 0) = \lfloor x\rfloor$, and in the notation of §2.2, $\varphi (x$, a$) = \Phi (x$, $p_{1} p_{2} \cdots p_{a}$).

**Theorem 2.7.** For $a \ge  1$,

$$
\varphi(x, a) = \varphi(x, a-1) - \varphi\!\left(\frac{x}{p_a},\, a-1\right).
$$

*Proof.* The integers counted by $\varphi (x, a - 1)$ but not by $\varphi (x$, a) are those $n \le  x$ divisible by $p_{a}$ but by none of $p_{1}$, …, $p_{a-1}$. Write $n = p_{a} m$. Then $m \le  x/p_{a}$, and $m$ is divisible by none of $p_{1}$, …, $p_{a-1}$ (since $n$ is not). Conversely every such $m$ gives such an $n$. So exactly $\varphi (x/p_{a} , a - 1)$ integers are removed. $\blacksquare$

The recursion uses the fact that $\lfloor \lfloor x/m\rfloor /n\rfloor  = \lfloor x/(mn)\rfloor$ for positive integers $m$, $n$ (Exercise 2.6), so $x$ may be replaced by $\lfloor x\rfloor$ at every stage and only integers ever appear.

### A worked computation

We compute $\varphi (100, 4)$, the count of $n \le  100$ coprime to 210:

$$
\begin{aligned}
\varphi(100, 1) &= 100 - 50 = 50, \\
\varphi(100, 2) &= \varphi(100, 1) - \varphi(33, 1) = 50 - 17 = 33, \\
\varphi(100, 3) &= \varphi(100, 2) - \varphi(20, 2) = 33 - 7 = 26, \\
\varphi(100, 4) &= \varphi(100, 3) - \varphi(14, 3) = 26 - 4 = 22.
\end{aligned}
$$

Here $\varphi (20, 2) = \varphi (20, 1) - \varphi (6, 1) = 10 - 3 = 7$, and $\varphi (14, 3) = 4$ counts 1, 7, 11, 13. Each step removes the multiples of one more prime, and the answer agrees with the sixteen-term sum of §2.2.

### Pruning the tree

Expanded fully, the recursion is a binary tree with $2^{a}$ leaves, no better than Legendre's sum. Three observations prune it drastically:

- **Small arguments.** If $x < p_{a+1}$, the only $n \le  x$ free of $p_{1}$, …, $p_{a}$ is $n = 1$ (for $x \ge  1$), so $\varphi (x$, a$) = 1$. If $x < 1$, $\varphi (x$, a$) = 0$. Most branches end here within a few levels.
- **Periodicity.** Let $M_{a}  = p_{1} p_{2} \cdots p_{a}$. Divisibility by $p_{1}$, …, $p_{a}$ depends only on $n \mathbin{\mathrm{mod}}  M_{a}$, so $\varphi (x + M_{a}$, a$) = \varphi (x$, a$) + \varphi (M_{a}$), where $\varphi (M_{a} ) = \prod (p_{i}  - 1)$ is Euler's totient. For small $a$, $\varphi (x$, a) can be read from a precomputed table of one period.
- **Shared subproblems.** The same pairs $(\lfloor x/m\rfloor , b)$ recur in different branches, and can be stored and reused.

With these, $\varphi (x$, a) for $x$ around a million needs a few hundred steps by hand, and Meissel did calculations of this kind for $x = 10^{9}$ with pencil and paper. To see why such calculations were feasible at all, we need one more idea.

## 2.4 Meissel's method

Legendre's formula sieves by every prime up to $\sqrt{x}$. Ernst Meissel's insight (1870) was to sieve only by the primes up to the *cube* root of $x$, and then to correct the count using $\pi$ itself at smaller arguments. The correction is cheap, and the sieving work shrinks dramatically.

### Counting the survivors by type

Fix a and sieve $[1, x]$ by the first a primes. The survivors are 1 and the numbers all of whose prime factors exceed $p_{a}$. Sort them by the number of prime factors, counted with multiplicity: let $P_{k} (x$, a) be the number of $n \le  x$ that have exactly $k$ prime factors, all greater than $p_{a}$. Then

$$
\varphi(x, a) = 1 + P_1(x, a) + P_2(x, a) + P_3(x, a) + \cdots
$$

The first term counts $n = 1$. The second counts the primes in $(p_{a} , x]$, so $P_{1} (x$, a$) = \pi (x) - a$. Rearranging,

$$
\pi(x) = \varphi(x, a) + a - 1 - P_2(x, a) - P_3(x, a) - \cdots
$$

Now choose $a = \pi (\sqrt[3]{x} )$, so that $p_{a}  \le  \sqrt[3]{x}  < p_{a+1}$. A product of three primes each greater than $\sqrt[3]{x}$ exceeds $x$, so $P_{3}$ and all later terms vanish.

**Theorem 2.8 (Meissel's formula).** With $a = \pi (\sqrt[3]{x} )$,

$$
\pi(x) = \varphi(x, a) + a - 1 - P_2(x, a), \qquad P_2(x, a) = \sum_{p_a < p \le \sqrt{x}} \Big(\pi\!\left(\frac{x}{p}\right) - \pi(p) + 1\Big).
$$

*Proof of the formula for $P_{2}$.* An $n$ counted by $P_{2} (x$, a) is $n = pq$ with $p_{a}  < p \le  q$ and $pq \le  x$. For each such $p$, which must satisfy $p \le  \sqrt{x}$, the prime $q$ ranges over $[p, x/p]$, and there are $\pi (x/p) - \pi (p) + 1$ such primes. $\blacksquare$

The formula needs $\pi$ at the arguments $x/p$ for $p \le  \sqrt{x}$. Those are all at most $x^{2/3}$, and can be found by a sieve of that length, which is far shorter than $x$.

### Worked examples

**$x = 1{,}000$.** Here $\sqrt[3]{x}  = 10$ and $a = \pi (10) = 4$. From the recursion of §2.3, $\varphi (1000, 4) = 228$. The primes $p$ with $7 < p \le  31$ are 11, 13, 17, 19, 23, 29, 31, and

$$
P_2 = \sum_{11 \le p \le 31} \Big(\pi\!\left(\tfrac{1000}{p}\right) - \pi(p) + 1\Big) = 20 + 16 + 10 + 8 + 6 + 2 + 1 = 63,
$$

using $\pi (90) = 24$, $\pi (76) = 21$, $\pi (58) = 16$, $\pi (52) = 15$, $\pi (43) = 14$, $\pi (34) = 11$ and $\pi (32) = 11$. So $\pi (1000) = 228 + 4 - 1 - 63 = 168$.

**$x = 10{,}000$.** Now $\sqrt[3]{x}  \approx  21.5$ and $a = \pi (21) = 8$. One finds $\varphi (10^{4} , 8) = 1{,}711$ and $P_{2}  = 489$, so $\pi (10^{4} ) = 1{,}711 + 7 - 489 = 1{,}229$ (Exercise 2.10).

### From Meissel to the present

Meissel used refinements of this formula to compute $\pi (10^{9} )$ by hand in 1885, obtaining 50,847,478. The true value is 50,847,534. His error of 56 was found in 1959 by D. H. Lehmer, who added a $P_{3}$ term so that sieving could stop at the *fourth* root of $x$, and ran the method on an IBM 701. Later milestones:

- **Lagarias, Miller and Odlyzko (1985)** reorganized the computation of $\varphi (x$, a) so that the total time grows like $x^{2/3}$ (up to logarithmic factors), and computed $\pi (4 \times  10^{16} )$.
- **Deléglise and Rivat (1996)** and **Gourdon (2001)** refined the bookkeeping further.
- **Walisch and Baugh (2022)**, using Kim Walisch's open-source program *primecount*, computed

$$
\pi(10^{29}) = 1{,}520{,}698{,}109{,}714{,}272{,}166{,}094{,}258{,}063,
$$

the current record ([primecount records](https://sources.debian.org/src/primecount/8.2%2Bds-1/doc/Records.md)).

A completely different route runs through the zeros of the zeta function. Lagarias and Odlyzko proposed in 1987 to compute $\pi (x)$ from an explicit formula of the kind studied in Chapter 19; Platt used this "analytic method" to compute $\pi (10^{24} )$, and Büthe extended it to $10^{25}$. That the two methods, one built on Legendre's floors and the other on Riemann's zeros, agree to the last digit is one of the more striking consistency checks in mathematics.

## 2.5 What the sieve proves

Legendre's formula is exact, but its $2^{k}$ error terms make it useless for estimates when $k$ is large. If we sieve by fewer primes, the error terms stay small and we still get an honest upper bound for $\pi (x)$. This is enough to prove something Euclid's argument cannot: the primes make up a vanishing fraction of the integers.

### The basic sieve inequality

**Theorem 2.9.** For any $x \ge  1$ and $y \ge  2$,

$$
\pi(x) \;\le\; x \prod_{p \le y}\left(1 - \frac{1}{p}\right) + 2^{\pi(y)} + \pi(y).
$$

*Proof.* Every prime $p \le  x$ either satisfies $p \le  y$ (there are $\pi (y)$ of these) or is coprime to $P$, the product of all primes up to $y$. The integers up to $x$ coprime to $P$ number $\Phi (x, P)$, and by Theorem 2.5,

$$
\Phi(x, P) = \sum_{d \mid P} \mu(d)\left\lfloor\frac{x}{d}\right\rfloor = \sum_{d \mid P} \mu(d)\,\frac{x}{d} \;+\; E = x\prod_{p \le y}\left(1 - \frac1p\right) + E,
$$

where $E$ has one term for each divisor of $P$, so 2 to the power $\pi (y)$ terms, each of absolute value less than 1. The middle step expands the product, exactly as for Euler's totient in §2.2. $\blacksquare$

The inequality expresses a trade-off. Sieving by more primes (larger $y$) shrinks the main term but doubles the error bound with each new prime.

### How small is the product?

**Lemma 2.10.** For $y \ge  2$,

$$
\prod_{p \le y}\left(1 - \frac{1}{p}\right)^{-1} \;\ge\; \sum_{n \le y} \frac{1}{n} \;\ge\; \log y.
$$

*Proof.* Each factor is a geometric series: $(1 - 1/p)^{-1}  = 1 + 1/p + 1/p^{2}  + \cdots$. Multiplying the finitely many series for $p \le  y$ and expanding gives the sum of $1/n$ over all $n$ whose prime factors are all at most $y$, each such $n$ appearing exactly once by the Fundamental Theorem of Arithmetic. Every $n \le  y$ is among them, so the product is at least the harmonic sum $1 + 1/2 + \cdots  + 1/\lfloor y\rfloor$. Finally, $1/n \ge  \int  dt/t$ over $[n, n + 1]$, so this sum is at least $\log (\lfloor y\rfloor  + 1) \ge  \log  y$. $\blacksquare$

This is Euler's argument from §1.4 in finite form, and it is the first appearance in this book of the idea that runs all the way to Chapter 22: a product over primes equals a sum over integers. It also gives yet another proof that there are infinitely many primes, since $\log  y \to  \infty$ while a product over finitely many primes would stay bounded.

### The primes have density zero

**Theorem 2.11.** For $x \ge  8$,

$$
\pi(x) \le \frac{x}{\log\log x} + x^{0.7} + \log x.
$$

In particular $\pi (x)/x \to  0$: the proportion of integers up to $x$ that are prime tends to zero.

*Proof.* Apply Theorem 2.9 with $y = \log  x$. By Lemma 2.10 the main term is at most $x/\log  \log  x$. Since $\pi (y) \le  y$, the error term is at most

$$
2^{\pi(y)} \le 2^{\log x} = x^{\log 2} < x^{0.7}.
$$

Finally $\pi (y) \le  \log  x$. $\blacksquare$

The statement "almost all integers are composite" sounds obvious, but it is not implied by anything in Chapter 1; there it was conceivable that a fixed positive fraction of integers were prime. The sieve rules this out. It cannot do much more by itself. For $x = 10^{9}$, the best choice of $y$ in Theorem 2.9 (sieving by the primes up to 73) gives $\pi (10^{9} ) \le  1.28 \times  10^{8}$, about two and a half times the true value of 50,847,534.

### Where the error terms bite

Why not take $y = \sqrt{x}$, as Legendre does, and drop the error? Then the main term would be $x$ times the product of $1 - 1/p$ over all primes $p \le  \sqrt{x}$, and with Mertens' theorem (Chapter 5),

$$
\prod_{p \le y}\left(1 - \frac1p\right) \sim \frac{e^{-\gamma}}{\log y}, \qquad \gamma = 0.5772\ldots,
$$

this would predict $\pi (x) \approx  2e^{-\gamma }  x/\log  x \approx  1.123 x/\log  x$. In Chapter 15 we prove that $\pi (x) \sim  x/\log  x$. So the prediction is wrong by 12%, permanently. **The neglected error terms are not negligible**: they add up to a main-term-sized correction. This "sieve paradox" is the subject of Chapter 6, which explains it and shows that even the most sophisticated sieves face a related barrier, the parity problem.

The moral for the book's plan is this. Sieving gives bounds of the right *shape* up to constants (Selberg's sieve gives $\pi (x) \le  (2 + \varepsilon )x/\log  x$, Chapter 6), but the exact asymptotic law of the primes needs a new tool. That tool is the zeta function.

## 2.6 Other sieves

The idea of finding a set by removing what does not belong has many variants. Some are faster ways to find primes; others sieve for different sets entirely, and in doing so show which features of the primes come from arithmetic and which come from sieving itself.

### The sieve of Sundaram (1934)

S. P. Sundaram, then a student in India, proposed the following. From the list 1, 2, …, $m$, remove every number of the form $i + j + 2ij$ with $1 \le  i \le  j$. For each $k$ that survives, $2k + 1$ is prime, and every odd prime up to $2m + 1$ arises this way.

The reason is a single identity:

$$
2(i + j + 2ij) + 1 = (2i + 1)(2j + 1).
$$

So $k$ is removed exactly when $2k + 1$ factors as a product of two odd numbers greater than 1, that is, when $2k + 1$ is an odd composite. Sundaram's sieve is Eratosthenes restricted to odd numbers, written in disguise, but the disguise is pretty, and it makes a good exercise in seeing through notation (Exercise 2.14).

### Euler's linear sieve

The sieve of Eratosthenes crosses out a composite once for each of its prime factors up to $\sqrt{x}$: 30 is crossed out by 2, 3 and 5. Euler's sieve, in the form used in modern programming, crosses out each composite exactly once, by its smallest prime factor:

1. Keep a list of primes found so far, initially empty, and a table marking each $n \le  x$ as unmarked.
2. For each $n = 2$, 3, …, $x$ in turn: if $n$ is unmarked, it is prime; append it to the list. Then, for each prime $p$ in the list with $p \le$ (smallest prime factor of $n$) and $pn \le  x$, mark pn and record $p$ as its smallest prime factor.

Each composite $m$ is marked only as $m = p \cdot  (m/p)$ with $p$ its smallest prime factor, so the total work is proportional to $x$, saving the factor $\log  \log  x$. More useful in practice is the by-product: a table of the smallest prime factor of every $n \le  x$, from which any $n$ can be factored instantly and arithmetic functions such as $\mu (n)$ and $\varphi (n)$ computed for all $n$ at once.

### The sieve of Atkin (2004)

A. O. L. Atkin and D. J. Bernstein replaced crossing out multiples by counting solutions of quadratic equations. For $n$ squarefree, $n \equiv  1 \pmod{4}$ is prime if and only if $4x^{2}  + y^{2}  = n$ has an odd number of solutions in positive integers; similar criteria use $3x^{2}  + y^{2}$ for $n \equiv  7 \pmod{12}$ and $3x^{2}  - y^{2}$ for $n \equiv  11 \pmod{12}$. These facts come from the arithmetic of quadratic forms, which goes back to Fermat and Gauss. The sieve of Atkin does theoretically less work than Eratosthenes, but carefully engineered versions of the older sieve remain as fast or faster on real machines: a reminder that a better exponent is not always a better program.

### Sieving for other sets

The same machinery applies to any set defined by avoiding residue classes.

- **Twin primes.** For $n$ and $n + 2$ both to be prime (beyond small cases), $n$ must avoid two classes modulo each odd prime $p$: $n \not\equiv  0$ and $n \not\equiv  -2 \pmod{p}$. Sieving these out suggests a density of about $\prod (1 - 2/p)$, much smaller than $\prod (1 - 1/p)$. Brun turned this into his theorem that $\sum  1/p$ over twin primes converges (Chapter 6).
- **Values of polynomials.** To find primes of the form $n^{2}  + 1$, remove the classes of $n$ for which $p$ divides $n^{2}  + 1$. By Lemma 1.12 there are two such classes if $p \equiv  1 \pmod{4}$ and none if $p \equiv  3 \pmod{4}$. Whether infinitely many $n^{2}  + 1$ are prime is one of Landau's four problems of 1912, all still open.

### Lucky numbers: a sieve without arithmetic

In 1956 Gardiner, Lazarus, Metropolis and Ulam, working at Los Alamos, defined a sieve that uses positions instead of divisibility. Start with the odd numbers 1, 3, 5, 7, 9, …. The second number is 3, so remove every third number from the list (5, 11, 17, …). The next survivor is 7, so remove every seventh number from what remains, and so on. The survivors are the **lucky numbers**:

$$
1,\ 3,\ 7,\ 9,\ 13,\ 15,\ 21,\ 25,\ 31,\ 33,\ 37,\ 43,\ 49,\ 51,\ 63,\ 67,\ 69,\ 73,\ 75,\ 79,\ 87,\ 93,\ 99,\ \ldots
$$

There are 23 lucky numbers up to 100 (compared with 25 primes), 153 up to 1,000 (168 primes), and 71,918 up to a million (78,498 primes). Like the primes they thin out at the rate $1/\log  x$, they include infinitely many "twins" in experiments, and they satisfy an analogue of Goldbach's conjecture as far as anyone has checked. Yet no divisibility is involved in their definition.

The lesson is double-edged. On one hand, the density $1/\log  x$ seems to be a generic outcome of sieving processes, not a special property of primes; Chapter 3's heuristics will make this plausible. On the other hand, the lucky numbers have none of the multiplicative structure of the primes: there is no Fundamental Theorem, no Euler product, and no zeta function. Hawkins and Briggs proved in 1957 that the $n$-th lucky number is asymptotic to $n \log  n$, a "lucky number theorem" much easier than its prime counterpart, but the finer questions about primes that this book pursues depend on structure that the lucky numbers lack.

## 2.7 Exercises

2.1 ◦ Run the sieve of Eratosthenes up to 200 by hand. Which primes did you sieve by, and what was the first survivor you did not need to sieve by?

2.2 ◦ For $x = 100$, count the total number of crossings-out when each prime $p$ starts at $2p$, and when it starts at $p^{2}$. How much work does the refinement save?

2.3 • Show that the number of crossings-out in the sieve of Eratosthenes (starting at $p^{2}$) is at most $x$ times the sum of $1/p$ over primes $p \le  \sqrt{x}$. Using Exercise 1.15's divergence of $\sum  1/p$, explain why the work per integer is unbounded but grows extremely slowly.

2.4 ◦ Tabulate $\mu (n)$ for $n \le  30$, and verify Lemma 2.4 directly for $n = 12$ and $n = 30$.

2.5 • (Möbius inversion.) Suppose that for all $n \ge  1$,

$$
g(n) = \sum_{d \mid n} f(d). \qquad\text{Prove that}\qquad f(n) = \sum_{d \mid n} \mu(d)\, g\!\left(\frac{n}{d}\right).
$$

Apply this to the identity $n =$ (sum of $\varphi (d)$ over the divisors $d$ of $n$), where $\varphi$ is Euler's totient, to recover the product formula for $\varphi (n)$.

2.6 • Prove that $\lfloor \lfloor x/m\rfloor /n\rfloor  = \lfloor x/(mn)\rfloor$ for real $x \ge  0$ and positive integers $m$, $n$.

2.7 ◦ Use Legendre's formula to compute $\pi (200)$. How many of the $2^{6}  = 64$ terms are nonzero?

2.8 • Show that $\varphi (x, 1) = \lfloor x\rfloor  - \lfloor x/2\rfloor$ and find a similar closed form for $\varphi (x, 2)$. Prove the periodicity $\varphi (x + M_{a}$, a$) = \varphi (x$, a$) + \varphi (M_{a}$) stated in §2.3.

2.9 ◦ Use the recursion of Theorem 2.7 to compute $\varphi (1000, 4) = 228$.

2.10 • Verify the example of §2.4: compute $\varphi (10^{4} , 8) = 1{,}711$ and $P_{2} (10^{4} , 8) = 489$, and deduce $\pi (10^{4} ) = 1{,}229$.

2.11 • (Lehmer's extension.) Take $a = \pi (\sqrt[4]{x} )$. Show that

$$
P_3(x, a) = \sum_{p_a < p \le x^{1/3}} \;\sum_{p \le q \le \sqrt{x/p}} \Big(\pi\!\left(\frac{x}{pq}\right) - \pi(q) + 1\Big),
$$

and write down the corresponding formula for $\pi (x)$.

2.12 • In Legendre's formula, the terms with $d > x$ contribute $\lfloor x/d\rfloor  = 0$. Estimate how many squarefree $d \le  x$ have all prime factors at most $\sqrt{x}$. Why does discarding the zero terms not rescue Legendre's formula as a tool for estimating $\pi (x)$?

2.13 • (Bonferroni inequalities.) Show that if inclusion–exclusion is truncated after the terms with $j$ sets, the result is an upper bound when $j$ is even and a lower bound when $j$ is odd. This observation was Brun's starting point (Chapter 6).

2.14 ◦ Prove the claim of §2.6 that Sundaram's sieve produces exactly the odd primes up to $2m + 1$. Show that it suffices to take $i \le  (\sqrt{2m + 1} - 1)/2$.

2.15 • Prove that Euler's linear sieve marks each composite $n \le  x$ exactly once. Implement it and use it to produce a table of smallest prime factors up to $10^{6}$.

2.16 • Using the table from Exercise 2.15, compute $\mu (n)$ for all $n \le  10^{6}$ and the partial sums $M(x)$, the sum of $\mu (n)$ over $n \le  x$. How large does $|M(x)|$ get, compared with $\sqrt{x}$? (Chapter 20 explains why this question is equivalent to the Riemann Hypothesis.)

2.17 • ($A$ sieve that works.) A number is squarefree if no $p^{2}$ divides it. Show by inclusion–exclusion that the number of squarefree $n \le  x$ is

$$
Q(x) = \sum_{d \le \sqrt{x}} \mu(d) \left\lfloor \frac{x}{d^2} \right\rfloor,
$$

and deduce that $Q(x) = (6/\pi ^{2} )x + O(\sqrt{x})$, using $\sum  \mu (d)/d^{2}  = 6/\pi ^{2}$ (Chapter 5). Why does the error term stay small here, when it ruins Legendre's formula?

2.18 • Redo the proof of Theorem 2.11 with $y = c \log  x$ for a constant $c$. What range of $c$ works, and does the bound improve?

2.19 • Adapt Theorem 2.9 to twin primes: show that the number of $n \le  x$ with $n$ and $n + 2$ both coprime to every odd prime up to $y$ is at most

$$
\frac{x}{2}\prod_{3 \le p \le y}\left(1 - \frac{2}{p}\right) + 3^{\pi(y)}.
$$

Deduce that the number of twin prime pairs up to $x$ is $O(x/(\log  \log  x)^{2} )$.

2.20 • Let $p \equiv  1 \pmod{4}$. Using Wilson's theorem (Exercise 1.21), show that $n = ((p - 1)/2)!$ satisfies $n^{2}  \equiv  -1 \pmod{p}$. Conclude that exactly two residue classes $\mathbin{\mathrm{mod}}  p$ consist of $n$ with $p | n^{2}  + 1$, as claimed in §2.6.

2.21 ◦ Generate the lucky numbers up to 100 by hand, and check that there are 23.

2.22 \symstar{} Implement a segmented sieve of Eratosthenes with a $\mathbin{\mathrm{mod}}$-30 wheel, and use it to compute $\pi (10^{9} )$. How long does it take, and how much memory does it use?

2.23 \symstar{} Implement Meissel's formula with a memoized $\varphi (x$, a) and compute $\pi (10^{9} )$ and $\pi (10^{10} )$. Compare the running time with Exercise 2.22. At what $x$ does Meissel's method become faster?

2.24 \symstar{} Count "lucky twins" (lucky numbers differing by 2) and twin primes up to $10^{6}$. Test the lucky Goldbach conjecture (every even number is a sum of two lucky numbers) up to $10^{5}$.

2.25 \symstar{} (History.) Meissel computed $\pi (10^{9} )$ by hand in 1885 and Lehmer corrected it by machine in 1959. Find out what aids each had, how long the computations took, and where Meissel's error is thought to have come from.

## 2.8 Notes and further reading

**Combinatorial prime counting.** J. C. Lagarias, V. S. Miller and A. M. Odlyzko, "Computing $\pi (x)$: the Meissel–Lehmer method," *Mathematics of Computation* 44 (1985), is the foundational modern paper and is readable with this chapter in hand. M. Deléglise and J. Rivat, "Computing $\pi (x)$: the Meissel, Lehmer, Lagarias, Miller, Odlyzko method," *Mathematics of Computation* 65 (1996), gives the refinements. Kim Walisch's *primecount* and *primesieve* programs are open source and well documented; reading their design notes is an education in how theory becomes fast code.

**Analytic prime counting.** J. C. Lagarias and A. M. Odlyzko, "Computing $\pi (x)$: an analytic method," *Journal of Algorithms* 8 (1987), proposed counting primes through the zeros of $\zeta$. D. Platt, "Computing $\pi (x)$ analytically," *Mathematics of Computation* 84 (2015), carried it out rigorously for $x = 10^{24}$. We return to this in Chapter 22.

**Sieve theory.** The standard introduction is H. Halberstam and $H$.-E. Richert, *Sieve Methods* (1974); a more recent and gentler one is A. C. Cojocaru and M. R. Murty, *An Introduction to Sieve Methods and Their Applications* (2005). J. Friedlander and H. Iwaniec, *Opera de Cribro* (2010), is the comprehensive modern treatise, and its title (Latin for "the work of the sieve") is a nod to Eratosthenes.

**Sieve algorithms.** A. O. L. Atkin and D. J. Bernstein, "Prime sieves using binary quadratic forms," *Mathematics of Computation* 73 (2004). C. Bays and R. H. Hudson, "The segmented sieve of Eratosthenes and primes in arithmetic progressions to $10^{12}$," *BIT* 17 (1977).

**Lucky numbers.** V. Gardiner, R. Lazarus, N. Metropolis and S. Ulam, "On certain sequences of integers defined by sieves," *Mathematics Magazine* 29 (1956). The "random sieve" of D. Hawkins (1958) is a probabilistic model of the primes that reproduces many of their statistical properties and is worth reading alongside Chapter 3's heuristics.

**Looking ahead.** Chapter 3 takes up the question that this chapter could answer only crudely: how fast does $\pi (x)$ grow? It begins with Gauss's guess, $\operatorname{li} (x)$, and with the data that made it convincing.

## Computational projects

**$P2.1$ A segmented sieve.** Write a segmented sieve of Eratosthenes that uses memory proportional to $\sqrt{x}$, and use it to count primes up to $10^{9}$ (the answer is 50,847,534). How does the running time grow with $x$?

**$P2.2$ Legendre and Meissel.** Implement $\varphi (x$, a) by the recursion of §2.3, with memoization, and use Meissel's formula to compute $\pi (10^{6} )$, $\pi (10^{8} )$ and $\pi (10^{10} )$. Compare speed and answers with `prime_pi` from Appendix $K$.

**$P2.3$ Four sieves.** Implement the sieves of Sundaram and Atkin and Euler's linear sieve, and time all four sieves up to $10^{7}$. Which is fastest in your language, and why?


# Chapter 3. Gauss's Guess

Near a large number $x$, about one integer in $\log  x$ is prime. Gauss noticed this as a teenager in the 1790s, and it is the most important single fact about the primes. This chapter presents the evidence, the two competing formulas of Gauss and Legendre, the function $\operatorname{li} (x)$ that turns Gauss's observation into a prediction, and the heuristic reasons to believe it. It ends by stating the Prime Number Theorem precisely, together with the deeper question of how large the error is, which leads to the Riemann Hypothesis.

Nothing in this chapter is proved except some calculus facts about $\operatorname{li} (x)$. The theorem itself is proved in Chapter 15, after the machinery of Parts II–IV is built. The aim here is to know exactly what we are trying to prove, and why it is believable.

**Notation.** Throughout, $\log$ denotes the natural logarithm, so $\log  e = 1$ and $\log  10 \approx  2.3026$. We write $f(x) \sim  g(x)$ when the ratio $f(x)/g(x)$ tends to 1 as $x \to  \infty$, and $f(x) = O(g(x))$ when $|f(x)| \le  C\cdot g(x)$ for some constant $C$ and all sufficiently large $x$. Short formulas appear inline in plain notation; anything longer is set as a display.

## 3.1 The data

Each time $x$ is multiplied by 10, the average spacing between primes below $x$ grows by almost exactly 2.30, which is $\log  10$. That one regularity, visible in the table below, is the whole content of Gauss's guess.

The ratio $x/\pi (x)$ is the average gap between consecutive primes up to $x$: up to 100 there are 25 primes, so on average one prime in every 4 integers.

| $x$ | $\pi (x)$ | $x/\pi (x)$ | increase over previous row |
| --- | --- | --- | --- |
| 10 | 4 | 2.50 |  |
| $10^{2}$ | 25 | 4.00 | 1.50 |
| $10^{3}$ | 168 | 5.95 | 1.95 |
| $10^{4}$ | 1,229 | 8.14 | 2.18 |
| $10^{5}$ | 9,592 | 10.43 | 2.29 |
| $10^{6}$ | 78,498 | 12.74 | 2.31 |
| $10^{7}$ | 664,579 | 15.05 | 2.31 |
| $10^{8}$ | 5,761,455 | 17.36 | 2.31 |
| $10^{9}$ | 50,847,534 | 19.67 | 2.31 |
| $10^{10}$ | 455,052,511 | 21.98 | 2.31 |
| $10^{11}$ | 4,118,054,813 | 24.28 | 2.31 |
| $10^{12}$ | 37,607,912,018 | 26.59 | 2.31 |

An average gap that grows by a fixed amount each time $x$ is multiplied by a fixed factor is a logarithm. If $x/\pi (x)$ increases by $\log  10 \approx  2.303$ for each factor of 10, then $x/\pi (x)$ is roughly $\log  x$ plus a constant, which suggests

$$
\pi(x) \approx \frac{x}{\log x - B}
$$

for some constant B. From the table, $x/\pi (x) - \log  x$ is about −1.08 at $x = 10^{6}$ and −1.04 at $10^{12}$, so $B$ appears to be a little more than 1, and slowly decreasing. Whether $B$ tends to a limit, and what that limit is, turns out to be a subtle question (§3.2).

### Density: primes per thousand

The average gap describes all primes up to $x$. Gauss looked instead at the *local* density, counting the primes in successive blocks of a thousand integers, which he called chiliads. If one integer in $\log  x$ is prime near $x$, a block of 1,000 starting at $x$ should contain about $1000/\log  x$ primes:

| Block | Primes in the block | $1000/\log  x$ |
| --- | --- | --- |
| $[10^{3} , 10^{3}  + 1000)$ | 135 | 144.8 |
| $[10^{4} , 10^{4}  + 1000)$ | 106 | 108.6 |
| $[10^{5} , 10^{5}  + 1000)$ | 81 | 86.9 |
| $[10^{6} , 10^{6}  + 1000)$ | 75 | 72.4 |
| $[10^{7} , 10^{7}  + 1000)$ | 61 | 62.0 |
| $[10^{8} , 10^{8}  + 1000)$ | 54 | 54.3 |
| $[10^{9} , 10^{9}  + 1000)$ | 49 | 48.3 |

Individual blocks fluctuate, because primes are distributed irregularly on the small scale, but the agreement is striking at every height. This is the form of the observation Gauss recorded, and it is the more natural one: it says that **the probability that a large integer $n$ is prime is about $1/\log  n$**. That is a statement about density, and summing a density gives a count, which leads directly to the logarithmic integral in §3.3.

## 3.2 Gauss and Legendre

Two formulas for $\pi (x)$ were proposed around 1800, one by Legendre in print and one by Gauss in private. Legendre's fitted the data available at the time slightly better; Gauss's turned out to be the right one.

### Legendre's formula

In his *Essai sur la théorie des nombres* (1798), Adrien-Marie Legendre proposed that $\pi (x)$ is approximately $x/(A \log  x + B)$ for constants A and B. In the second edition (1808) he fixed the constants by fitting tables of primes:

$$
\pi(x) \approx \frac{x}{\log x - 1.08366}.
$$

This is exactly the shape suggested by the table in §3.1, with $B = 1.08366$. It fits the data up to about $10^{6}$ remarkably well, and Legendre's tables did not go much further.

### Gauss's guess

Carl Friedrich Gauss never published his conjecture. In a letter of 24 December 1849 to the astronomer Johann Encke, he recalled that around 1792 or 1793, at the age of 15 or 16, he had studied the frequency of primes using tables of primes and logarithms, and had concluded that the density of primes near $x$ is $1/\log  x$. Counting primes is then summing a density, which gives

$$
\pi(x) \approx \int_2^x \frac{dt}{\log t}.
$$

In the letter Gauss compared his integral with the counts made from the best tables of his day, including Chernac's factor table to 1,000,000 and Burckhardt's to 3,000,000, and with Legendre's formula. He observed that Legendre's formula was slightly better at the small end, but that at the larger values his own integral was closer, and that the constant 1.08366 appeared to be drifting. He wrote that he had not been able to decide whether this drift was real.

### The verdict

It was real. Chebyshev proved in 1849–1850 that if $x/\pi (x) - \log  x$ tends to any limit at all, that limit must be −1, not −1.08366. In other words, the best constant $B$ in $x/(\log  x - B)$ is 1, and Legendre's value was an artifact of fitting small numbers. (We will see in §3.3 that $x/(\log  x - 1)$ is just the first two terms of the expansion of Gauss's integral.)

The table compares the three approximations with the true count:

| $x$ | $\pi (x)$ | $x/\log  x - \pi (x)$ | Legendre $- \pi (x)$ | $\operatorname{li} (x) - \pi (x)$ |
| --- | --- | --- | --- | --- |
| $10^{3}$ | 168 | −23 | 4 | 10 |
| $10^{6}$ | 78,498 | −6,116 | 45 | 130 |
| $10^{9}$ | 50,847,534 | −2,592,592 | 69,985 | 1,701 |
| $10^{12}$ | 37,607,912,018 | −1,416,705,193 | 60,615,397 | 38,263 |

At $10^{6}$, Legendre's formula is closer than $\operatorname{li} (x)$. By $10^{9}$ it is forty times worse, and at $10^{12}$ over a thousand times worse. The simple $x/\log  x$ is worst of all, off by almost 4% even at $10^{12}$. The chart below shows the same comparison as ratios.

The lesson is one this book returns to often: **$a$ formula fitted to data is not a law**. Gauss's integral came from a model ($a$ density of $1/\log  t$), not from a fit, and that is why it kept working beyond the data that suggested it.

![$\pi (x)$ values from §3.1; approximations computed with mpmath 1.3; Legendre’s constant 1.08366](fig3.pdf){width=95%}

## 3.3 The logarithmic integral

Gauss's integral defines a function, the logarithmic integral, which behaves like $x/\log  x$ to first order but carries an infinite tail of corrections. Those corrections explain why Legendre's constant looked right and was wrong.

### Definition

The integrand $1/\log  t$ blows up at $t = 1$, where $\log  t = 0$. The **logarithmic integral** is defined by passing over the singularity symmetrically, as a Cauchy principal value:

$$
\operatorname{li}(x) = \lim_{\varepsilon \to 0^+}\left(\int_0^{1-\varepsilon} \frac{dt}{\log t} + \int_{1+\varepsilon}^{x} \frac{dt}{\log t}\right), \qquad x > 1.
$$

The two pieces each diverge, to −∞ and +∞, but their sum has a limit (Exercise 3.6). Many authors prefer the **offset logarithmic integral**, which avoids the singularity by starting at 2:

$$
\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t} = \operatorname{li}(x) - \operatorname{li}(2), \qquad \operatorname{li}(2) = 1.04516\ldots
$$

The difference is a constant of about 1, which is irrelevant for the questions of this book, and we use $\operatorname{li}$ throughout. The function $\operatorname{li} (x)$ is negative for $1 < x < 1.45137\ldots$, passes through zero at that point (called Soldner's constant), and increases thereafter, with derivative $1/\log  x$.

### The asymptotic expansion

**Theorem 3.1.** For every fixed $n \ge  1$, as $x \to  \infty$,

$$
\operatorname{li}(x) = \frac{x}{\log x} + \frac{1!\,x}{(\log x)^2} + \frac{2!\,x}{(\log x)^3} + \cdots + \frac{(n-1)!\,x}{(\log x)^n} + O\!\left(\frac{x}{(\log x)^{n+1}}\right).
$$

*Proof.* Integrate by parts, differentiating $1/(\log  t)^{k}$ and integrating 1:

$$
\int_2^x \frac{dt}{(\log t)^k} = \frac{x}{(\log x)^k} - \frac{2}{(\log 2)^k} + k\int_2^x \frac{dt}{(\log t)^{k+1}}.
$$

Applying this for $k = 1$, 2, …, $n$ gives the $n$ main terms plus constants plus $n!$ times the integral of $1/(\log  t)^{n+1}$ from 2 to $x$. To bound that integral, split it at $\sqrt{x}$: the part from 2 to $\sqrt{x}$ is at most $\sqrt{x}/(\log  2)^{n+1}$, and on the part from $\sqrt{x}$ to $x$ we have $\log  t \ge$ ½ $\log  x$, so it is at most $2^{n+1} x/(\log  x)^{n+1}$. Both are $O(x/(\log  x)^{n+1} )$. $\blacksquare$

In particular, taking $n = 1$, **$\operatorname{li} (x) \sim  x/\log  x$**. So Gauss's integral and the simpler $x/\log  x$ make the same first-order prediction; they differ in how fast the ratio approaches 1.

### Why Legendre's constant was wrong

Expand Legendre's formula as a geometric series in $B/\log  x$:

$$
\frac{x}{\log x - B} = \frac{x}{\log x} + \frac{B\,x}{(\log x)^2} + \frac{B^2 x}{(\log x)^3} + \cdots
$$

Comparing with Theorem 3.1, the second terms agree exactly when $B = 1$. So if $\pi (x)$ is close to $\operatorname{li} (x)$, then the best Legendre-type constant is $B = 1$, which is Chebyshev's theorem in §3.2. For moderate $x$, however, the third term of $\operatorname{li}$ is $2x/(\log  x)^{3}$, larger than the $B^{2}  x/(\log  x)^{3}$ that $B = 1$ supplies, and a slightly larger $B$ compensates. That is precisely what Legendre's fit to small numbers did: $B = 1.08366$ imitates the higher-order terms of $\operatorname{li} (x)$ at $x$ near a million, and fails as $x$ grows.

### A divergent series that works

The expansion in Theorem 3.1 cannot be continued to an infinite series: the terms $(k - 1)! x/(\log  x)^{k}$ eventually grow, because $k!$ outgrows any power of $\log  x$. For every $x$, the full series **diverges**. Yet truncated at the right place it is extremely accurate. For $x = 10^{6}$, where $\log  x \approx  13.8$:

| Terms used | Partial sum | Error versus $\operatorname{li} (10^{6} ) = 78{,}627.55$ |
| --- | --- | --- |
| 1 | 72,382.41 | −6,245.14 |
| 2 | 77,621.63 | −1,005.92 |
| 4 | 78,544.78 | −82.77 |
| 8 | 78,621.01 | −6.54 |
| 13 | 78,627.22 | −0.33 |
| 14 | 78,627.90 | +0.35 |
| 21 | 78,637.26 | +9.71 |

The terms shrink until $k$ is about $\log  x \approx  14$, where the smallest term is 0.67, and then grow without bound. The best approximation comes from stopping at the smallest term, and its error is about the size of that term. Such **asymptotic series** were used by Euler, studied by Stieltjes and Poincaré, and are standard in physics. They are a useful counterexample to the instinct that a series is either convergent and useful or divergent and useless.

For computing $\operatorname{li} (x)$ exactly, a convergent series due to Ramanujan, among others, is better:

$$
\operatorname{li}(x) = \gamma + \log\log x + \sum_{n=1}^{\infty} \frac{(\log x)^n}{n \cdot n!}, \qquad x > 1,
$$

where $\gamma  = 0.57721\ldots$ is Euler's constant (Exercise 3.8).

## 3.4 Why $1/\log  x$?

The data say the density of primes near $x$ is $1/\log  x$. Three heuristic arguments explain why, with increasing precision. None is a proof, but the second is surprisingly close to one, and the third is the standard mental model of the primes used by working number theorists, along with its known flaws.

### Heuristic 1: the sieve

A number $n$ is prime when it is divisible by no prime $p \le  \sqrt{n}$. If divisibility by different primes were independent events, with probabilities $1/p$, the chance of surviving would be the product of $1 - 1/p$ over $p \le  \sqrt{n}$. Lemma 2.10 shows this product is at most $1/\log  \sqrt{n} = 2/\log  n$, and Mertens' theorem (Chapter 5) evaluates it as about $1.123/\log  n$.

So the sieve explains why the density decays like $1/\log  n$, and it gets the order of magnitude right. But as Chapter 2 showed, it gets the constant wrong by 12%. Independence fails for primes close to $\sqrt{n}$, and the heuristic cannot see the correct constant.

### Heuristic 2: factorials fix the constant

The exponent of a prime $p$ in $n!$ is Legendre's sum $\lfloor n/p\rfloor  + \lfloor n/p^{2} \rfloor  + \lfloor n/p^{3} \rfloor  + \cdots$ (Exercise 3.9). Taking logarithms of $n! = \prod  p$^(that exponent) gives an exact identity:

$$
\log n! = \sum_{p \le n} \left(\left\lfloor\frac{n}{p}\right\rfloor + \left\lfloor\frac{n}{p^2}\right\rfloor + \cdots\right)\log p.
$$

The left side is $n \log  n - n + O(\log  n)$ by Stirling's formula. On the right, replacing $\lfloor n/p\rfloor$ by $n/p$ and discarding the higher powers changes the sum by $O(n)$ (this takes some care; it is Mertens' first theorem, proved in Chapter 5). Dividing by $n$,

$$
\sum_{p \le n} \frac{\log p}{p} = \log n + O(1).
$$

This is a theorem, and it pins down the constant. Suppose the density of primes near $t$ is $c/\log  t$. Then the sum on the left would be approximately

$$
\int_2^n \frac{\log t}{t}\cdot\frac{c}{\log t}\,dt = c\log n + O(1),
$$

and matching with the theorem forces **$c = 1$**. The argument is not a proof of the Prime Number Theorem, because it assumes that a density exists. But it shows that *if* the primes have a density of the form $c/\log  t$, then $c$ must be 1. This is essentially Chebyshev's 1850 theorem, and the gap between "if the limit exists" and "the limit exists" took another 46 years to close.

### Heuristic 3: Cramér's random model

In 1936 Harald Cramér proposed modeling the primes as a random set. Declare each integer $n \ge  3$ to be "prime" independently with probability $1/\log  n$. Such a random set $S$ has these properties, with probability 1:

- **Counting.** The number of elements of $S$ up to $x$ is $\operatorname{li} (x) + O(\sqrt{x \log  \log  x})$, by the law of the iterated logarithm. The model predicts that $\pi (x) - \operatorname{li} (x)$ is roughly of size $\sqrt{x}$, a prediction the Riemann Hypothesis would confirm (§3.6).
- **Gaps.** The largest gap between consecutive elements up to $x$ is about $(\log  x)^{2}$. This is the source of Cramér's conjecture on prime gaps (§1.6).
- **Pairs.** The number of $n \le  x$ with $n$ and $n + 2$ both in $S$ is about $x/(\log  x)^{2}$.

The model is powerful and also demonstrably wrong in places, which makes it a fine teacher.

**Failure 1: it forgets divisibility.** In Cramér's model, $n$ and $n + 1$ are both "prime" about $x/(\log  x)^{2}$ times, but for actual primes this happens only once (2 and 3). For twin primes the model predicts $x/(\log  x)^{2}$, while the Hardy–Littlewood conjecture (§1.6), which agrees with all data, predicts $1.32 x/(\log  x)^{2}$. The constant $1.32 = 2C_{2}$ comes from local conditions modulo small primes that a structureless random model cannot see.

**Failure 2: short intervals (Maier, 1985).** The model predicts that any interval $[x, x + (\log  x)^{2} ]$ contains about $\log  x$ primes. Helmut Maier proved that this is false: there are infinitely many such intervals with noticeably more primes than predicted, and infinitely many with noticeably fewer. The cause is again divisibility by small primes, which correlates the primality of nearby integers. Granville's refinement of the model, which builds in small-prime divisibility, suggests that maximal gaps can be as large as about $1.12 (\log  x)^{2}$, slightly larger than Cramér predicted.

The moral is the same as with sieves. Randomness explains the density and the size of fluctuations, but the arithmetic structure of the primes, which the zeta function captures, controls the fine details.

## 3.5 The Prime Number Theorem

Gauss's guess, made precise, is the theorem this book proves in Chapter 15.

**Theorem 3.2 (Prime Number Theorem; Hadamard and de la Vallée Poussin, 1896).**

$$
\pi(x) \sim \frac{x}{\log x}, \qquad\text{that is,}\qquad \lim_{x \to \infty} \frac{\pi(x)\,\log x}{x} = 1.
$$

Jacques Hadamard and Charles de la Vallée Poussin proved it independently in the same year, both building on Riemann's 1859 paper; both lived into their nineties, giving rise to the legend that proving the Prime Number Theorem confers longevity.

### Equivalent forms

The theorem can be stated in several ways, all equivalent. Each is useful somewhere in this book.

1. **With $\operatorname{li}$.** Since $\operatorname{li} (x) \sim  x/\log  x$ (Theorem 3.1), the theorem is equivalent to $\pi (x) \sim  \operatorname{li} (x)$.
2. **The $n$-th prime.** Writing $p_{n}$ for the $n$-th prime, the theorem is equivalent to

   $$
p_n \sim n \log n.
$$

   (Set $x = p_{n}$, so $\pi (x) = n$; then $n \sim  p_{n} /\log  p_{n}$, and taking logarithms shows $\log  p_{n}  \sim  \log  n$. Exercise 3.11 completes the argument.) For example, the billionth prime is 22,801,763,489, while $n \log  n \approx  20.7$ billion; the refinement $n(\log  n + \log  \log  n - 1) \approx  22.8$ billion is far better.
3. **Weighted by logarithms.** With Chebyshev's function $\theta (x)$, the sum of $\log  p$ over primes $p \le  x$, the theorem is equivalent to $\theta (x) \sim  x$ (Chapter 13). This is the form that the proof in Chapter 15 actually establishes.
4. **Probability.** The proportion of integers up to $x$ that are prime is asymptotic to $1/\log  x$. For instance, about one 100-digit number in 230 is prime, which is why random search for large primes, the first step in generating cryptographic keys, is efficient.

### What \~ means, and what it does not

The statement $f \sim  g$ says that the *relative* error $|f - g|/g$ tends to zero. It says nothing about the *absolute* error $|f - g|$, which can tend to infinity. Two examples make this vivid:

- **Both are right.** The functions $x/\log  x$ and $\operatorname{li} (x)$ are both asymptotic to $\pi (x)$. Yet their difference is about $x/(\log  x)^{2}$, which tends to infinity; at $x = 10^{12}$ it is about 1.4 billion. The Prime Number Theorem cannot distinguish between them.
- **So is a silly one.** The function $x/(\log  x - 1000)$ is also asymptotic to $\pi (x)$, although it is negative for all $x < e^{1000}$ and useless for any $x$ anyone will ever compute with.

This is why the theorem, though it settles Gauss's question to first order, leaves the real question open. Which approximation is best, and how big is the error? Section 3.6 shows that $\operatorname{li} (x)$ is by far the best simple choice, and Chapter 20 shows that the size of $\pi (x) - \operatorname{li} (x)$ is governed by the Riemann Hypothesis.

### What the theorem does not say about short intervals

From $\pi (x) \sim  x/\log  x$ one can deduce that the number of primes in $[x, 2x]$ is asymptotic to $x/\log  x$ (Exercise 3.12). But the theorem says nothing about much shorter intervals, such as $[x, x + \sqrt{x}]$. Whether every such interval contains a prime is unknown; it would follow from the Riemann Hypothesis, up to a logarithmic factor in the length. The best unconditional result (Baker, Harman and Pintz, 2001) guarantees, for all large $x$, a prime in

$$
\left[\,x,\; x + x^{0.525}\,\right].
$$

## 3.6 How good is $\operatorname{li} (x)$?

The error $\operatorname{li} (x) - \pi (x)$ is astonishingly small: at $x = 10^{29}$ it is about 4.6 trillion, while $\pi (x)$ is about $1.5 \times  10^{27}$, so the relative error is three parts in a thousand trillion. Better still, it follows a recognizable pattern, which Riemann explained and which leads straight to the Riemann Hypothesis.

### The size of the error

Compare the error with $\sqrt{x}/\log  x$:

| $x$ | $\operatorname{li} (x) - \pi (x)$ | $\sqrt{x}/\log  x$ | ratio |
| --- | --- | --- | --- |
| $10^{3}$ | 9.6 | 4.6 | 2.10 |
| $10^{6}$ | 129.5 | 72.4 | 1.79 |
| $10^{9}$ | 1,701 | 1,526 | 1.11 |
| $10^{12}$ | 38,263 | 36,191 | 1.06 |
| $10^{29}$ | $4.55 \times  10^{12}$ | $4.74 \times  10^{12}$ | 0.96 |

Across 26 orders of magnitude the ratio stays close to 1. The error in Gauss's approximation grows, but only about as fast as $\sqrt{x}/\log  x$, the square root of the main term's growth. (The value of $\pi (10^{29} )$ comes from the computation of Walisch and Baugh described in §2.4.)

### Riemann's correction

Why $\sqrt{x}/\log  x$? Riemann's answer, given in 1859, is that $\operatorname{li} (x)$ does not naturally count primes. It counts prime *powers*, each $p^{k}$ weighted by $1/k$. Define

$$
J(x) = \pi(x) + \tfrac12\,\pi\!\left(x^{1/2}\right) + \tfrac13\,\pi\!\left(x^{1/3}\right) + \cdots,
$$

which counts primes with weight 1, squares of primes with weight 1/2, cubes with weight 1/3, and so on. Riemann's theory (Chapter 19) shows that $J(x)$, not $\pi (x)$, is the function closest to $\operatorname{li} (x)$. Then $\pi (x) \approx  \operatorname{li} (x) -$ ½ $\operatorname{li} (\sqrt{x})$, and the subtracted term ½ $\operatorname{li} (\sqrt{x})$ is about $\sqrt{x}/\log  x$, exactly the offset in the table. Inverting the relation between $J$ and $\pi$ with the Möbius function (Exercise 2.5) gives **Riemann's function**:

$$
R(x) = \sum_{n=1}^{\infty} \frac{\mu(n)}{n}\,\operatorname{li}\!\left(x^{1/n}\right) = \operatorname{li}(x) - \tfrac12\operatorname{li}\!\left(x^{1/2}\right) - \tfrac13\operatorname{li}\!\left(x^{1/3}\right) - \tfrac15\operatorname{li}\!\left(x^{1/5}\right) + \tfrac16\operatorname{li}\!\left(x^{1/6}\right) - \cdots
$$

Its errors are much smaller:

| $x$ | $\operatorname{li} (x) - \pi (x)$ | $R(x) - \pi (x)$ |
| --- | --- | --- |
| $10^{6}$ | 129.5 | 29.4 |
| $10^{9}$ | 1,701 | −78.6 |
| $10^{12}$ | 38,263 | −1,475.8 |
| $10^{29}$ | $4.55 \times  10^{12}$ | $-3.36 \times  10^{11}$ |

The remaining error $R(x) - \pi (x)$ has no fixed sign; it oscillates. Riemann's explicit formula expresses it as a sum of waves, one for each zero of the zeta function. That is the subject of Chapters 19 and 22.

### Littlewood's theorem and Skewes' number

In every computation ever made, $\operatorname{li} (x) > \pi (x)$. Gauss believed this always holds, and so did Riemann, judging from his remarks. In 1914 John Edensor Littlewood proved that it is false: **$\operatorname{li} (x) - \pi (x)$ changes sign infinitely often**. His proof gave no idea where the first sign change occurs.

Littlewood's student Stanley Skewes found the first explicit bound, under the assumption of the Riemann Hypothesis, in 1933:

$$
x < 10^{10^{10^{34}}}.
$$

In 1955 he removed the hypothesis at the cost of a larger bound, about 10 raised to 10 raised to 10 raised to 964. These "Skewes numbers" were long cited as the largest numbers ever to appear in a serious proof. Later work brought the bound down dramatically: Lehman (1966) to about $1.65 \times  10^{1165}$, te Riele (1987) to about $7 \times  10^{370}$, and Bays and Hudson (2000) to about $1.4 \times  10^{316}$, where a sign change is now known to occur. On the other side, Büthe (2015) verified that $\operatorname{li} (x) > \pi (x)$ for every $x$ up to $10^{19}$.

The pattern from Chapter 1, a regularity that holds for every case anyone can compute and then fails, appears here in its most dramatic form. Rubinstein and Sarnak (1994) explained why, assuming the Riemann Hypothesis: the error $\pi (x) - \operatorname{li} (x)$ behaves like −½ $\operatorname{li} (\sqrt{x})$ plus an oscillating sum of waves, and the waves overpower the negative offset only for a logarithmic proportion of about $2.6 \times  10^{-7}$ of all $x$.

### The real question

The Prime Number Theorem says that $\operatorname{li} (x) - \pi (x)$ is small *compared with* $\pi (x)$. The data say that it is of order $\sqrt{x}/\log  x$. Helge von Koch proved in 1901 that the following statement,

$$
\pi(x) = \operatorname{li}(x) + O\!\left(\sqrt{x}\,\log x\right),
$$

is **equivalent to the Riemann Hypothesis**. So the question that began with a teenager counting primes in chiliads, "how good is Gauss's guess?", is the same question as the most famous unsolved problem in mathematics. The rest of this book builds the tools to understand why.

## 3.7 Exercises

3.1 ◦ Using only the pattern in the table of §$3.1 (x/\pi (x)$ grows by $\log  10$ for each factor of 10), predict $\pi (10^{13} )$. Compare with the true value 346,065,536,839.

3.2 ◦ Find the primes in \[10,000, 11,000) with a sieve, and check that there are 106.

3.3 ◦ Show that $\operatorname{li} '(x) = 1/\log  x$ for $x > 1$, that $\operatorname{li}$ is increasing on (1, ∞), and that $\operatorname{li} (x) < 0$ for $1 < x < 1.45137\ldots$.

3.4 • Show that $\operatorname{li} (x) - x/\log  x \sim  x/(\log  x)^{2}$. Deduce that the difference between the two approximations to $\pi (x)$ tends to infinity, as claimed in §3.5.

3.5 • Show that

$$
\frac{x}{\log x - 1} - \operatorname{li}(x) = -\frac{x}{(\log x)^3} + O\!\left(\frac{x}{(\log x)^4}\right).
$$

For which constant $B$ does $x/(\log  x - B)$ agree with $\operatorname{li} (x)$ to within $O(x/(\log  x)^{4} )$? Is there one?

3.6 • Show that the principal value defining $\operatorname{li} (x)$ exists. (Hint: near $t = 1$, write $1/\log  t = 1/(t - 1) + h(t)$ where $h$ is continuous, and note that the principal value of the integral of $1/(t - 1)$ across $t = 1$ is finite.)

3.7 • In the asymptotic series of Theorem 3.1, show that the terms $(k - 1)! x/(\log  x)^{k}$ are smallest when $k$ is about $\log  x$, and that the smallest term is approximately $\sqrt{2\pi /\log  x}$, using Stirling's formula. Conclude that the optimally truncated series approximates $\operatorname{li} (x)$ with an error that stays bounded as $x$ grows.

3.8 • Derive Ramanujan's series for $\operatorname{li} (x)$ in §3.3. (Substitute $t = e^{u}$ to write $\operatorname{li} (x)$ as a principal value integral of $e^{u} /u$, expand $e^{u}$ in a power series, and use the integral of $(e^{u}  - 1)/u$.)

3.9 ◦ (Legendre's formula for factorials.) Show that the exponent of the prime $p$ in $n!$ is $\lfloor n/p\rfloor  + \lfloor n/p^{2} \rfloor  + \lfloor n/p^{3} \rfloor  + \cdots$. How many zeros does 1000! end with?

3.10 • Show that every prime $p$ with $n < p \le  2n$ divides the binomial coefficient $C(2n, n)$, and deduce that the product of all such primes is at most $4^{n}$. This is the first step of Chebyshev's theorem in Chapter 13.

3.11 • Prove that the Prime Number Theorem is equivalent to $p_{n}  \sim  n \log  n$.

3.12 • Assuming the Prime Number Theorem, show that $\pi (2x) - \pi (x) \sim  x/\log  x$. Show also that it implies, for every $\varepsilon  > 0$, that there is a prime between $x$ and $(1 + \varepsilon )x$ for all sufficiently large $x$.

3.13 ◦ Compute $R(100)$ and $R(1000)$ to two decimal places using the first few terms of its series, and compare with $\pi (100) = 25$ and $\pi (1000) = 168$.

3.14 • Show that $J(x)$ is a finite sum for each $x$, and prove the inversion formula

$$
\pi(x) = \sum_{n=1}^{\infty} \frac{\mu(n)}{n}\, J\!\left(x^{1/n}\right).
$$

Explain why this suggests $R(x)$ as an approximation to $\pi (x)$.

3.15 • In Cramér's model, let $S(x)$ count the random "primes" up to $x$. Show that its expected value is $\operatorname{li} (x) + O(1)$ and its variance is at most $\operatorname{li} (x)$. What size of fluctuation does this suggest for $S(x) - \operatorname{li} (x)$?

3.16 • In Cramér's model, compute the expected number of $n \le  x$ with $n$ and $n + 2$ both in the random set. Then modify the model so that only odd $n$ can be "prime", each with probability $2/\log  n$. What does the modified model predict for twin pairs, and how does it compare with the Hardy–Littlewood constant $2C_{2}  \approx  1.32$?

3.17 • Use Mertens' estimate for $\prod (1 - 1/p)$ quoted in §2.5 to show that the sieve heuristic of §3.4 predicts $\pi (x) \sim  2e^{-\gamma }  x/\log  x$. Combine with the Prime Number Theorem to quantify the failure of independence.

3.18 \symstar{} Plot $\operatorname{li} (x) - \pi (x)$ and $R(x) - \pi (x)$ for $x$ up to $10^{8}$, sampling at least a thousand points. Describe the shape of each curve.

3.19 \symstar{} Rosser and Schoenfeld, and later Dusart, proved explicit inequalities such as $p_{n}  > n(\log  n + \log  \log  n - 1)$ for all $n \ge  2$. Test this inequality numerically up to $n = 10^{7}$, and find how close the two sides come.

3.20 \symstar{} For $x$ near $10^{8}$, count the primes in many intervals $[x, x + (\log  x)^{2} ]$. Compare the histogram of counts with a Poisson distribution of mean $\log  x$, as Cramér's model predicts. (Gallagher proved in 1976 that the Hardy–Littlewood conjectures imply this Poisson behavior for intervals of length a constant times $\log  x$.)

3.21 \symstar{} (History.) Read an English translation of Gauss's 1849 letter to Encke. Which tables did Gauss use, what discrepancies did he note between his counts and his integral, and how do his counts compare with the true values?

## 3.8 Notes and further reading

**Gauss's letter.** The 1849 letter to Encke is printed in Gauss's *Werke*, volume 2, and an English translation by Yuri Tschinkel, "About the cover: on the distribution of primes — Gauss' tables," appeared in the *Bulletin of the American Mathematical Society* 43 (2006). It is short and worth reading in full.

**History of the Prime Number Theorem.** L. J. Goldstein, "A history of the prime number theorem," *American Mathematical Monthly* 80 (1973), is a lively account from Gauss to Hadamard and de la Vallée Poussin. H. M. Edwards, *Riemann's Zeta Function* (1974), covers Riemann's contribution in depth and includes a translation of the 1859 paper.

**Random models.** H. Cramér, "On the order of magnitude of the difference between consecutive prime numbers," *Acta Arithmetica* 2 (1936). A. Granville, "Harald Cramér and the distribution of prime numbers," *Scandinavian Actuarial Journal* (1995), discusses Maier's theorem and the refined model. T. Tao's blog essay "Structure and randomness in the prime numbers" is an accessible modern perspective.

**Skewes' number and the sign of $\operatorname{li} (x) - \pi (x)$.** M. Rubinstein and P. Sarnak, "Chebyshev's bias," *Experimental Mathematics* 3 (1994), explains both this phenomenon and the prime races of §1.5. C. Bays and R. H. Hudson, "A new bound for the smallest $x$ with $\pi (x) > \operatorname{li} (x)$," *Mathematics of Computation* 69 (2000). J. Büthe, "An analytic method for bounding $\psi (x)$," *Mathematics of Computation* 87 (2018), contains the verification to $10^{19}$.

**Asymptotic series.** N. $G$. de Bruijn, *Asymptotic Methods in Analysis* (1958), is a classic and readable source for the theory behind Theorem 3.1 and Exercise 3.7.

**Looking ahead.** Part II begins the proof. Chapter 4 develops the theory of infinite series needed to handle sums like $\sum  1/n^{s}$ rigorously, and Chapter 5 uses it to prove Euler's product formula, the bridge between the integers and the primes.

## Computational projects

**$P3.1$ Gauss's table.** For $x = 10^{k}$, $k \le  10$, tabulate $\pi (x)$ (from `prime_pi`), $x/\log  x$, Legendre's formula, $\operatorname{li} (x)$ and Riemann's $R(x)$ (from mpmath), with relative errors. Which approximation wins at each $x$?

**$P3.2$ Primes per chiliad.** Count primes in each block of 1,000 integers up to $10^{7}$, as Gauss did, and plot the counts against $1000/\log  x$. How large are the fluctuations, compared with $\sqrt{1000/\log  x}$?

**$P3.3$ Cramér's model.** Simulate random sets in which each $n$ is included with probability $1/\log  n$, and compare their counts and largest gaps up to $10^{7}$ with the primes.



```{=latex}
\part[Series and Products]{Series and Products\\[2.5em]\parbox{0.8\textwidth}{\normalfont\normalsize\itshape\raggedright Part II builds the first bridge between the integers and analysis. Chapter 4 makes infinite series rigorous, because every later argument rearranges, multiplies or differentiates them. Chapter 5 uses that rigor to prove Euler's product, which turns unique factorization into an identity between a sum over all integers and a product over primes, and from it Mertens' theorems on the density of primes. Chapter 6 asks how far elementary sieves can go, and finds a precise limit, the parity barrier, which explains why the Prime Number Theorem needs a different tool: complex analysis.}}
```


# Chapter 4. Infinite Series

The zeta function is defined by an infinite series, Euler's product by an infinite product, and every key step in the proof of the Prime Number Theorem rearranges, multiplies or differentiates such expressions. This chapter builds the rules that make those steps safe, and shows by counterexample what goes wrong without them.

Readers who have taken a course in real analysis can skim most of this chapter, but should read §4.3 (which introduces Euler's constant $\gamma$), §4.5 (Dirichlet products, used constantly from Chapter 5 on), and the counterexamples in §4.4 and §4.6. Everything here concerns real numbers; Chapter 7 extends it to complex numbers with almost no change, because the proofs use only absolute values.

The chapter's guiding principle can be stated in one line: **absolutely convergent series behave like finite sums; other series do not.** Most of what follows is the proof of the first half and examples of the second.

## 4.1 Sequences, limits and completeness

A sequence converges when its terms eventually stay as close as we like to a single number. Making "eventually" and "as close as we like" precise took mathematicians until the 1820s, and the precise version is what lets us trust the manipulations of later chapters.

**Definition 4.1.** $A$ sequence $a_{1}$, $a_{2}$, $a_{3}$, … of real numbers **converges** to the limit $L$ if for every $\varepsilon  > 0$ there is an $N$ such that

$$
|a_n - L| < \varepsilon \qquad \text{for all } n \ge N.
$$

We write $a_{n}  \to  L$, or $\lim  a_{n}  =$ L. A sequence that converges to no limit **diverges**.

The definition, due in this form to Cauchy (1821) and sharpened by Weierstrass, replaces the vague "$a_{n}$ gets close to $L$" with a game: you name a tolerance $\varepsilon$, and I must find a point $N$ beyond which every term is within $\varepsilon$ of L. For example, $a_{n}  = 1/n$ converges to 0: given $\varepsilon$, take $N > 1/\varepsilon$. The sequence $a_{n}  = (-1)^{n}$ diverges: no single $L$ is within 1/2 of both 1 and −1.

### Completeness

To prove that a sequence converges, we usually do not know its limit in advance. The question "is $\zeta (3) = 1 + 1/8 + 1/27 + \cdots$ a number?" makes sense even though nobody knows a formula for $\zeta (3)$. What guarantees an answer is a property of the real numbers themselves.

**Axiom 4.2 (Completeness).** Every nonempty set of real numbers that is bounded above has a least upper bound.

**Theorem 4.3 (Monotone convergence).** $A$ sequence that is increasing and bounded above converges, to the least upper bound of its terms.

*Proof.* Let $L$ be the least upper bound of the terms. Given $\varepsilon  > 0$, the number $L - \varepsilon$ is not an upper bound, so some term $a_{N}$ exceeds it. Since the sequence increases, every later term lies between $a_{N}$ and L. So $|a_{n}  - L| < \varepsilon$ for $n \ge  N$. $\blacksquare$

This theorem settles convergence for every series of positive terms whose partial sums are bounded, which covers $\zeta (s)$, the sum of $n^{-s}$ (named in §4.3), for $s > 1$ and most series in this book.

**$A$ counterexample: the rationals are not complete.** The decimal approximations 1, 1.4, 1.41, 1.414, 1.4142, … to √2 form an increasing sequence of rational numbers, bounded above by 2. Within the rational numbers it has no limit, because √2 is irrational (Exercise 1.5). Completeness is a genuine property of $\mathbb{R}$, not a consequence of the other rules of arithmetic, and analysis cannot be done over $\mathbb{Q}$.

### Cauchy sequences

A second criterion detects convergence without naming the limit.

**Theorem 4.4 (Cauchy criterion).** $A$ sequence $(a_{n} )$ converges if and only if for every $\varepsilon  > 0$ there is an $N$ such that $|a_{m}  - a_{n} | < \varepsilon$ for all $m$, $n \ge  N$.

Such a sequence is called $a$ **Cauchy sequence**: its terms bunch together, rather than approaching a named point. That convergent sequences are Cauchy is immediate from the triangle inequality. The converse uses completeness; the proof (Exercise 4.3) shows that a Cauchy sequence is bounded, that it has a convergent subsequence, and that the whole sequence must follow that subsequence. In $\mathbb{Q}$ the converse fails, by the same √2 example.

## 4.2 Series

An infinite series is a sequence in disguise: the sequence of its partial sums. All questions about series reduce to questions about those sums, and the first examples already show the two behaviors that matter for primes: the geometric series converges, and the harmonic series does not.

**Definition 4.5.** Given numbers $a_{1}$, $a_{2}$, …, the **partial sums** of the series $\sum  a_{n}$ are

$$
S_N = a_1 + a_2 + \cdots + a_N = \sum_{n=1}^{N} a_n.
$$

The series **converges** to $S$ if $S_{N}  \to  S$, and then we write $\sum  a_{n}  =$ S. Otherwise it **diverges**.

Applying the Cauchy criterion (Theorem 4.4) to partial sums gives a test that needs no limit: $\sum  a_{n}$ converges if and only if the blocks $a_{m+1}  + \cdots  + a_{n}$ can be made as small as we like by taking $m$ and $n$ large. In particular, taking $n = m + 1$:

**Corollary 4.6 (Term test).** If $\sum  a_{n}$ converges, then $a_{n}  \to  0$.

The converse is false, and the main counterexample below is the most important divergent series in this book.

### The geometric series

**Theorem 4.7.** For real $r$, the series $1 + r + r^{2}  + \cdots$ converges exactly when $|r| < 1$, and then

$$
\sum_{n=0}^{\infty} r^n = \frac{1}{1-r}.
$$

*Proof.* Multiplying the partial sum by $1 - r$ telescopes it: $(1 - r)(1 + r + \cdots  + r^{N} ) = 1 - r^{N+1}$. For $|r| < 1$, the power $r^{N+1}$ tends to 0. For $|r| \ge  1$ the terms do not tend to 0, so the series diverges by the term test. $\blacksquare$

The geometric series is the source of every Euler product: in Chapter 5, the factor for the prime $p$ is the geometric series $1 + p^{-s}  + p^{-2s}  + \cdots  = 1/(1 - p^{-s} )$.

### Telescoping

Pietro Mengoli observed in 1650 that

$$
\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = \sum_{n=1}^{\infty}\left(\frac1n - \frac1{n+1}\right) = 1,
$$

since the partial sums equal $1 - 1/(N + 1)$. In the same book he asked for the sum of the reciprocal squares, $1 + 1/4 + 1/9 + \cdots$. That question, the **Basel problem**, resisted the Bernoullis and Leibniz for 84 years, until Euler answered it in 1734 (Chapter 5).

### The harmonic series diverges

**Theorem 4.8 (Oresme, $c$. 1350).** The harmonic series $1 + 1/2 + 1/3 + 1/4 + \cdots$ diverges.

*Proof.* Group the terms in blocks ending at powers of 2:

$$
1 + \frac12 + \left(\frac13 + \frac14\right) + \left(\frac15 + \cdots + \frac18\right) + \left(\frac19 + \cdots + \frac1{16}\right) + \cdots
$$

The block ending at $2^{k}$ has $2^{k-1}$ terms, each at least $1/2^{k}$, so each block is at least 1/2. The partial sum up to $2^{k}$ is therefore at least $1 + k/2$, which is unbounded. $\blacksquare$

Nicole Oresme's proof, written in the fourteenth century, is one of the oldest arguments in analysis that is still taught in its original form. It shows that **terms tending to zero do not guarantee convergence**: the harmonic terms tend to zero, but not fast enough.

The divergence is extremely slow. The partial sums are close to $\log  N$ (§4.3), so the first million terms sum to about 14.4, and reaching a partial sum of 100 takes about $1.5 \times  10^{43}$ terms. No computer could ever observe the divergence; only proof can. Through Euler's product, this one divergence is equivalent to the existence of infinitely many primes (Chapter 5).

## 4.3 Comparison and the integral test

For series of positive terms, convergence is decided by comparison: with another series, or with an integral. The integral comparison is precise enough to give the exact rate at which the harmonic series diverges, and it produces Euler's constant $\gamma$, which recurs throughout the book.

**Theorem 4.9 (Comparison test).** Suppose $0 \le  a_{n}  \le  b_{n}$ for all $n$. If $\sum  b_{n}$ converges, so does $\sum  a_{n}$. If $\sum  a_{n}$ diverges, so does $\sum  b_{n}$.

*Proof.* The partial sums of $\sum  a_{n}$ increase and are bounded by $\sum  b_{n}$, so they converge by Theorem 4.3. The second statement is the contrapositive of the first. $\blacksquare$

### The integral test

**Theorem 4.10.** Let $f$ be positive and decreasing on \[1, ∞). Then for every $N \ge  1$,

$$
\int_1^{N+1} f(x)\,dx \;\le\; \sum_{n=1}^{N} f(n) \;\le\; f(1) + \int_1^{N} f(x)\,dx.
$$

In particular, $\sum  f(n)$ converges if and only if the integral of $f$ over \[1, ∞) is finite.

*Proof.* On $[n, n + 1]$, a decreasing $f$ lies between $f(n + 1)$ and $f(n)$. Integrating, $f(n + 1) \le  \int  f \le  f(n)$ over $[n, n + 1]$. Summing the right inequality for $n = 1$, …, $N$ gives the lower bound; summing the left one for $n = 1$, …, $N - 1$ and adding $f(1)$ gives the upper bound. $\blacksquare$

The picture behind the proof is a staircase of rectangles of width 1, lying above the graph of $f$ on one side of each step and below it on the other. Every estimate of this kind in the book, including Chapter 12's continuation of $\zeta$, is a refinement of this picture.

**Corollary $4.11 (p$-series).** For real $s$, the series $\sum  1/n^{s}$ converges if and only if $s > 1$, and then

$$
\frac{1}{s-1} \;\le\; \sum_{n=1}^{\infty} \frac{1}{n^s} \;\le\; \frac{s}{s-1}.
$$

*Proof.* For $s > 0$ apply Theorem 4.10 to $f(x) = x^{-s}$: the integral of $x^{-s}$ from 1 to ∞ is $1/(s - 1)$ when $s > 1$ and infinite when $s \le  1$. Letting $N \to  \infty$ in the two-sided bound gives the inequalities. For $s \le  0$ the terms do not tend to 0. $\blacksquare$

The function defined by this series for $s > 1$ is the **Riemann zeta function** $\zeta (s)$. The corollary already shows its most important feature: $\zeta (s)$ blows up like $1/(s - 1)$ as $s$ decreases to 1. That pole is the analytic source of the Prime Number Theorem (Chapter 15).

### Euler's constant

Applied to $f(x) = 1/x$, the integral test shows the harmonic numbers $H_{n}  = 1 + 1/2 + \cdots  + 1/n$ lie between $\log (n + 1)$ and $1 + \log  n$. The difference $H_{n}  - \log  n$ has a limit.

**Theorem 4.12.** The limit

$$
\gamma = \lim_{N \to \infty}\left(1 + \frac12 + \cdots + \frac1N - \log N\right) = 0.5772156649\ldots
$$

exists, and $0 < H_{n}  - \log  n - \gamma  \le  1/n$.

*Proof.* Let $d_{n}  = H_{n}  - \log  n$. Then $d_{n}  > 0$ by the lower bound above, and

$$
d_n - d_{n+1} = \log\!\left(1 + \frac1n\right) - \frac{1}{n+1} > 0,
$$

because the integral of $1/x$ over $[n, n + 1]$ exceeds $1/(n + 1)$. So $d_{n}$ decreases and is bounded below, and converges by Theorem 4.3 (applied to $-d_{n}$). Since $\log (1 + 1/n) < 1/n$, each difference $d_{n}  - d_{n+1}$ is less than $1/n - 1/(n + 1)$. Summing these from $n$ onward telescopes to $1/n$, which bounds $d_{n}  - \gamma$. $\blacksquare$

The approach is fast, with error close to $1/(2n)$:

| $n$ | $H_{n}$ | $H_{n}  - \log  n$ | $H_{n}  - \log  n - \gamma$ |
| --- | --- | --- | --- |
| 10 | 2.928968 | 0.626383 | 0.049167 |
| 100 | 5.187378 | 0.582207 | 0.004992 |
| 1,000 | 7.485471 | 0.577716 | 0.000500 |
| $10^{6}$ | 14.392727 | 0.577216 | 0.0000005 |

Euler introduced $\gamma$ in 1734 and computed it to sixteen decimal places by hand, using a method (Euler–Maclaurin summation, Chapter 12) far more efficient than the definition. Despite its ubiquity, almost nothing is known about its arithmetic: **it is not known whether $\gamma$ is irrational**. In this book $\gamma$ reappears in Mertens' theorem on $\prod (1 - 1/p)$ (Chapter 5), in the expansion of $\zeta (s)$ near $s = 1$ (Chapter 12), and in Ramanujan's series for $\operatorname{li} (x)$ (§3.3).

## 4.4 Absolute and conditional convergence

A series whose absolute values converge can be rearranged without changing its sum. A series that converges only thanks to cancellation can be rearranged to sum to anything at all. This dichotomy, discovered by Dirichlet and Riemann, is the reason the book always checks absolute convergence before manipulating a series.

**Definition 4.13.** The series $\sum  a_{n}$ converges **absolutely** if $\sum  |a_{n} |$ converges. It converges **conditionally** if it converges but not absolutely.

**Theorem 4.14.** An absolutely convergent series converges, and $|\sum  a_{n} | \le  \sum  |a_{n} |$.

*Proof.* By the triangle inequality, $|a_{m+1}  + \cdots  + a_{n} | \le  |a_{m+1} | + \cdots  + |a_{n} |$. The right side becomes small for large $m$ and $n$, because $\sum  |a_{n} |$ is Cauchy; hence so does the left, and $\sum  a_{n}$ converges by the Cauchy criterion. $\blacksquare$

### Alternating series

**Theorem 4.15 (Leibniz's test).** If $b_{1}  \ge  b_{2}  \ge  b_{3}  \ge  \cdots  \ge  0$ and $b_{n}  \to  0$, then the series $b_{1}  - b_{2}  + b_{3}  - b_{4}  + \cdots$ converges to a sum $S$, and every partial sum is within the next term of $S$:

$$
\left|S - S_N\right| \le b_{N+1}.
$$

*Proof.* The even partial sums $S_{2}$, $S_{4}$, … increase, since each step adds $b_{2k+1}  - b_{2k+2}  \ge  0$. The odd partial sums decrease. Every even partial sum is below every odd one, so both sequences converge by Theorem 4.3, and their limits agree because $S_{2k+1}  - S_{2k}  = b_{2k+1}  \to  0$. The limit $S$ lies between any two consecutive partial sums, which gives the error bound. $\blacksquare$

The **alternating harmonic series** is the standard example:

$$
1 - \frac12 + \frac13 - \frac14 + \cdots = \log 2.
$$

To see the value, note that the partial sum with $2n$ terms equals $H_{2n}  - H_{n}$, after adding and subtracting twice the even terms (Exercise 4.8). By Theorem 4.12 this is $(\log  2n + \gamma ) - (\log  n + \gamma ) + o(1)$, which tends to $\log  2$. The series converges, but only conditionally, since the series of absolute values is the harmonic series.

This series reappears in Chapter 12 as $\eta (1)$, the value at $s = 1$ of the alternating zeta function, which is the device that continues $\zeta$ past the line $s = 1$.

### Rearrangements: Dirichlet's surprise

In 1837, in the same memoir where he proved his theorem on primes in progressions, Dirichlet pointed out that the sum of a conditionally convergent series can depend on the order of its terms. Take the alternating harmonic series and reorder it: one positive term, then two negative terms.

$$
1 - \frac12 - \frac14 + \frac13 - \frac16 - \frac18 + \frac15 - \frac1{10} - \frac1{12} + \cdots
$$

Every term of the original series appears exactly once. Group each positive term with the negative term that follows it:

$$
\left(1 - \frac12\right) - \frac14 + \left(\frac13 - \frac16\right) - \frac18 + \left(\frac15 - \frac1{10}\right) - \frac1{12} + \cdots = \frac12 - \frac14 + \frac16 - \frac18 + \frac1{10} - \cdots
$$

The right side is half of the alternating harmonic series. So **the same terms, in a different order, sum to ½ $\log  2$**.

**Theorem 4.16 (Riemann's rearrangement theorem).** If $\sum  a_{n}$ converges conditionally, then for every real number $L$ there is a rearrangement of the series that converges to L. There are also rearrangements that diverge to +∞ and to −∞.

![Computed for this book · greedy rearrangement as in the proof of Theorem 4.16, sampled every 5 to 20 terms](fig4.pdf){width=95%}

*Sketch of proof.* Because the series converges conditionally, its positive terms and its negative terms each form a divergent series, while the terms themselves tend to zero. Take positive terms, in order, until the partial sum first exceeds $L$; then negative terms until it first falls below $L$; and repeat. Every term is eventually used, since each phase needs only finitely many terms. Each crossing overshoots $L$ by at most the size of the last term used, and those sizes tend to zero. $\blacksquare$

Riemann proved this in his 1854 Habilitation thesis on trigonometric series, published posthumously in 1867. The positive result is just as important:

**Theorem 4.17.** If $\sum  a_{n}$ converges absolutely, every rearrangement converges absolutely, to the same sum.

*Proof.* Given $\varepsilon  > 0$, choose $N$ so that the tail of the series of absolute values is small:

$$
\sum_{n > N} |a_n| < \varepsilon.
$$

A rearrangement eventually includes all of the first $N$ terms. After that point, its partial sums differ from the sum of the first $N$ terms only by terms from the tail, whose total size is less than $\varepsilon$. The same holds for the original order, so the two sums differ by at most $2\varepsilon$, for every $\varepsilon$. $\blacksquare$

**Why this matters here.** For $s > 1$, the series $\sum  n^{-s}$ converges absolutely, so its terms may be grouped and ordered in any way. Chapter 5 orders them by their prime factorizations, and this theorem is exactly what makes that legitimate. In the critical strip of Part IV, by contrast, the series that define $\zeta$ converge only conditionally, if at all, and every manipulation there must be justified separately.

## 4.5 Multiplying series

Two absolutely convergent series can be multiplied term by term, collecting the products in any convenient way. Collecting them by the product of the indices gives the Dirichlet product, the multiplication rule for the series of number theory and the reason the zeta function encodes arithmetic.

### The Cauchy product

For power series, the natural way to collect terms is by the sum of the indices. The **Cauchy product** of $\sum  a_{n}$ and $\sum  b_{n}$ (indexed from 0) is the series $\sum  c_{n}$ with

$$
c_n = \sum_{k=0}^{n} a_k\, b_{n-k} = a_0 b_n + a_1 b_{n-1} + \cdots + a_n b_0.
$$

**Theorem 4.18 (Cauchy).** If $\sum  a_{n}  = A$ and $\sum  b_{n}  = B$ both converge absolutely, then their Cauchy product converges absolutely, to AB.

The proof is a special case of Theorem 4.21 in §4.6. Mertens showed in 1875 that it is enough for one of the two series to converge absolutely. Some absolute convergence is needed, as this counterexample shows.

**Counterexample.** Let $a_{n}  = b_{n}  = (-1)^{n} /\sqrt{n + 1}$. Both series converge, conditionally, by Leibniz's test. Their Cauchy product has terms

$$
c_n = (-1)^n \sum_{k=0}^{n} \frac{1}{\sqrt{(k+1)(n-k+1)}}.
$$

Each of the $n + 1$ terms in the sum is at least $2/(n + 2)$, because the product $(k + 1)(n - k + 1)$ is at most $((n + 2)/2)^{2}$. So $|c_{n} | \ge  2(n + 1)/(n + 2)$, which tends to 2, not to 0. The product series diverges by the term test.

### The Dirichlet product

Number theory uses series of the form

$$
F(s) = \sum_{n=1}^{\infty} \frac{a(n)}{n^s},
$$

called **Dirichlet series**, where $a(n)$ is an arithmetic function such as $\mu (n)$ or the number of divisors of $n$. Multiplying two of them, a term $a(m)m^{-s}$ times a term $b(n)n^{-s}$ gives $a(m)b(n)(mn)^{-s}$, so the natural way to collect terms is by the product $k = mn$.

**Definition 4.19.** The **Dirichlet convolution** of arithmetic functions a and $b$ is

$$
(a * b)(k) = \sum_{mn = k} a(m)\,b(n) = \sum_{d \mid k} a(d)\, b\!\left(\frac{k}{d}\right).
$$

**Theorem 4.20.** If the Dirichlet series of a and $b$ both converge absolutely at $s$, then so does that of $a \ast  b$, and

$$
\left(\sum_{m=1}^{\infty} \frac{a(m)}{m^s}\right)\left(\sum_{n=1}^{\infty} \frac{b(n)}{n^s}\right) = \sum_{k=1}^{\infty} \frac{(a*b)(k)}{k^s}.
$$

*Proof.* The double series of all products $a(m)b(n)(mn)^{-s}$ converges absolutely, since the sum of the absolute values of its terms is the product of the two absolutely convergent sums. By Theorem 4.21, its terms may be grouped in any way; grouping by $k = mn$ gives the right side. $\blacksquare$

Three examples, with 1 denoting the function that is 1 at every $n$, show how much arithmetic this contains. Each holds for real $s > 1$.

- **Divisors.** Since $(1 \ast  1)(k)$ counts the divisors of $k$, writing $d(k)$ for that count,

  $$
\zeta(s)^2 = \sum_{k=1}^{\infty} \frac{d(k)}{k^s}.
$$
- **Möbius.** By Lemma 2.4, $(1 \ast  \mu )(k)$ is 1 for $k = 1$ and 0 otherwise. So

  $$
\zeta(s) \sum_{n=1}^{\infty} \frac{\mu(n)}{n^s} = 1, \qquad\text{that is,}\qquad \frac{1}{\zeta(s)} = \sum_{n=1}^{\infty} \frac{\mu(n)}{n^s}.
$$

  The inclusion–exclusion of Chapter 2 is the statement that the Dirichlet series of $\mu$ inverts $\zeta$. In particular $\zeta (s) \ne  0$ for $s > 1$.
- **Divisor sums.** With $\sigma (k)$ the sum of the divisors of $k$, $\sigma  = 1 \ast  id$ where $id(n) = n$, so $\zeta (s)\zeta (s - 1)$ is the Dirichlet series of $\sigma$, for $s > 2$.

Dirichlet convolution is commutative and associative, and the function that is 1 at $n = 1$ and 0 elsewhere is its identity. Arithmetic functions under convolution behave like an algebra of formal power series, with $\zeta$ playing the role of $1/(1 - x)$. This algebra is the subject of Exercises 4.14–4.17.

## 4.6 Double series

A double series is an array of numbers $a(m, n)$, indexed by pairs of positive integers, to be summed. When the absolute values have a finite total, every reasonable way of summing gives the same answer. When they do not, the answers can differ, even for an array whose rows and columns each converge.

**Theorem 4.21.** Suppose the numbers $|a(m, n)|$ have finite sum, in the sense that the sums over all finite sets of pairs are bounded. Then:

1. Each row sum and each column sum converges absolutely.
2. Summing the rows and then adding, or summing the columns and then adding, gives the same total:

   $$
\sum_{m=1}^{\infty}\sum_{n=1}^{\infty} a(m,n) = \sum_{n=1}^{\infty}\sum_{m=1}^{\infty} a(m,n).
$$
3. More generally, if the pairs are split into disjoint groups in any way, summing within each group and then over the groups gives the same total.

*Sketch of proof.* Arrange all pairs in a single sequence. The resulting series converges absolutely, so by Theorem 4.17 its sum $S$ does not depend on the order. For any grouping, the finitely many pairs that carry all but $\varepsilon$ of the total absolute value lie in finitely many groups; the remaining terms contribute less than $\varepsilon$ however they are grouped. So every grouped sum is within $\varepsilon$ of $S$, for every $\varepsilon$. Rows and columns are particular groupings. $\blacksquare$

For arrays of **non-negative** numbers no hypothesis is needed: every order of summation gives the same total, which may be +∞. (This is Tonelli's theorem for series; the proof is the same, with "bounded" replaced by "possibly infinite.") We use this repeatedly in Chapter 5, where every term is positive.

### A counterexample

Consider the array with 1 on the diagonal, −1 just to the right of it, and 0 elsewhere:

$$
\begin{array}{ccccc}
1 & -1 & 0 & 0 & \cdots \\
0 & 1 & -1 & 0 & \cdots \\
0 & 0 & 1 & -1 & \cdots \\
0 & 0 & 0 & 1 & \cdots \\
\vdots & & & & \ddots
\end{array}
$$

Every row sums to 0, so the sum of the row sums is 0. The first column sums to 1 and every later column to 0, so the sum of the column sums is 1. The two iterated sums disagree. Theorem 4.21 does not apply, because the absolute values sum to infinity.

### An example: a sum of zeta values

The numbers $\zeta (2) - 1$, $\zeta (3) - 1$, $\zeta (4) - 1$, … are the tails $1/2^{s}  + 1/3^{s}  + \cdots$ for $s = 2$, 3, 4, …. Their sum is a double series of positive terms, so it may be summed in the other order:

$$
\sum_{s=2}^{\infty} \left(\zeta(s) - 1\right) = \sum_{s=2}^{\infty} \sum_{k=2}^{\infty} \frac{1}{k^s} = \sum_{k=2}^{\infty} \sum_{s=2}^{\infty} \frac{1}{k^s} = \sum_{k=2}^{\infty} \frac{1}{k(k-1)} = 1.
$$

The inner sum in the third expression is a geometric series with first term $1/k^{2}$ and ratio $1/k$. The result is a striking identity, known to Goldbach and Euler, obtained with no knowledge of the individual values $\zeta (3)$, $\zeta (5)$, …, about which almost nothing is known.

## 4.7 Series of functions

The zeta function is a series of functions of $s$. To differentiate it, integrate it, or even know it is continuous, we need the series to converge *uniformly*, not just at each point. The Weierstrass $M$-test supplies uniform convergence in every case this book needs.

**Definition 4.22.** Functions $f_{1}$, $f_{2}$, … on a set $E$ converge **pointwise** to $f$ if $f_{n} (x) \to  f(x)$ for each $x$ in E. They converge **uniformly** if

$$
\sup_{x \in E} |f_n(x) - f(x)| \longrightarrow 0.
$$

The difference is in the order of the quantifiers. Pointwise: for each $x$ and each $\varepsilon$ there is an N. Uniformly: for each $\varepsilon$ there is one $N$ that works for every $x$ at once.

**Counterexample.** On \[0, 1\], let $f_{n} (x) = x^{n}$. For $x < 1$, $x^{n}  \to  0$; at $x = 1$, $x^{n}  = 1$. So the pointwise limit is 0 on \[0, 1) and 1 at $x = 1$. Every $f_{n}$ is continuous, but the limit is not. The convergence is not uniform: for each $n$, the point $x = n$-th root of 1/2 has $f_{n} (x) = 1/2$.

**Theorem 4.23.** $A$ uniform limit of continuous functions is continuous.

*Proof.* Given $x_{0}$ and $\varepsilon  > 0$, choose $n$ with $|f_{n}  - f| < \varepsilon /3$ everywhere, then $\delta$ with $|f_{n} (x) - f_{n} (x_{0} )| < \varepsilon /3$ when $|x - x_{0} | < \delta$. For such $x$, the triangle inequality gives $|f(x) - f(x_{0} )| < \varepsilon$. $\blacksquare$

### The Weierstrass $M$-test

**Theorem 4.24 (Weierstrass, 1880).** Suppose $|f_{n} (x)| \le  M_{n}$ for all $x$ in $E$, and $\sum  M_{n}$ converges. Then $\sum  f_{n}$ converges absolutely and uniformly on $E$.

*Proof.* For each $x$ the series converges absolutely by comparison. The tail of $\sum  f_{n}$ beyond $N$ is at most the tail of $\sum  M_{n}$ beyond $N$, in absolute value, for every $x$ at once, and that tail tends to 0. $\blacksquare$

Applied to $\zeta$: on the half-line $s \ge  1 + \delta$, each term is bounded by a term of a convergent series,

$$
n^{-s} \le n^{-1-\delta}, \qquad \sum_{n=1}^{\infty} n^{-1-\delta} < \infty.
$$

So the series for $\zeta$ converges uniformly on $[1 + \delta , \infty )$ for every $\delta  > 0$, and **$\zeta$ is continuous on (1, ∞)**. It does not converge uniformly on all of (1, ∞), because $\zeta (s)$ is unbounded as $s \to  1$; uniformity on each $[1 + \delta , \infty )$ is all that is needed.

### Integrating and differentiating term by term

**Theorem 4.25.**

1. If $\sum  f_{n}$ converges uniformly on $[a, b]$ and each $f_{n}$ is continuous, the series may be integrated term by term over $[a, b]$.
2. If each $f_{n}$ is continuously differentiable, $\sum  f_{n}$ converges at one point, and $\sum  f_{n} '$ converges uniformly on $[a, b]$, then $\sum  f_{n}$ converges uniformly there to a differentiable function whose derivative is $\sum  f_{n} '$.

The proofs (Exercise 4.21) are short consequences of Theorem 4.23 and the fundamental theorem of calculus. For $\zeta$, the derivative series is $-\sum  (\log  n)/n^{s}$. On $[1 + \delta , \infty )$ its terms are dominated by a convergent series, since $\log  n$ grows more slowly than any power of $n$:

$$
\frac{\log n}{n^{s}} \le \frac{\log n}{n^{1+\delta}} \le \frac{C_\delta}{n^{1+\delta/2}}.
$$

So $\zeta$ is differentiable for $s > 1$, with

$$
\zeta'(s) = -\sum_{n=1}^{\infty} \frac{\log n}{n^s}.
$$

The logarithms that appear here are the first sign of the weights $\log  p$ that run through Chapters 13–15.

### A cautionary example

Uniform convergence of a series does not make its derivative series behave. Riemann is said to have proposed

$$
f(x) = \sum_{n=1}^{\infty} \frac{\sin(n^2 x)}{n^2}
$$

as a continuous function with no derivative anywhere. It converges uniformly by the $M$-test, so it is continuous, but the derivative series $\sum  \cos (n^{2} x)$ diverges everywhere. Hardy proved in 1916 that $f$ fails to be differentiable at many points, and Joseph Gerver found in 1970, to general surprise, that it *is* differentiable at $x = \pi$ and at certain other rational multiples of $\pi$. Weierstrass published his own everywhere non-differentiable continuous function in 1872. Such examples show that the conditions in Theorem 4.25 cannot be dropped.

## 4.8 Exercises

4.1 ◦ Prove from Definition 4.1 that $(n + 1)/(2n + 3) \to  1/2$. For $\varepsilon  = 0.001$, find an explicit $N$.

4.2 ◦ Let $a_{1}  = 1$ and $a_{n+1}  = \sqrt{2 + a_{n} }$. Show the sequence is increasing and bounded by 2, and find its limit.

4.3 • Prove the Cauchy criterion (Theorem 4.4). Show that a Cauchy sequence is bounded; that every bounded sequence has a monotone subsequence; and that a Cauchy sequence with a convergent subsequence converges to the same limit.

4.4 ◦ Find the sums of $\sum  1/(n(n + 2))$ and $\sum  n/2^{n}$.

4.5 • Use the integral test to show that $\sum  1/(n \log  n)$ diverges and $\sum  1/(n (\log  n)^{2} )$ converges. (Chapter 5 shows that $\sum  1/p$ diverges, so the primes are dense enough to fall on the divergent side of this boundary.)

4.6 • (Cauchy condensation.) For positive decreasing $a_{n}$, show that $\sum  a_{n}$ converges if and only if $\sum  2^{k}  a(2^{k} )$ does. Rederive Oresme's theorem and Corollary 4.11 from it.

4.7 ◦ Use the bounds of Theorem 4.10 to compute $\zeta (2)$ to three decimal places, with a proven error bound, by summing the first $N$ terms and estimating the tail by integrals. How large must $N$ be?

4.8 ◦ Show that $1 - 1/2 + 1/3 - \cdots  - 1/(2n) = H_{2n}  - H_{n}$.

4.9 • Refine Theorem 4.12 to show that $H_{n}  - \log  n - \gamma  = 1/(2n) + O(1/n^{2} )$.

4.10 • Rearrange the alternating harmonic series by taking $p$ positive terms, then $q$ negative terms, and repeating. Show that the sum is

$$
\log 2 + \frac12 \log\frac{p}{q}.
$$

Check the case $p = 1$, $q = 2$ against §4.4.

4.11 ◦ Describe a rearrangement of the alternating harmonic series whose partial sums tend to +∞.

4.12 • Give a direct proof, without Theorem 4.17, that every rearrangement of a convergent series of non-negative terms has the same sum.

4.13 • (Mertens, 1875.) Prove that if $\sum  a_{n}  = A$ converges absolutely and $\sum  b_{n}  = B$ converges, then their Cauchy product converges to AB.

4.14 ◦ Show that Dirichlet convolution is commutative and associative, and that the function $e$ with $e(1) = 1$ and $e(n) = 0$ for $n > 1$ is an identity for it.

4.15 • Show that an arithmetic function a has an inverse under Dirichlet convolution if and only if $a(1) \ne  0$, by computing the inverse one value at a time. Verify that the inverse of the constant function 1 is $\mu$.

4.16 • A function a is **multiplicative** if $a(mn) = a(m)a(n)$ whenever $\gcd (m, n) = 1$. Show that if a and $b$ are multiplicative, so is $a \ast  b$. Deduce formulas for $d(n)$ and $\sigma (n)$ in terms of the canonical factorization of $n$.

4.17 • Show that the sum of $\varphi (d)$ over the divisors $d$ of $n$ equals $n$, and deduce that for $s > 2$,

$$
\sum_{n=1}^{\infty} \frac{\varphi(n)}{n^s} = \frac{\zeta(s-1)}{\zeta(s)}.
$$

4.18 • Liouville's function $\lambda (n)$ is $(-1)^{k}$ when $n$ has $k$ prime factors counted with multiplicity. Show that for $s > 1$,

$$
\sum_{n=1}^{\infty} \frac{\lambda(n)}{n^s} = \frac{\zeta(2s)}{\zeta(s)}.
$$

Pólya's conjecture of §1.7 was a statement about the partial sums of $\lambda$.

4.19 ◦ Verify the row and column sums of the counterexample in §4.6. Construct an array in which every row sum converges but some column sum diverges.

4.20 • Show that $\sum  (\zeta (2$s) − 1) over $s = 1$, 2, 3, … equals 3/4, and that the alternating sum $\sum  (-1)^{s}  (\zeta (s) - 1)$ over $s \ge  2$ equals 1/2.

4.21 • Prove Theorem 4.25.

4.22 ◦ Show that $x^{n}$ converges uniformly to 0 on $[0, a]$ for every $a < 1$, but not on \[0, 1).

4.23 • Show that $\zeta (s)$ is decreasing and convex on (1, ∞) and that $\zeta (s) \to  1$ as $s \to  \infty$. Sketch its graph, marking the asymptote $s = 1$.

4.24 \symstar{} Compute $\gamma$ to ten decimal places using $H_{n}  - \log  n - 1/(2n) + 1/(12n^{2} )$, and estimate how large $n$ must be. Compare with Euler's sixteen hand-computed digits; what does this suggest about his method?

4.25 \symstar{} Implement Riemann's rearrangement algorithm for the alternating harmonic series with target $\pi$. Plot the partial sums, and count how many terms are needed to stay within $10^{-3}$ of $\pi$.

4.26 \symstar{} (History.) Read an account of Dirichlet's 1837 memoir on primes in arithmetic progressions. Where, and why, did he need to worry about the order of summation?

## 4.9 Notes and further reading

**Real analysis.** W. Rudin, *Principles of Mathematical Analysis* ($3rd$ ed., 1976), Chapters 3 and 7, covers this chapter's material rigorously and concisely. S. Abbott, *Understanding Analysis* ($2nd$ ed., 2015), is gentler and has excellent discussions of rearrangements and of why uniform convergence matters. K. Knopp, *Theory and Application of Infinite Series* (1928, Dover reprint), remains the most complete single reference on series, including the classical tests and summation methods.

**History.** On Oresme and the harmonic series, see the opening of J. Havil, *Gamma: Exploring Euler's Constant* (2003), which is also the best popular account of $\gamma$. J. Lagarias, "Euler's constant: Euler's work and modern developments," *Bulletin of the American Mathematical Society* 50 (2013), is a scholarly survey. Riemann's rearrangement theorem appears in his Habilitation thesis on trigonometric series, available in his *Collected Papers* (translated by R. Baker, C. Christenson and H. Orde, 2004).

**Dirichlet series and arithmetic functions.** T. M. Apostol, *Introduction to Analytic Number Theory* (1976), Chapters 2 and 11, develops Dirichlet convolution and Dirichlet series exactly in the direction this book takes, and is a good companion for Chapters 5–15.

**Riemann's function.** J. Gerver, "The differentiability of the Riemann function at certain rational multiples of $\pi$," *American Journal of Mathematics* 92 (1970), and the survey by S. Jaffard (1996) on its multifractal structure, show how much can hide inside a uniformly convergent series.

**Looking ahead.** Chapter 5 uses absolute convergence (§4.4), Dirichlet products (§4.5) and double series (§4.6) to prove Euler's product formula, and from it the divergence of $\sum  1/p$ and Mertens' three theorems.

## Computational projects

**$P4.1$ Euler's constant.** Compute $\gamma$ from $H_{n}  - \log  n$ for $n = 10$, $10^{2}$, …, $10^{6}$, then add the Euler–Maclaurin corrections $-1/(2n) + 1/(12n^{2} ) - \cdots$ (Chapter 12). How many correct digits does each extra term buy?

**$P4.2$ Rearrangement.** Implement the greedy rearrangement of the proof of Theorem 4.16 for targets 2, $\pi$ and −1/2, and record how many terms are needed to stay within $10^{-3}$ of each target.


# Chapter 5. Euler's Product

In 1737 Euler proved that a sum over all integers equals a product over all primes. That identity is the bridge between analysis and arithmetic on which the rest of this book is built: every later theorem about primes, from Mertens' estimates to the Riemann Hypothesis, passes over it.

This chapter begins where Euler began, with the Basel problem, then proves the product formula and draws its first consequences. The second half turns the product into quantitative information about primes: the divergence of $\sum  1/p$, and Mertens' three theorems of 1874, which describe the primes with an accuracy that sieves alone cannot reach. Along the way we introduce partial summation, the tool that converts information about one weighted count of primes into another.

Throughout, $s$ is a real number greater than 1. Chapter 11 extends everything here to complex $s$ with real part greater than 1, with no change in the proofs.

## 5.1 The Basel problem

Euler's first triumph was the sum of the reciprocal squares, $\zeta (2) = \pi ^{2} /6$. His argument was brilliant and not yet a proof; this section gives it, explains the gap, and closes the gap with an elementary argument.

### Euler's argument (1734)

A polynomial with roots $r_{1}$, …, $r_{k}$ and constant term 1 factors as $(1 - x/r_{1} )\cdots (1 - x/r_{k} )$. Euler applied this to $\sin  x / x$, which equals 1 at $x = 0$ and vanishes exactly at $x = \pm \pi$, $\pm 2\pi$, $\pm 3\pi$, …. Pairing the roots $\pm n\pi$, he wrote

$$
\frac{\sin x}{x} = \left(1 - \frac{x^2}{\pi^2}\right)\left(1 - \frac{x^2}{4\pi^2}\right)\left(1 - \frac{x^2}{9\pi^2}\right)\cdots
$$

On the other hand, the Taylor series gives $\sin  x / x = 1 - x^{2} /6 + x^{4} /120 - \cdots$. Expanding the product, the coefficient of $x^{2}$ is minus the sum of $1/(n^{2} \pi ^{2} )$. Comparing the two coefficients of $x^{2}$,

$$
\frac{1}{6} = \sum_{n=1}^{\infty} \frac{1}{n^2\pi^2}, \qquad\text{so}\qquad \zeta(2) = \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.
$$

**Why this was not yet a proof.** $A$ function is not determined by its zeros. The function $e^{x}  \cdot  \sin  x / x$ has exactly the same zeros, takes the value 1 at $x = 0$, and is not equal to the product. So the factorization needs a reason beyond "these are the roots." Euler knew this and checked the answer numerically, computing $\zeta (2) \approx  1.644934$ to many digits and comparing with $\pi ^{2} /6$. The missing justification came in 1876 with Weierstrass's theory of infinite products of entire functions, which reappears in Chapter 17 as the Hadamard product for the zeta function.

### An elementary proof

The following argument, found in Cauchy's *Cours d'analyse* (1821) in a related form, uses only trigonometry and the squeeze principle.

**Lemma 5.1.** For every integer $m \ge  1$,

$$
\sum_{k=1}^{m} \cot^2\!\left(\frac{k\pi}{2m+1}\right) = \frac{m(2m-1)}{3}.
$$

*Proof.* Write $N = 2m + 1$. By de Moivre's formula, $\sin (N\theta )$ is the imaginary part of $(\cos  \theta  + i \sin  \theta )^{N}$. Expanding by the binomial theorem and dividing by $\sin ^{N} \theta$ gives

$$
\frac{\sin N\theta}{\sin^N\theta} = \binom{N}{1}\cot^{2m}\theta - \binom{N}{3}\cot^{2m-2}\theta + \binom{N}{5}\cot^{2m-4}\theta - \cdots,
$$

a polynomial of degree $m$ in $t = \cot ^{2} \theta$. For $\theta  = k\pi /N$ with $k = 1$, …, $m$, the left side is 0 and the values $t = \cot ^{2} (k\pi /N)$ are distinct. So they are all $m$ roots of the polynomial, and their sum is $C(N, 3)/C(N, 1) = m(2m - 1)/3$. $\blacksquare$

**Theorem 5.2 (Euler, 1734).** $\zeta (2) = \pi ^{2} /6$.

*Proof.* For $0 < x < \pi /2$, we have $\sin  x < x < \tan  x$, which rearranges to

$$
\cot^2 x \;<\; \frac{1}{x^2} \;<\; 1 + \cot^2 x.
$$

Apply this at $x = k\pi /(2m + 1)$ for $k = 1$, …, $m$, sum over $k$, use Lemma 5.1, and multiply by $\pi ^{2} /(2m + 1)^{2}$:

$$
\frac{\pi^2}{(2m+1)^2}\cdot\frac{m(2m-1)}{3} \;<\; \sum_{k=1}^{m}\frac{1}{k^2} \;<\; \frac{\pi^2}{(2m+1)^2}\left(m + \frac{m(2m-1)}{3}\right).
$$

As $m \to  \infty$, both bounds tend to $\pi ^{2} /6$. $\blacksquare$

### All the even values

Euler went on to find $\zeta (4) = \pi ^{4} /90$, $\zeta (6) = \pi ^{6} /945$, and in general

$$
\zeta(2k) = \frac{(-1)^{k+1} B_{2k}\,(2\pi)^{2k}}{2\,(2k)!},
$$

where $B_{2}  = 1/6$, $B_{4}  = -1/30$, $B_{6}  = 1/42$, … are the Bernoulli numbers (Theorem 16.2 proves this). So $\zeta (2k)$ is a rational multiple of $\pi ^{2k}$ for every $k$.

The odd values are a different story. Roger Apéry proved in 1978 that $\zeta (3)$ is irrational, in a lecture so surprising that the audience initially doubted it. Tanguy Rivoal showed in 2000 that infinitely many of $\zeta (3)$, $\zeta (5)$, $\zeta (7)$, … are irrational, and Wadim Zudilin in 2001 that at least one of $\zeta (5)$, $\zeta (7)$, $\zeta (9)$, $\zeta (11)$ is. No one knows whether $\zeta (5)$ is irrational. This contrast between even and odd arguments is explained, in part, by the functional equation of Chapter 17.

## 5.2 The Euler product

The zeta function, a sum over all positive integers, equals a product over all primes. The proof is three lines long; its entire content is the Fundamental Theorem of Arithmetic.

An infinite product $\prod  u_{p}$ over the primes means the limit of the partial products over $p \le  P$ as $P \to  \infty$, when that limit exists.

**Theorem 5.3 (Euler, 1737).** For real $s > 1$,

$$
\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p} \frac{1}{1 - p^{-s}}.
$$

*Proof.* Fix $s > 1$ and $P \ge  2$. Each factor is a convergent geometric series, $(1 - p^{-s} )^{-1}  = 1 + p^{-s}  + p^{-2s}  + \cdots$. Multiplying the finitely many series for $p \le  P$ (permitted by Theorems 4.18 and 4.21, since all terms are positive) gives a sum of terms

$$
\left(p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}\right)^{-s}, \qquad a_i \ge 0,
$$

where $p_{1}$, …, $p_{k}$ are the primes up to P. By the Fundamental Theorem of Arithmetic, each integer $n$ whose prime factors are all at most $P$ appears exactly once, as $n^{-s}$. So

$$
\prod_{p \le P} \frac{1}{1 - p^{-s}} = \sum_{\substack{n \ge 1 \\ p \mid n \,\Rightarrow\, p \le P}} \frac{1}{n^s}.
$$

The right side includes every $n \le  P$, so it differs from $\zeta (s)$ by at most the tail of the zeta series beyond $P$, which tends to 0 as $P \to  \infty$. $\blacksquare$

### The product as a sieve

Euler's own derivation, in *Variae observationes circa series infinitas*, read the identity the other way. Multiply $\zeta (s)$ by $1 - 2^{-s}$: this subtracts $2^{-s}  + 4^{-s}  + 6^{-s}  + \cdots$, leaving only odd $n$. Multiply by $1 - 3^{-s}$: this removes the odd multiples of 3. Continuing through all primes, every $n > 1$ is eventually removed, and

$$
\zeta(s)\,\left(1 - 2^{-s}\right)\left(1 - 3^{-s}\right)\left(1 - 5^{-s}\right)\cdots = 1.
$$

This is the sieve of Eratosthenes (Chapter 2) performed on a series. In a series, unlike a list of integers, the leftover terms after sieving by $p \le  P$ are bounded by a convergent tail, so the "error terms" that crippled Legendre's formula cause no trouble here. That is the first sign of why analysis succeeds where sieving stalls.

### Where unique factorization enters

The identity fails without unique factorization. In Hilbert's numbers 1, 5, 9, 13, … (§1.2), call the irreducible elements "primes." Then $441 = 9 \cdot  49 = 21 \cdot  21$, so the product over Hilbert primes of $(1 - q^{-s} )^{-1}$ counts $441^{-s}$ twice, and it is strictly larger than the sum of $n^{-s}$ over Hilbert numbers. The Euler product is a precise analytic encoding of the Fundamental Theorem, nothing more and nothing less.

### Products for other functions

The same proof gives a product for any **multiplicative** function $a$ (one with $a(mn) = a(m)a(n)$ when $\gcd (m, n) = 1$) whose Dirichlet series converges absolutely:

$$
\sum_{n=1}^{\infty} \frac{a(n)}{n^s} = \prod_p \left(1 + \frac{a(p)}{p^s} + \frac{a(p^2)}{p^{2s}} + \cdots\right).
$$

For example, since $\mu (p) = -1$ and $\mu (p^{k} ) = 0$ for $k \ge  2$, the Möbius series is $\prod (1 - p^{-s} )$, the reciprocal of Euler's product, recovering $1/\zeta (s) = \sum  \mu (n)n^{-s}$ from §4.5. Chapters 11 and 15 use the product for $\zeta '/\zeta$, which is where the weights $\log  p$ of Chebyshev's $\theta (x)$ come from.

## 5.3 First consequences

The Euler product immediately gives another proof that there are infinitely many primes, and a probabilistic fact that surprises most people on first meeting: two integers chosen at random are coprime with probability $6/\pi ^{2}  \approx  0.608$.

### Infinitely many primes, again

**Corollary 5.4.** There are infinitely many primes.

*Proof.* By Corollary 4.11, $\zeta (s) \ge  1/(s - 1)$, which tends to infinity as $s$ decreases to 1. If there were only finitely many primes, the Euler product would be a finite product, and as $s \to  1$ it would tend to the finite number $\prod (1 - 1/p)^{-1}$. $\blacksquare$

A second version uses the value $\zeta (2) = \pi ^{2} /6$. If there were finitely many primes, the product $\prod (1 - p^{-2} )^{-1}$ would be a finite product of rational numbers, hence rational. But $\pi ^{2}$ is irrational (Legendre, 1794). This is perhaps the only proof of Euclid's theorem that depends on a fact about $\pi$.

Compared with Euclid's proof, Euler's is less elementary but measures something: it shows that the primes are numerous enough to make $\prod (1 - 1/p)^{-1}$ diverge, which §5.4 turns into the divergence of $\sum  1/p$.

### Coprime pairs

Pick two integers a and $b$ at random from 1 to N. What is the chance that they have no common factor? A heuristic answer: a given prime $p$ divides both with probability $1/p^{2}$, so it fails to divide both with probability $1 - 1/p^{2}$. If these events were independent for different primes, the probability of coprimality would be

$$
\prod_p \left(1 - \frac{1}{p^2}\right) = \frac{1}{\zeta(2)} = \frac{6}{\pi^2} \approx 0.6079.
$$

Unlike the sieve heuristic of §3.4, this one gives the right answer.

**Theorem 5.5 (Dirichlet, 1849).** The number $C(N)$ of pairs $(a, b)$ with $1 \le  a$, $b \le  N$ and $\gcd (a, b) = 1$ satisfies

$$
C(N) = \frac{6}{\pi^2}N^2 + O(N\log N).
$$

*Proof.* By Lemma 2.4, the sum of $\mu (d)$ over the common divisors $d$ of a and $b$ is 1 if $\gcd (a, b) = 1$ and 0 otherwise. Summing over all pairs and swapping the order, as in Theorem 2.5,

$$
C(N) = \sum_{d \le N} \mu(d) \left\lfloor \frac{N}{d} \right\rfloor^2.
$$

Replacing $\lfloor N/d\rfloor ^{2}$ by $N^{2} /d^{2}$ changes each term by at most $2N/d + 1$, and the sum of these over $d \le  N$ is $O(N \log  N)$. The main term is $N^{2}$ times the sum of $\mu (d)/d^{2}$ over $d \le  N$, which differs from $1/\zeta (2)$ by at most the tail of $\sum  1/d^{2}$ beyond $N$, and that tail is less than $1/N$. $\blacksquare$

The convergence is visible numerically:

| $N$ | $C(N)$ | $C(N)/N^{2}$ |
| --- | --- | --- |
| 10 | 63 | 0.630 |
| 100 | 6,087 | 0.6087 |
| 1,000 | 608,383 | 0.60838 |
| 10,000 | 60,794,971 | 0.607950 |

Why does this heuristic succeed where the sieve heuristic of Chapter 3 failed? Because here every prime contributes a factor $1 - 1/p^{2}$, and the product over $p$ converges absolutely: the large primes, where independence breaks down, contribute almost nothing. In the prime-counting heuristic the factors were $1 - 1/p$, the product diverges to zero, and the large primes near $\sqrt{x}$ carry a decisive share of the weight.

By the same argument, $k$ integers chosen at random are coprime as a set with probability $1/\zeta (k)$, and an integer chosen at random is squarefree with probability $6/\pi ^{2}$ as well (Exercise 2.17).

## 5.4 The sum of $1/p$ diverges

The reciprocals of the primes have an infinite sum, so the primes are far more numerous than the squares, whose reciprocals sum to $\pi ^{2} /6$. Euler proved this in the same 1737 paper as the product formula, and his proof is the template for the analytic method.

**Theorem 5.6 (Euler, 1737).** The series $1/2 + 1/3 + 1/5 + 1/7 + 1/11 + \cdots$ diverges. More precisely, for $x \ge  2$,

$$
\sum_{p \le x} \frac{1}{p} \;\ge\; \log\log x - 1.
$$

*Proof.* For $0 < y \le  1/2$, the series $-\log (1 - y) = y + y^{2} /2 + y^{3} /3 + \cdots$ shows that $-\log (1 - y) \le  y + y^{2}$. Taking logarithms in Lemma 2.10, which says that the product of $(1 - 1/p)^{-1}$ over $p \le  x$ is at least $\log  x$,

$$
\log\log x \;\le\; \sum_{p \le x} -\log\!\left(1 - \frac1p\right) \;\le\; \sum_{p \le x} \frac1p + \sum_{p} \frac{1}{p^2}.
$$

The last sum is less than $\zeta (2) - 1 < 1$. $\blacksquare$

The same idea, applied to $\zeta (s)$ instead of a finite product, gives the behavior near $s = 1$. Taking the logarithm of the Euler product and expanding,

$$
\log\zeta(s) = \sum_p \sum_{k=1}^{\infty} \frac{1}{k\,p^{ks}} = \sum_p \frac{1}{p^s} + \sum_p \sum_{k \ge 2} \frac{1}{k\,p^{ks}}.
$$

The double sum on the right is at most the sum over $p$ of $1/(p(p - 1))$, which is less than 1, for every $s > 1$. Since $\log  \zeta (s)$ is about $\log (1/(s - 1))$ by Corollary 4.11,

$$
\sum_p \frac{1}{p^s} = \log\frac{1}{s-1} + O(1) \qquad (s \to 1^+).
$$

This is the prototype of every theorem in Parts IV and $V$: information about $\zeta$ near $s = 1$ translates into information about primes. Dirichlet proved his theorem on primes in progressions (§1.5) by exactly this route, showing that the analogous sum over primes $p \equiv  a \pmod{q}$ also tends to infinity as $s \to  1$.

### How fast?

Euler wrote, in his own idiom, that the sum of $1/p$ is "the logarithm of the logarithm of infinity." Theorem 5.6 confirms the lower half; Mertens' second theorem (§5.6) gives the precise statement,

$$
\sum_{p \le x} \frac1p = \log\log x + M + O\!\left(\frac{1}{\log x}\right), \qquad M = 0.2614972\ldots
$$

The divergence is among the slowest in mathematics. The sum over all primes below $10^{8}$ is about 3.17, and reaching 4 requires going beyond $10^{18}$. As with the harmonic series, no experiment could detect it.

### Where the primes sit

The divergence of $\sum  1/p$ places the primes on a scale of "thin" infinite sets. The table compares the reciprocal sums of some familiar sets.

| Set | Reciprocal sum | Reason |
| --- | --- | --- |
| Perfect squares | converges, to $\pi ^{2} /6$ | Theorem 5.2 |
| Twin primes | converges, to about 1.902 | Brun (Chapter 6) |
| $n$ with $n \log ^{2}  n$ spacing, e.$g$. sum of $1/(n \log ^{2}  n)$ | converges | Exercise 4.5 |
| Primes | diverges, like $\log  \log  x$ | Theorem 5.6 |
| $n$ with $n \log  n$ spacing, e.$g$. sum of $1/(n \log  n)$ | diverges, like $\log  \log  x$ | Exercise 4.5 |
| All positive integers | diverges, like $\log  x$ | Theorem 4.8 |

The primes diverge at the same rate as the series of $1/(n \log  n)$, which is consistent with the $n$-th prime being about $n \log  n$ (§3.5). In this sense Theorem 5.6 is a weak, averaged form of the Prime Number Theorem that analysis can prove in a few lines.

## 5.5 Partial summation

Number theory constantly needs to pass between differently weighted counts: primes counted plainly $(\pi )$, counted with weight $\log  p (\theta )$, or with weight $1/p$. Partial summation is the discrete form of integration by parts, and it performs every such conversion in this book.

**Theorem 5.7 (Partial summation).** Let $a_{1}$, $a_{2}$, … be numbers, let $A(t)$ be the sum of $a_{n}$ over $n \le  t$, and let $f$ be continuously differentiable on $[y, x]$ with $0 < y < x$. Then

$$
\sum_{y < n \le x} a_n f(n) = A(x) f(x) - A(y) f(y) - \int_y^x A(t)\, f'(t)\, dt.
$$

*Proof.* For each $n$ in $(y, x]$, write $f(n) = f(x) - \int  f'(t) dt$ over $[n, x]$. Multiply by $a_{n}$ and sum over $n$:

$$
\sum_{y < n \le x} a_n f(n) = f(x)\big(A(x) - A(y)\big) - \int_y^x \Big(\sum_{y < n \le t} a_n\Big) f'(t)\, dt,
$$

where the integral of a finite sum was rearranged by noting that $a_{n}  f'(t)$ appears exactly for $t \ge  n$. The inner sum is $A(t) - A(y)$, and integrating $A(y)f'(t)$ gives $A(y)(f(x) - f(y))$. Collecting terms gives the formula. $\blacksquare$

Niels Henrik Abel used the discrete version in 1826 to study the convergence of power series on the boundary of their disk, and it is often called Abel summation. The continuous form above is a Stieltjes integration by parts in disguise.

### Three examples

**1. A weak Stirling formula.** Take $a_{n}  = 1$, so $A(t) = \lfloor t\rfloor$, and $f(t) = \log  t$, with $y \to  1^{-}$:

$$
\log N! = \sum_{n \le N} \log n = N\log N - \int_1^N \frac{\lfloor t \rfloor}{t}\,dt = N\log N - N + O(\log N),
$$

since $\lfloor t\rfloor  = t + O(1)$. This is all of Stirling's formula that §5.6 needs.

**2. From $\theta$ to $\pi$.** Let $a_{n}  = \log  n$ when $n$ is prime and 0 otherwise, so $A(t) = \theta (t)$, Chebyshev's function. With $f(t) = 1/\log  t$ and $y$ slightly less than 2,

$$
\pi(x) = \frac{\theta(x)}{\log x} + \int_2^x \frac{\theta(t)}{t\,(\log t)^2}\,dt.
$$

If $\theta (t)$ is at most a constant times $t$, the integral is $O(x/(\log  x)^{2} )$ (split it at $\sqrt{x}$, as in Theorem 3.1). So $\theta (x) \sim  x$ implies $\pi (x) \sim  x/\log  x$. This is the step by which Chapter 15 deduces the Prime Number Theorem from the statement about $\theta$.

**3. From weights $\log  p/p$ to weights $1/p$.** Let $a_{n}  = (\log  n)/n$ for prime $n$ and 0 otherwise, and $f(t) = 1/\log  t$. This converts information about $\sum  (\log  p)/p$ into information about $\sum  1/p$, and it is the heart of Mertens' second theorem in §5.6.

## 5.6 Mertens' three theorems

In 1874, Franz Mertens proved three estimates for sums and products over primes, each with an explicit error term, twenty-two years before anyone could prove the Prime Number Theorem. They are the sharpest statements about primes that need neither complex analysis nor the zeros of $\zeta$, and they are used throughout the rest of the book.

### Chebyshev's upper bound

We need one fact about the size of $\theta (x)$, the sum of $\log  p$ over primes $p \le  x$.

**Lemma 5.8.** For every $x \ge  1$, the product of all primes $p \le  x$ is less than $4^{x}$. Equivalently, $\theta (x) < x \log  4$.

*Proof (Erdős).* It suffices to prove it for integers $n$, by induction. For $n = 1$, 2 it is clear. If $n > 2$ is even, $n$ is not prime and the product is the same as for $n - 1$. If $n = 2m + 1$ is odd, every prime $p$ with $m + 1 < p \le  2m + 1$ divides the binomial coefficient $C(2m + 1, m)$, which is at most $4^{m}$, because it appears twice in the expansion of $(1 + 1)^{2m+1}  = 2 \cdot  4^{m}$. So

$$
\prod_{p \le 2m+1} p \;=\; \prod_{p \le m+1} p \cdot \prod_{m+1 < p \le 2m+1} p \;<\; 4^{m+1}\cdot 4^m = 4^{2m+1},
$$

using the induction hypothesis for $m + 1$. $\blacksquare$

### The first theorem

**Theorem 5.9 (Mertens' first theorem).** For $x \ge  2$,

$$
\sum_{p \le x} \frac{\log p}{p} = \log x + O(1).
$$

*Proof.* Let $N = \lfloor x\rfloor$. By Exercise 3.9, the prime $p$ appears in $N!$ with exponent $\lfloor N/p\rfloor  + \lfloor N/p^{2} \rfloor  + \cdots$. That exponent lies between $N/p - 1$ and $N/p + N/(p(p - 1))$, the upper bound coming from a geometric series. Taking logarithms of $N!$,

$$
\log N! = \sum_{p \le N} \left(\frac{N}{p} + E_p\right)\log p, \qquad -1 \le E_p \le \frac{N}{p(p-1)}.
$$

The contribution of these error terms is at most $\theta (N) + N \sum  (\log  p)/(p(p - 1))$ in absolute value, which is $O(N)$ by Lemma 5.8 and the convergence of the last series. By example 1 of §5.5, $\log  N! = N \log  N - N + O(\log  N)$. Comparing and dividing by $N$ gives the theorem. $\blacksquare$

This is the theorem used heuristically in §3.4 to show that the density of primes, if it exists, must be exactly $1/\log  x$.

### The second theorem

**Theorem 5.10 (Mertens' second theorem).** There is a constant $M = 0.2614972\ldots$ such that

$$
\sum_{p \le x} \frac{1}{p} = \log\log x + M + O\!\left(\frac{1}{\log x}\right).
$$

*Proof.* Write the sum in Theorem 5.9 as $A(t) = \log  t + R(t)$, with $R(t) = O(1)$. Apply partial summation with $f(t) = 1/\log  t$, which turns the weights $(\log  p)/p$ into $1/p$:

$$
\sum_{p \le x}\frac1p = \frac{A(x)}{\log x} + \int_2^x \frac{A(t)}{t(\log t)^2}\,dt = 1 + \int_2^x \frac{dt}{t\log t} + \int_2^x \frac{R(t)}{t(\log t)^2}\,dt + O\!\left(\frac{1}{\log x}\right).
$$

The first integral equals $\log  \log  x - \log  \log  2$. The second converges as $x \to  \infty$, because $R$ is bounded and the integral of $1/(t \log ^{2}  t)$ from $x$ to ∞ equals $1/\log  x$; so it equals its limit plus $O(1/\log  x)$. Collecting constants gives the theorem, with

$$
M = 1 - \log\log 2 + \int_2^{\infty} \frac{R(t)}{t(\log t)^2}\,dt.
$$

$\blacksquare$

### The third theorem

**Theorem 5.11 (Mertens' third theorem).** As $x \to  \infty$,

$$
\prod_{p \le x}\left(1 - \frac1p\right) = \frac{e^{-\gamma}}{\log x}\left(1 + O\!\left(\frac{1}{\log x}\right)\right), \qquad e^{-\gamma} = 0.5614594\ldots
$$

*Proof that the product is asymptotic to a constant over $\log  x$.* Take logarithms and expand $-\log (1 - 1/p) = 1/p + 1/(2p^{2} ) + \cdots$:

$$
-\log \prod_{p \le x}\left(1 - \frac1p\right) = \sum_{p \le x} \frac1p + B - \sum_{p > x}\left(-\log\left(1 - \frac1p\right) - \frac1p\right),
$$

where

$$
B = \sum_p \left(-\log\left(1 - \frac1p\right) - \frac1p\right).
$$

The last sum is $O(1/x)$, since each term is less than $1/p^{2}$. By Theorem 5.10 the whole expression is $\log  \log  x + M + B + O(1/\log  x)$. Exponentiating, the product is $e^{-M-B} /\log  x$ times $1 + O(1/\log  x)$. $\blacksquare$

It remains to identify the constant: $M + B = \gamma$. Mertens did this by letting $s$ decrease to 1 in the logarithm of Euler's product. On one side, $\log  \zeta (s) = \log (1/(s - 1)) + o(1)$, using $\zeta (s) = 1/(s - 1) + \gamma  + o(1)$ (Chapter 12). On the other side, the sum over $p$ of $-\log (1 - p^{-s} )$ can be evaluated by partial summation from Theorem 5.10, and produces $\log (1/(s - 1)) - \gamma  + M + B + o(1)$; the $\gamma$ arises from the integral of $e^{-(s-1)u} /u$. Comparing the two gives $M + B = \gamma$. Exercise 5.17 carries out the details.

### The numbers

The three theorems can be checked against a sieve to $10^{8}$:

| $x$ | $\sum  (\log  p)/p - \log  x$ | $\sum  1/p - \log  \log  x$ | $(\log  x) \prod (1 - 1/p)$ |
| --- | --- | --- | --- |
| $10^{2}$ | −1.2357 | 0.275638 | 0.554082 |
| $10^{4}$ | −1.3195 | 0.262733 | 0.560769 |
| $10^{6}$ | −1.3319 | 0.261536 | 0.561438 |
| $10^{8}$ | −1.3325 | 0.261501 | 0.561457 |
| limit | −1.3325822… | $M = 0.2614972\ldots$ | $e^{-\gamma }  = 0.5614594\ldots$ |

In the first column, Mertens' theorem guarantees only boundedness. That the values actually converge, to $-\gamma$ minus the sum of $(\log  p)/(p(p - 1))$, is a consequence of the Prime Number Theorem (Chapter 15). The second and third columns converge at the rates the theorems predict.

### The sieve paradox, resolved

Mertens' third theorem explains the 12% error of the sieve heuristic in Chapters 2 and 3. Sieving the integers up to $x$ by the primes up to $\sqrt{x}$ leaves a predicted proportion of

$$
\prod_{p \le \sqrt{x}}\left(1 - \frac1p\right) \sim \frac{e^{-\gamma}}{\log\sqrt x} = \frac{2e^{-\gamma}}{\log x} \approx \frac{1.1229}{\log x},
$$

while the Prime Number Theorem says the true proportion is $1/\log  x$. The product is computed exactly; the error lies entirely in assuming that the proportion surviving the sieve equals the product. Chapter 6 explains why it does not.

## 5.7 Exercises

5.1 ◦ Assuming Euler's product for $\sin  x / x$, compare the coefficients of $x^{4}$ to show $\zeta (4) = \pi ^{4} /90$. (Hint: the $x^{4}$ coefficient of the product is the sum of products of pairs, which can be written using $\zeta (2)^{2}$ and $\zeta (4)$.)

5.2 ◦ Verify Lemma 5.1 directly for $m = 1$, 2 and 3.

5.3 • Put $x = \pi /2$ in Euler's product for $\sin  x / x$ to obtain Wallis's product (1656):

$$
\frac{\pi}{2} = \frac{2}{1}\cdot\frac{2}{3}\cdot\frac{4}{3}\cdot\frac{4}{5}\cdot\frac{6}{5}\cdot\frac{6}{7}\cdots
$$

5.4 ◦ Compute the product of $(1 - p^{-2} )^{-1}$ over the primes $p \le  100$ and compare it with $\pi ^{2} /6$. Bound the error using the proof of Theorem 5.3.

5.5 • An infinite product of positive numbers $u_{p}$ **converges** if its partial products tend to a nonzero limit. Show that this happens if and only if the series $\sum  \log  u_{p}$ converges, and that this holds when $\sum  |1 - u_{p} |$ converges.

5.6 ◦ Show that the product of $(1 - 1/(n + 1))$ over $n \ge  1$ has partial products tending to 0, although no factor is 0. Which hypothesis of Exercise 5.5 fails?

5.7 • For Hilbert's numbers (§5.2), compute the sum of $n^{-2}$ over Hilbert numbers up to $10^{4}$, and the product over Hilbert primes up to $10^{4}$ of $(1 - q^{-2} )^{-1}$. Which is larger, and why?

5.8 • Use Euler products to show that for $s > 1$,

$$
\sum_{n=1}^{\infty}\frac{d(n)}{n^s} = \zeta(s)^2, \qquad \sum_{n=1}^{\infty}\frac{2^{\omega(n)}}{n^s} = \frac{\zeta(s)^2}{\zeta(2s)},
$$

where $\omega (n)$ is the number of distinct prime factors of $n$.

5.9 ◦ Adapt Theorem 5.5 to show that the proportion of triples $(a, b, c)$ of integers up to $N$ with $\gcd (a, b, c) = 1$ tends to $1/\zeta (3) \approx  0.832$.

5.10 • Show that the proportion of pairs $(a, b)$ up to $N$ with $\gcd (a, b) = d$ tends to $6/(\pi ^{2} d^{2} )$. Deduce that the average of $\gcd (a, b)$ over pairs up to $N$ tends to infinity, and find its rate of growth.

5.11 • Using Theorem 5.3, show that

$$
\prod_{p \le x}\left(1 + \frac1p\right) \sim \frac{6e^{\gamma}}{\pi^2}\log x.
$$

5.12 • Rederive Theorem 4.12, that $H_{n}  = \log  n + \gamma  + O(1/n)$, from partial summation with $A(t) = \lfloor t\rfloor$.

5.13 • (Chebyshev's lower bound.) Show that $C(2n, n) \ge  4^{n} /(2n + 1)$, and that every prime power dividing $C(2n, n)$ is at most $2n$. Deduce that $\pi (2n) \ge  n \log  4/\log (2n) - 1$, so $\pi (x) \ge  c x/\log  x$ for some $c > 0$ and all $x \ge  2$.

5.14 • (Chebyshev, 1850.) Use Mertens' first theorem to show that if the limit of $\pi (x) \log  x / x$ exists, it must equal 1. (Hint: if the ratio were eventually at least $1 + \varepsilon$, the sum of $(\log  p)/p$ would grow faster than $\log  x$.)

5.15 • The **von Mangoldt function** $\Lambda (n)$ is $\log  p$ if $n$ is a power of a prime $p$, and 0 otherwise. Show that $\log  n$ is the sum of $\Lambda (d)$ over the divisors $d$ of $n$, and that the sums of $\Lambda (n)/n$ and of $(\log  p)/p$ over $n$, $p \le  x$ differ by $O(1)$.

5.16 • Show that the number of $n \le  x$ that have a prime factor greater than $\sqrt{x}$ is asymptotic to $x \log  2$. So about 69% of integers have a prime factor larger than their square root.

5.17 • (The constant in Mertens' third theorem.) Fill in the identification $M + B = \gamma$ sketched in §5.6. Use partial summation with Theorem 5.10 to show that, as $s \to  1^{+}$,

$$
\sum_p \frac{1}{p^s} = \log\frac{1}{s-1} - \gamma + M + o(1),
$$

using the integral of $e^{-u} /u$ from $(s - 1)\log  2$ to ∞. Compare with $\log  \zeta (s)$, using $\zeta (s) = 1/(s - 1) + O(1)$.

5.18 \symstar{} Compute Mertens' constant $M$ to six decimal places from sums over primes up to $10^{8}$, and compare with the value 0.2614972128…. How does your accuracy compare with the $O(1/\log  x)$ error term?

5.19 \symstar{} Plot $\log  x$ times the product of $(1 - 1/p)$ over $p \le  x$, for $x$ up to $10^{8}$, on a logarithmic $x$-axis, with the horizontal line $e^{-\gamma }$. Does it approach from one side?

5.20 \symstar{} (History.) Read Euler's 1737 paper *Variae observationes circa series infinitas* (an English translation is available through the Euler Archive). Identify Theorem 8, the product formula, and Theorem 19, the divergence of $\sum  1/p$. How rigorous are Euler's arguments by modern standards?

5.21 \symstar{} (History.) Read A. van der Poorten, "A proof that Euler missed," *Mathematical Intelligencer* 1 (1979), on Apéry's proof that $\zeta (3)$ is irrational. What made the proof so surprising to its first audience?

## 5.8 Notes and further reading

**Euler.** Euler's 1737 paper is $E72$ in the Eneström index; the Euler Archive (scholarlycommons.pacific.edu/euler) hosts the original and translations. W. Dunham, *Euler: The Master of Us All* (1999), has a chapter on the Basel problem and the product formula that is a model of mathematical exposition. On the many proofs of $\zeta (2) = \pi ^{2} /6$, see R. Chapman, "Evaluating $\zeta (2)$" ($a$ widely circulated collection of fourteen proofs), and the chapter in Aigner and Ziegler's *Proofs from THE BOOK*, which presents the cotangent proof of §5.1.

**Mertens.** F. Mertens, "Ein Beitrag zur analytischen Zahlentheorie," *Journal für die reine und angewandte Mathematik* 78 (1874). Modern treatments are in Hardy and Wright, Chapter 22, and in Apostol's *Introduction to Analytic Number Theory*, Chapter 4. H. G. Diamond and J. Pintz, "Oscillation of Mertens' product formula," *Journal de Théorie des Nombres de Bordeaux* 21 (2009), studies the sign of the error in the third theorem, another place where a bias persists for a very long time before reversing.

**Coprime probabilities.** The result of Theorem 5.5 is due to Dirichlet (1849); Cesàro rediscovered it in 1881. The probabilistic interpretation of Euler products, and its limits, is the theme of M. Kac, *Statistical Independence in Probability, Analysis and Number Theory* (1959), a short and delightful book.

**Irrationality of zeta values.** F. Beukers gave a short proof of Apéry's theorem using double integrals; see his "A note on the irrationality of $\zeta (2)$ and $\zeta (3)$," *Bulletin of the London Mathematical Society* 11 (1979). The results of Rivoal and Zudilin are surveyed in S. Fischler, "Irrationalité de valeurs de zêta," *Séminaire Bourbaki* (2003).

**Looking ahead.** Chapter 6 returns to sieves with the tools of this chapter in hand. It proves Brun's theorem that the twin primes have a convergent reciprocal sum, explains the sieve paradox, and describes the parity barrier that prevents sieves from proving the Prime Number Theorem.

## Computational projects

**$P5.1$ Mertens' theorems.** With `primes_upto(10**8)`, tabulate the three quantities of the table in §5.6 at $10^{2}$, $10^{3}$, …, $10^{8}$, and estimate the constant $M = 0.2614972\ldots$ and $e^{-\gamma }  = 0.5614594\ldots$ from your data.

**$P5.2$ Truncated Euler products.** Compute the product of $(1 - p^{-2} )^{-1}$ over $p \le  N$ for $N = 10$, $10^{2}$, …, $10^{6}$, and compare with $\zeta (2)$. How fast does the error decrease? Repeat for $s = 1.1$ and explain the difference.

**$P5.3$ Coprime pairs.** Count coprime pairs $(a, b)$ with $1 \le  a$, $b \le  N$, both exactly (with the Möbius function from `mobius_upto`) and by random sampling, and compare with $6/\pi ^{2}$.


# Chapter 6. What Sieves Can Do

Chapter 2 found that sieves count primes exactly but cannot estimate them well, and Chapter 5 found the precise size of the product that the naive sieve predicts. This chapter puts the two together. It explains exactly when the sieve heuristic is right and when it is wrong, proves Brun's theorem that the twin primes have a convergent reciprocal sum, describes Selberg's elegant upper-bound sieve, and ends with the parity barrier: a precise reason why no sieve, however clever, can prove the Prime Number Theorem by itself.

The chapter closes Part II. Its conclusion is the motivation for Part III: to count primes exactly to first order, and then to understand the error, we need a tool that sees the primes all at once rather than one residue class at a time. That tool is the zeta function as a function of a complex variable.

Some proofs here are sketched rather than given in full, because modern sieve theory is a large subject with its own specialist literature (see §6.7). The sketches are complete enough to see where each idea comes from and why each bound has the shape it does.

## 6.1 The general sieve problem

Every sieve in this book fits one template: a finite set of integers, a list of primes to sieve by, and the count of what survives. Writing the template down once makes clear which quantity is the main term, which is the error, and why the size of the divisors used controls everything.

### The setup

Let A be a finite set of positive integers (or a finite list, possibly with repeats) of size about X. For a squarefree number $d$, let $A(d)$ be the set of elements of A divisible by $d$. We assume that divisibility by $d$ happens with a predictable proportion $g(d)$, up to an error:

$$
|A(d)| = g(d)\,X + r(d),
$$

where $g$ is multiplicative ($g(de) = g(d)g(e)$ when $\gcd (d, e) = 1$) and $0 \le  g(p) < 1$ for each prime $p$. The number $r(d)$ is the **remainder**. For a bound $z$, let $P(z)$ be the product of the primes below $z$. The **sifting function** counts the survivors:

$$
S(A, z) = \#\{\, a \in A : \gcd(a, P(z)) = 1 \,\}.
$$

Exactly as in Theorem 2.5, inclusion–exclusion gives

$$
S(A, z) = \sum_{d \mid P(z)} \mu(d)\,|A(d)| = X \prod_{p < z}\big(1 - g(p)\big) + \sum_{d \mid P(z)} \mu(d)\, r(d).
$$

The first term is the **main term**, the count predicted by treating divisibility by different primes as independent. The second is the **remainder term**, the accumulated error.

### Examples

| Problem | The set A | $g(p)$ | Remainder size |
| --- | --- | --- | --- |
| Primes up to $x$ | the integers 1, …, $x$ | $1/p$ | at most 1 per $d$ |
| Twin primes up to $x$ | the products $n(n + 2)$ for $n \le  x$ | 1/2 for $p = 2$; $2/p$ for odd $p$ | at most 2 per $d$ (up to a factor) |
| Primes of the form $n^{2}  + 1$ | the values $n^{2}  + 1$ for $n \le  x$ | $2/p$ if $p \equiv  1 \pmod{4}$; 0 if $p \equiv  3 \pmod{4}$; 1/2 for $p = 2$ | small per $d$ |
| Primes $p \equiv  a \pmod{q}$ | the integers $\equiv  a \pmod{q}$ up to $x$ | $1/p$ for $p$ not dividing $q$ | at most 1 per $d$ |

For the twin primes, $n(n + 2)$ is coprime to an odd prime $p$ exactly when $n$ avoids the two classes 0 and $-2 \mathbin{\mathrm{mod}}  p$, so $g(p) = 2/p$. The average value of $p \cdot  g(p)$ is called the **dimension** of the sieve problem: 1 for primes, 2 for twin primes. Higher dimension means more is removed at each prime, and the problem gets harder.

### The central difficulty

The main term is a product we know how to estimate, by Mertens' theorems. The remainder term has one summand for each divisor $d$ of $P(z)$, that is, 2 to the power $\pi (z)$ of them, and each may be as large as 1. Legendre's formula takes $z = \sqrt{x}$ and drowns in remainders.

Every sieve method after Legendre controls the remainder in the same way: it **replaces $\mu (d)$ by weights $\lambda (d)$ that vanish for $d$ above some limit $D$**, chosen so that the result is still an upper or lower bound for $S(A, z)$. Then only divisors $d \le  D$ contribute remainders, and the total error is at most about D. The art lies in choosing the weights so that the main term changes as little as possible. The largest $D$ for which the remainders are still controlled is called the **level of distribution** of A; for the integers up to $x$, $D$ can be almost as large as $x$ itself.

## 6.2 The sieve paradox explained

The independence heuristic is correct when the sifting range is small compared with the set being sifted, and wrong by a computable factor when the range reaches a fixed power of $x$. Legendre's choice $z = \sqrt{x}$ sits squarely in the second regime, which is why the 12% error of Chapters 2 and 3 is permanent.

Write $\Phi (x, z)$ for the number of $n \le  x$ with no prime factor below $z$, and measure the sifting range by

$$
u = \frac{\log x}{\log z}, \qquad\text{so that}\qquad z = x^{1/u}.
$$

Large $u$ means sieving by few, small primes; $u = 2$ is Legendre's sieve by all primes up to $\sqrt{x}$. The heuristic predicts $\Phi (x, z) \approx  x$ times the product of $(1 - 1/p)$ over $p < z$, which by Mertens' third theorem is about $x e^{-\gamma } /\log  z$.

### Small sifting range: the heuristic is right

**Theorem 6.1 (Fundamental lemma, simplest form).** As $u \to  \infty$, uniformly in $x$,

$$
\Phi(x, x^{1/u}) = x\prod_{p < x^{1/u}}\left(1 - \frac1p\right)\big(1 + \varepsilon(u)\big) + O\!\left(x^{1 - c}\right), \qquad \varepsilon(u) \to 0,
$$

for a constant $c > 0$; in fact $\varepsilon (u)$ decays faster than any power of $1/u$. The proof uses Brun's truncated weights (§6.3) with a level $D$ a small power of $x$. When the sifting primes are small enough, the remainders stay under control and divisibility by different primes really does behave independently.

### Large sifting range: Buchstab's function

**Theorem 6.2 (Buchstab, 1937).** For each fixed $u > 1$, as $x \to  \infty$,

$$
\Phi(x, x^{1/u}) \sim \frac{x\,\omega(u)}{\log x^{1/u}},
$$

where **Buchstab's function** $\omega$ is continuous, equals $1/u$ for $1 \le  u \le  2$, and satisfies the delay-differential equation

$$
\frac{d}{du}\big(u\,\omega(u)\big) = \omega(u - 1) \qquad (u > 2).
$$

The source of the equation is an exact identity, which follows from the recursion of Theorem 2.7 by removing the primes between $z$ and $w$ one at a time:

$$
\Phi(x, z) = \Phi(x, w) + \sum_{z \le p < w} \Phi\!\left(\frac{x}{p},\, p\right) \qquad (z < w).
$$

The case $1 < u \le  2$ is the Prime Number Theorem in disguise: when $z > \sqrt{x}$, the survivors are exactly 1 and the primes in $[z, x]$, so $\Phi (x, z) \sim  x/\log  x$, which is $x\omega (u)/\log  z$ with $\omega (u) = 1/u$. Theorem 6.2 therefore depends on Chapter 15 and is stated here for its explanatory value.

The values of $\omega$ approach $e^{-\gamma }$, but not monotonically:

| $u$ | 1 | 1.5 | 2 | 2.5 | 3 | large |
| --- | --- | --- | --- | --- | --- | --- |
| $\omega (u)$ | 1 | 0.6667 | 0.5 | 0.5622 | 0.5644 | $e^{-\gamma }  = 0.5615$ |

![Computed for this book by integrating the delay-differential equation with step 0.001](fig6.pdf){width=95%}

**This is the paradox, resolved.** The heuristic predicts $x e^{-\gamma } /\log  z$; the truth is $x \omega (u)/\log  z$. They agree when $u$ is large, because $\omega (u) \to  e^{-\gamma }$. At $u = 2$ they differ by the factor $e^{-\gamma } /\omega (2) = 2e^{-\gamma }  \approx  1.1229$, which is the 12% error found in Chapters 2 and 3.

The reason is visible in the identity above. For an integer $n \le  x$, divisibility by two different primes each larger than $\sqrt{x}$ is impossible, because their product would exceed $x$. The heuristic treats these events as independent with probabilities $1/p$ and $1/q$, and so it counts phantom integers with two large prime factors. When all sifting primes are small, such constraints are negligible; when they reach a fixed power of $x$, they are not.

### The numbers

For $x = 10^{6}$, comparing the true count of survivors with the heuristic product:

| $z$ | $u$ | Survivors $\Phi (10^{6} , z)$ | Heuristic $x \prod (1 - 1/p)$ | Ratio |
| --- | --- | --- | --- | --- |
| 10 | 6 | 228,571 | 228,571 | 1.0000 |
| 31 | 4.0 | 152,840 | 152,852 | 1.0001 |
| 100 | 3 | 120,760 | 120,317 | 0.9963 |
| 1,000 | 2 | 78,331 | 80,965 | 1.0336 |

For small $z$ the heuristic is essentially exact; at $z = 100$ it is already slightly off; at $z = \sqrt{x}$ it is 3.4% too high. The limiting value of 12.3% is approached only as $x \to  \infty$, because the convergence in Theorem 6.2 is slow (compare the slow convergence of $\pi (x)\log  x/x$ in Chapter 3).

## 6.3 Brun's sieve and the twin primes

Viggo Brun's idea (1915–1919) was to stop inclusion–exclusion early. A truncated sum is no longer exact, but it is an upper or lower bound, and it has far fewer remainder terms. With the truncation chosen well, the method proves that twin primes are rare enough for their reciprocals to have a finite sum.

### Truncated inclusion–exclusion

Write $\nu (d)$ for the number of prime factors of a squarefree $d$. The key inequality is the Bonferroni inequality of Exercise 2.13: for every element of $A$, and every even number $2k$,

$$
\sum_{\substack{d \mid \gcd(a, P(z)) \\ \nu(d) \le 2k}} \mu(d) \;\ge\; \begin{cases} 1 & \gcd(a, P(z)) = 1, \\ 0 & \text{otherwise.}\end{cases}
$$

It holds because for an element with $r \ge  1$ relevant prime factors, the left side is a partial sum of the alternating binomial sequence $C(r, 0) - C(r, 1) + C(r, 2) - \cdots$, stopped after a positive term, and such partial sums are non-negative. Summing over $a \in  A$ gives **Brun's pure sieve**:

$$
S(A, z) \;\le\; \sum_{\substack{d \mid P(z) \\ \nu(d) \le 2k}} \mu(d)\,|A(d)| = X\sum_{\substack{d \mid P(z) \\ \nu(d) \le 2k}} \mu(d)\,g(d) + \sum_{\substack{d \mid P(z) \\ \nu(d) \le 2k}} \mu(d)\,r(d).
$$

There are now at most $\pi (z)^{2k}$ remainder terms instead of 2 to the power $\pi (z)$. The price is that the truncated main term differs from the full product of $(1 - g(p))$. The difference is bounded by the first omitted terms, which a Taylor-series argument controls:

$$
\left|\,\sum_{\substack{d \mid P(z) \\ \nu(d) \le 2k}} \mu(d)\,g(d) - \prod_{p < z}\big(1 - g(p)\big)\right| \;\le\; \frac{1}{(2k+1)!}\Big(\sum_{p < z} g(p)\Big)^{2k+1}.
$$

For twin primes, the sum of $g(p) = 2/p$ over $p < z$ is about $2 \log  \log  z$. Taking $k$ a suitable multiple of $\log  \log  x$ makes the factorial overwhelm the power, while $z = x$ raised to the power $1/(c \log  \log  x)$ keeps the number of remainders, $\pi (z)^{2k}$, below $\sqrt{x}$, say.

### Brun's theorem

Carrying out these choices gives an upper bound for the number $\pi _{2} (x)$ of twin prime pairs $(p, p + 2)$ with $p \le  x$. The twin primes larger than $z$ all survive sifting by the primes below $z$, so $\pi _{2} (x) \le  S(A, z) + z$.

**Theorem 6.3 (Brun, 1919).** There is a constant $C$ such that for $x \ge  3$,

$$
\pi_2(x) \;\le\; C\,\frac{x\,(\log\log x)^2}{(\log x)^2}.
$$

**Corollary 6.4.** The sum of the reciprocals of the twin primes converges:

$$
B_2 = \left(\frac13 + \frac15\right) + \left(\frac15 + \frac17\right) + \left(\frac1{11} + \frac1{13}\right) + \left(\frac1{17} + \frac1{19}\right) + \cdots < \infty.
$$

*Proof.* By partial summation (Theorem 5.7), the sum of $1/p$ over twin primes $p \le  x$ is $\pi _{2} (x)/x$ plus the integral of $\pi _{2} (t)/t^{2}$ from 2 to $x$. By Theorem 6.3 the integrand is at most $C(\log  \log  t)^{2} /(t (\log  t)^{2} )$, whose integral to infinity converges, since $(\log  \log  t)^{2}$ grows more slowly than any power of $\log  t$. The same holds for the partners $p + 2$. $\blacksquare$

Brun's paper of 1919 announced the result in its title: the series $1/5 + 1/7 + 1/11 + 1/13 + 1/17 + 1/19 + \cdots$ "is convergent or finite." The phrase "or finite" is honest: the theorem does not decide whether there are infinitely many twin primes. It shows only that if there are, they are much sparser than the primes, whose reciprocals diverge.

Theorem 6.3 loses only the factor $(\log  \log  x)^{2}$ compared with the Hardy–Littlewood prediction $2C_{2} x/(\log  x)^{2}$ of §1.6. Selberg's sieve (§6.4) removes that loss, giving an upper bound of the right order of magnitude.

### Brun's constant

The value $B_{2}  \approx  1.902160$ is known only approximately, by computing the sum up to a large bound and estimating the tail with the Hardy–Littlewood conjecture, which is unproven. The tail converges so slowly that even the sum up to $10^{16}$ is still noticeably short of the limit (Exercise 6.10).

In 1994, Thomas Nicely of Lynchburg College was computing $B_{2}$ on several machines when he noticed that results from one computer disagreed with the others. He traced the discrepancy to the floating-point division unit of Intel's new Pentium processor, which returned slightly wrong answers for certain divisions. Intel replaced the affected chips at a cost of about 475 million dollars. A question about twin primes found a flaw that ordinary testing had missed.

## 6.4 Selberg's upper-bound sieve

In 1947 Atle Selberg found a way to choose sieve weights by optimization rather than by truncation. His sieve is short to describe, gives upper bounds of the correct order of magnitude for primes, twin primes and primes in progressions, and is off from the truth by a factor of exactly 2 for the primes. That factor turns out to be no accident.

### Squares are never negative

Selberg's starting point is a triviality. Let $\lambda (d)$ be any real numbers, defined for squarefree $d$ dividing $P(z)$, with $\lambda (1) = 1$ and $\lambda (d) = 0$ for $d >$D. For any integer $a$,

$$
\mathbf{1}\big[\gcd(a, P(z)) = 1\big] \;\le\; \Big(\sum_{d \mid \gcd(a, P(z))} \lambda(d)\Big)^2.
$$

If a is coprime to $P(z)$, the only term is $\lambda (1) = 1$ and both sides equal 1. Otherwise the left side is 0 and the right side, a square, is at least 0. Summing over $a \in  A$ and expanding the square,

$$
S(A, z) \;\le\; \sum_{d_1, d_2} \lambda(d_1)\lambda(d_2)\,\big|A([d_1, d_2])\big| = X\sum_{d_1, d_2} \lambda(d_1)\lambda(d_2)\,g([d_1, d_2]) + R,
$$

where $[d_{1} , d_{2} ]$ is the least common multiple. The remainder $R$ involves only moduli up to $D$, so it is at most about $D$ in size for the primes. The main term is a quadratic form in the variables $\lambda (d)$, and Selberg's insight was to choose the $\lambda (d)$ to **minimize** it, subject to $\lambda (1) = 1$.

### The optimum

Diagonalizing the quadratic form (Exercise 6.12) shows that its minimum is $1/G$, where

$$
G = \sum_{\substack{d < \sqrt{D} \\ d \mid P(z)}} h(d), \qquad h \text{ multiplicative},\quad h(p) = \frac{g(p)}{1 - g(p)}.
$$

For the primes, $g(p) = 1/p$ and $h(p) = 1/(p - 1) = 1/p + 1/p^{2}  + \cdots$. With $z = \sqrt{D}$, expanding the product shows $G$ is at least the harmonic sum up to $\sqrt{D}$, so $G \ge  \log$D. Choosing $D$ a little smaller than $x$ to keep $R$ small:

**Theorem 6.5 (Selberg, 1947).** For every $\varepsilon  > 0$ and all sufficiently large $x$,

$$
\pi(x) \;\le\; (2 + \varepsilon)\,\frac{x}{\log x}.
$$

This is twice the truth, by the Prime Number Theorem, but it has the correct form, and it was obtained with nothing but a quadratic form and the Fundamental Theorem of Arithmetic.

### Applications

The same argument, with the appropriate set $A$, proves the following.

- **Brun–Titchmarsh theorem.** The number of primes in any interval of length $y$ is at most $(2 + \varepsilon )y/\log  y$. Montgomery and Vaughan (1973) proved the clean inequality $\pi (x + y) - \pi (x) \le  2y/\log  y$ for all $x \ge  1$ and $y > 1$.
- **Primes in progressions.** The number of primes $p \le  x$ with $p \equiv  a \pmod{q}$ is at most $(2 + \varepsilon )x/(\varphi (q) \log (x/q))$, uniformly in $q$. Bounds that hold uniformly in the modulus are exactly what analytic methods struggle to provide, and this one is used constantly in modern number theory.
- **Twin primes.** The number of twin prime pairs up to $x$ is at most a constant times $x/(\log  x)^{2}$, removing the $(\log  \log  x)^{2}$ of Brun's bound. Selberg's sieve gives $8C_{2}$, four times the Hardy–Littlewood prediction $2C_{2}$; Bombieri and Davenport (1966) improved this to $4C_{2}$, and later work has brought the constant below $3.4C_{2}$.

In every case the upper bound is off by at least a factor of 2 from the conjectured truth. The next section explains why.

## 6.5 The parity barrier

A sieve sees a set only through the sizes of its subsets $A(d)$. Selberg found two sets that look identical to every sieve, one containing all the primes and the other containing none. So no sieve can give a positive lower bound for primes, and no sieve upper bound can beat twice the truth. This is the **parity problem**.

### Selberg's example

Call $n$ **odd** if it has an odd number of prime factors, counted with multiplicity, and **even** otherwise; in the notation of Exercise 4.18, the Liouville function $\lambda (n)$ is −1 or +1 accordingly. Let $A_{-}$ be the odd numbers up to $x$ and $A_{+}$ the even numbers up to $x$. For each squarefree $d$, the multiples of $d$ are split almost evenly between the two sets:

$$
|A_{-}(d)| = \frac{x}{2d} + r_{-}(d), \qquad |A_{+}(d)| = \frac{x}{2d} + r_{+}(d),
$$

with small remainders. (That $\lambda (n)$ is balanced on the multiples of each $d$ is equivalent to the Prime Number Theorem; here we take it on faith.) So the two sets have the same size $X = x/2$, the same densities $g(d) = 1/d$, and remainders of the same size. Every sieve method, which uses only this information, must give the same bounds for both.

Now sift both sets by the primes below $\sqrt{x}$. An integer up to $x$ with no prime factor below $\sqrt{x}$ is either 1 or a prime. The primes are odd, with one prime factor, so

$$
S(A_{-}, \sqrt{x}) = \pi(x) - \pi(\sqrt{x}) \sim \frac{x}{\log x}, \qquad S(A_{+}, \sqrt{x}) = 1.
$$

The consequences are immediate:

- **No positive lower bound.** $A$ sieve lower bound for $S(A, \sqrt{x})$ must also hold for $A_{+}$, where the true count is 1. So the best a sieve can prove for the primes is a lower bound of essentially zero.
- **Upper bounds lose a factor of 2.** $A$ sieve upper bound must also hold for $A_{-}$, whose survivors number $x/\log  x$. In terms of $X = x/2$, that is $2X/\log  x$. Selberg's bound in Theorem 6.5 is therefore the best any sieve can do. The factor of 2 is the parity problem made visible.

The same obstruction blocks sieve proofs of the twin prime conjecture and of Goldbach's conjecture, and it explains why Brun and Selberg could obtain upper bounds for twin primes but never lower bounds.

### Getting around the barrier

The barrier applies to sieves that use only the sizes of the sets $A(d)$. The great sieve results since 1970 have succeeded by changing the question or by adding information of a different kind.

- **Accept two factors (Chen, 1973).** Chen Jingrun proved that there are infinitely many primes $p$ for which $p + 2$ is either prime or a product of two primes, and that every large even number is a prime plus such a number. Allowing two prime factors makes parity irrelevant: the sieve no longer needs to distinguish one factor from two.
- **Bilinear information (Friedlander and Iwaniec, 1998).** They proved that there are infinitely many primes of the form $x^{2}  + y^{4}$, a very thin set, by feeding the sieve estimates for sums of a special shape (bilinear forms) that a parity-blind sieve cannot generate. Heath-Brown (2001) did the same for $x^{3}  + 2y^{3}$.
- **Bounded gaps (Zhang, Maynard, Tao, 2013).** These results combine a sieve of Goldston, Pintz and Yıldırım with information about primes in progressions on average (the Bombieri–Vinogradov theorem). They prove that infinitely many pairs of primes differ by at most 246. The parity barrier is the known reason the method cannot reach 2.
- **The elementary proof of the Prime Number Theorem (Selberg and Erdős, 1948).** Selberg's proof uses a "symmetry formula," an identity in which primes and products of two primes appear together with matching weights. It is sieve-flavored, but the identity carries the extra information that a pure sieve lacks.

### The end of Part II

Part II has taken the elementary tools as far as they go. Sieves give the right order of magnitude for $\pi (x)$ from above, Chebyshev's binomial bounds give it from below (Exercise 5.13), and Mertens' theorems pin down weighted averages over primes with error terms. What they cannot give is the statement $\pi (x) \sim  x/\log  x$, and the parity barrier shows that this is not a matter of insufficient cleverness. Part III builds a different tool, analysis in the complex plane, which treats the primes not one residue class at a time but all at once, through the function $\zeta (s)$.

## 6.6 Exercises

6.1 ◦ For $A =$ {1, 2, …, $x$} with $X = x$ and $g(d) = 1/d$, show that $|r(d)| \le  1$ for every $d$.

6.2 • For the twin prime problem, $A =$ {$n(n + 2)$ : $n \le  x$}, verify that $g(2) = 1/2$ and $g(p) = 2/p$ for odd $p$. For $x = 10^{6}$ and $z = 100$, compare the main term $X$ times the product of $(1 - g(p))$ over $p < z$ with the true number of $n \le  x$ for which $n(n + 2)$ has no prime factor below 100.

6.3 • For $A =$ {$n^{2}  + 1$ : $n \le  x$}, find $g(p)$ for every prime $p$ (use Lemma 1.12 and Exercise 2.20). Show that the dimension of this sieve problem is 1.

6.4 ◦ Derive the Buchstab identity of §6.2 from the definition of $\Phi (x, z)$, by classifying the integers counted by $\Phi (x, z)$ but not by $\Phi (x, w)$ according to their smallest prime factor.

6.5 • Solve the delay-differential equation for $\omega$ on \[2, 3\] to show that $\omega (u) = (1 + \log (u - 1))/u$ there. Check the values $\omega (2.5)$ and $\omega (3)$ in the table of §6.2.

6.6 • Show that an integer $n \le  x$ with no prime factor below $\sqrt[3]{x}$ is 1, a prime, or a product of two primes each greater than $\sqrt[3]{x}$. Use Mertens' second theorem to count the products of two such primes, and so derive the formula of Exercise 6.5 at $u = 3$ heuristically.

6.7 \symstar{} Solve the equation for $\omega$ numerically on \[1, 8\]. Plot $\omega (u) - e^{-\gamma }$ on a logarithmic vertical scale and describe how it oscillates as it decays.

6.8 • Prove that the alternating partial sum $C(r, 0) - C(r, 1) + \cdots  + C(r, 2k)$ equals $C(r - 1, 2k)$ for $r \ge  1$, and hence is non-negative. Show that stopping after an odd term gives a non-positive sum, so odd truncations of Brun's sieve give lower bounds.

6.9 • Explain why the lower-bound version of Brun's sieve, applied to the primes up to $x$ with $z = \sqrt{x}$, cannot produce a positive lower bound, using the parity example of §6.5.

6.10 \symstar{} Compute the sum of reciprocals of twin primes up to $10^{8}$. Assuming the Hardy–Littlewood conjecture, the tail beyond $x$ is about $4C_{2} /\log  x$; use this to extrapolate an estimate of $B_{2}$, and compare with 1.902160.

6.11 • Deduce from Theorem 6.3 that $\pi _{2} (x)/\pi (x) \to  0$, so that twin primes have density zero among the primes.

6.12 • (Selberg's quadratic form.) Let $g$ be multiplicative with $0 < g(p) < 1$, and write $f = 1/g$. Define the multiplicative function $f_{1}$ by $f_{1} (p) = f(p) - 1$, so that $f(m)$ is the sum of $f_{1} (k)$ over the divisors $k$ of $m$, and note that $f_{1} (p) = 1/h(p)$ with $h$ as in §6.4.

$(a)$ Using $g([d_{1} , d_{2} ]) = g(d_{1} )g(d_{2} )f(\gcd (d_{1} , d_{2} ))$, show that

$$
Q = \sum_{d_1, d_2} \lambda(d_1)\lambda(d_2)\, g([d_1, d_2]) = \sum_{k} f_1(k)\, y(k)^2, \qquad y(k) = \sum_{d:\; k \mid d} \lambda(d)\, g(d).
$$

$(b)$ By Möbius inversion, show that the condition $\lambda (1) = 1$ is equivalent to the sum of $\mu (k)y(k)$ over $k$ being 1.

$(c)$ Apply the Cauchy–Schwarz inequality to that sum to show $Q \ge  1/G$, where $G$ is the sum of $h(k)$ over the squarefree $k < \sqrt{D}$ dividing $P(z)$. Find the choice of $y(k)$, and hence of $\lambda (d)$, that attains equality.

6.13 • Show that for $g(p) = 1/p$, the sum $G$ in §6.4 is at least the sum of $1/n$ over $n < \sqrt{D}$, and hence at least $\log  \sqrt{D}$.

6.14 ◦ For $y = 1{,}000$, find the largest number of primes in any interval $[x, x + y]$ with $x \le  10^{7}$. Compare it with the Brun–Titchmarsh bound $2y/\log  y$ and with the average $y/\log  x$.

6.15 • Show that the sum of $\lambda (d)$ over the divisors $d$ of $n$ is 1 if $n$ is a perfect square and 0 otherwise.

6.16 • For $x = 10^{6}$, count the even and odd integers (in the sense of §6.5) among the multiples of $d$ for $d = 1$, 2, 3, 6, 30. Then count the survivors in each set after sifting by the primes below 1,000. Relate what you find to the parity barrier.

6.17 • Show that if $p \le  x$ is prime and $p + 2$ has no prime factor below $\sqrt[3]{x + 2}$, then $p + 2$ is a prime or a product of two primes. This is the starting point of Chen's theorem.

6.18 \symstar{} (History.) Write an account of Thomas Nicely's discovery of the Pentium division bug in 1994. What exactly went wrong in the processor, and why did ordinary testing miss it?

6.19 \symstar{} (History.) Selberg received the Fields Medal in 1950, partly for his sieve. Read about the reception of his sieve and of the elementary proof of the Prime Number Theorem, and summarize what each contributed to the subject.

## 6.7 Notes and further reading

**Introductions.** A. C. Cojocaru and M. R. Murty, *An Introduction to Sieve Methods and Their Applications* (2005), is the most accessible full treatment and covers Brun's and Selberg's sieves with complete proofs. H. Halberstam and $H$.-E. Richert, *Sieve Methods* (1974), is the classical monograph. J. Friedlander and H. Iwaniec, *Opera de Cribro* (2010), is the modern encyclopedic reference, and its early chapters explain the parity problem with unusual clarity.

**Brun.** V. Brun, "La série 1/5 + 1/7 + 1/11 + 1/13 + 1/17 + 1/19 + 1/29 + 1/31 + 1/41 + 1/43 + 1/59 + 1/61 + … où les dénominateurs sont nombres premiers jumeaux est convergente ou finie," *Bulletin des Sciences Mathématiques* 43 (1919). The title lists the denominators that were known at the time to be twin primes, which gives a sense of how concrete the question was.

**Buchstab's function.** A. A. Buchstab, "Asymptotic estimates of a general number-theoretic function" (in Russian), *Matematicheskii Sbornik* 2 (1937). G. Tenenbaum, *Introduction to Analytic and Probabilistic Number Theory* ($3rd$ ed., 2015), Chapter III.6, treats $\omega$ and its companion, Dickman's function for smooth numbers, in depth.

**Selberg's sieve and the parity problem.** A. Selberg, "On an elementary method in the theory of primes," *Det Kongelige Norske Videnskabers Selskabs Forhandlinger* 19 (1947). Selberg's own later reflections on the parity problem are in his *Collected Papers*, volume 2. H. L. Montgomery and R. C. Vaughan, "The large sieve," *Mathematika* 20 (1973), contains the sharp Brun–Titchmarsh inequality.

**Beyond parity.** J. Friedlander and H. Iwaniec, "The polynomial $X^{2}  + Y^{4}$ captures its primes," *Annals of Mathematics* 148 (1998). Y. Zhang, "Bounded gaps between primes," *Annals of Mathematics* 179 (2014). J. Maynard, "Small gaps between primes," *Annals of Mathematics* 181 (2015). For a non-specialist account of bounded gaps, see A. Granville, "Primes in intervals of bounded length," *Bulletin of the American Mathematical Society* 52 (2015).

**The Pentium bug.** T. Nicely's own account, "Enumeration to $10^{14}$ of the twin primes and Brun's constant," *Virginia Journal of Science* 46 (1995), describes both the mathematics and the discovery.

**Looking ahead.** Part III begins with Chapter 7, which extends the calculus of Chapter 4 to functions of a complex variable. The first new object is the complex power $n^{-s}$, and the first new question is what the series for $\zeta (s)$ means when $s$ is complex.

## Computational projects

**$P6.1$ Buchstab's function.** Solve the delay-differential equation for $\omega (u)$ numerically on \[1, 6\] and reproduce the chart of §6.2. Then compute the number of integers up to $10^{6}$ free of prime factors below $z$, for several $z$, and compare with the prediction from $\omega$.

**$P6.2$ Twin primes and Brun's constant.** Count twin prime pairs up to $10^{9}$ with a segmented sieve, compare with the Hardy–Littlewood prediction $2C_{2}  \int  dt/(\log  t)^{2}$, and compute the partial sums of Brun's series. How close do you get to $B_{2}  \approx  1.902$?



```{=latex}
\part[The Complex-Analysis Toolkit]{The Complex-Analysis Toolkit\\[2.5em]\parbox{0.8\textwidth}{\normalfont\normalsize\itshape\raggedright Why leave the real line? Because the information we need about primes is hidden in the behavior of $\zeta(s)$ where its series does not converge, and only complex variables can reach it. Part III develops exactly the complex analysis the rest of the book uses, and no more. Chapter 7 defines holomorphic functions and shows that $\zeta$ is one; Chapter 8 proves Cauchy's theorem and the residue calculus that will count zeros and extract primes; Chapter 9 explains how a function given by a series can be continued past the point where the series stops; and Chapter 10 develops the Gamma function, the factor that makes $\zeta$ symmetric.}}
```


# Chapter 7. Holomorphy

Euler studied $\zeta (s)$ for real $s$. Riemann's decisive step in 1859 was to let $s$ be complex. On the real line, $\zeta$ is a smooth function with a single interesting feature, its pole at $s = 1$. In the complex plane, it becomes a rigid object whose values in one small region determine it everywhere, whose zeros can be counted and located, and whose behavior encodes the fine distribution of the primes.

Part III supplies the complex analysis this needs, and only that. This chapter covers complex numbers and functions, the meaning of a complex derivative, and power series. Chapter 8 proves Cauchy's theorem and its consequences; Chapter 9 develops analytic continuation, the idea that makes sense of $\zeta (s)$ where its series diverges; Chapter 10 studies the Gamma function, which appears in the functional equation of $\zeta$.

The chapter ends by looking at $\zeta (s)$ itself on the half-plane where its series converges. Already there, the picture is richer than on the real line: on each vertical line, $|\zeta (s)|$ oscillates forever between two bounds determined by the primes.

**Notation.** Following Riemann, we write a complex variable as $s = \sigma  +$ it, with $\sigma  = \operatorname{Re}  s$ and $t = \operatorname{Im}  s$ real. For a general complex number we also use $z = x + iy$.

## 7.1 Complex numbers, exponentials and logarithms

The complex exponential turns addition into multiplication and rotation into addition of angles. Its inverse, the logarithm, is many-valued, and that small complication is the source of the most important phenomena in Part III. For the zeta function, though, we only ever need powers of positive integers, and those are perfectly well defined.

### Review

A complex number $z = x + iy$ has **modulus** $|z| = \sqrt{x^{2}  + y^{2} }$ and **conjugate** $\bar{z}  = x - iy$, with $z \bar{z}  = |z|^{2}$. The modulus satisfies $|zw| = |z||w|$ and the **triangle inequality** $|z + w| \le  |z| + |w|$. Every nonzero $z$ can be written in **polar form** $z = r(\cos  \theta  + i \sin  \theta )$, with $r = |z|$ and $\theta$ an **argument** of $z$, determined up to adding a multiple of $2\pi$.

### The exponential

For $z = x + iy$, define

$$
e^{z} = e^{x}\left(\cos y + i \sin y\right).
$$

The addition formulas for sine and cosine are exactly what is needed to prove $e^{z+w}  = e^{z}  e^{w}$. The modulus is $|e^{z} | = e^{x}$, so it depends only on the real part, and the imaginary part only rotates. In particular $e^{z}$ is never zero, and it is periodic with period $2\pi i$:

$$
e^{z + 2\pi i} = e^{z}, \qquad e^{i\pi} = -1.
$$

The second identity, Euler's, is often rearranged to connect the five constants 0, 1, $i$, $e$ and $\pi$ in a single equation. Section 7.4 shows that $e^{z}$ also equals its power series $1 + z + z^{2} /2! + \cdots$, which is how Euler found the formula in 1748.

### The logarithm

$A$ **logarithm** of a nonzero complex number $z$ is any $w$ with $e^{w}  = z$. Writing $z = r(\cos  \theta  + i \sin  \theta )$, the solutions are

$$
w = \log r + i(\theta + 2\pi k), \qquad k \in \mathbb{Z}.
$$

So every nonzero $z$ has infinitely many logarithms, differing by multiples of $2\pi i$. Choosing the argument in $(-\pi , \pi ]$ gives the **principal logarithm** $\operatorname{Log}  z$. It agrees with the ordinary logarithm on the positive real axis, but it jumps by $2\pi i$ across the negative real axis, where the argument switches from near $\pi$ to near $-\pi$.

**Counterexample.** The rule $\log (zw) = \log  z + \log  w$ fails for principal values. With $z = w = -1$, $\operatorname{Log} (zw) = \operatorname{Log}  1 = 0$, while $\operatorname{Log} (-1) + \operatorname{Log} (-1) = i\pi  + i\pi  = 2\pi i$. The rule holds only up to a multiple of $2\pi i$. Section 7.5 shows that this is not a defect of the definition: no continuous logarithm can exist on any region that encircles 0.

### Complex powers of positive numbers

For $a > 0$ and complex $s$, define

$$
a^{s} = e^{s \log a},
$$

using the ordinary real logarithm of a. There is no ambiguity, and the usual rules $a^{s+w}  = a^{s}  a^{w}$ and $(ab)^{s}  = a^{s}  b^{s}$ hold for positive a and $b$ (Exercise 7.3). For a positive integer $n$ and $s = \sigma  +$ it, this gives

$$
n^{-s} = n^{-\sigma}\, e^{-it\log n} = n^{-\sigma}\Big(\cos(t \log n) - i \sin(t\log n)\Big).
$$

So **the modulus of $n^{-s}$ is $n$ to the power $-\sigma$: the real part of $s$ controls the size, and the imaginary part only rotates.** Picture each term of $\sum  n^{-s}$ as an arrow of that length, pointing at angle $-t \log  n$. As $n$ increases, the arrows shrink and turn by ever smaller amounts, since the angle between consecutive arrows is $t \log (1 + 1/n) \approx  t/n$. For example, with $s = 2 + i$,

$$
2^{-s} = \tfrac14\, e^{-i\log 2} \approx 0.25\,(0.769 - 0.639\,i).
$$

Powers of non-real bases are genuinely many-valued. For instance, using the logarithms of $i$,

$$
i^{\,i} = e^{\,i\log i} = e^{\,i \cdot i(\pi/2 + 2\pi k)} = e^{-\pi/2 - 2\pi k}, \qquad k \in \mathbb{Z},
$$

which is about 0.208 for the principal logarithm $(k = 0)$, and a different real number for each other $k$. The zeta function never needs such powers.

## 7.2 Limits and series in $\mathbb{C}$

Everything in Chapter 4 that was proved using absolute values holds word for word for complex numbers. In particular the zeta series converges absolutely on the half-plane $\sigma  > 1$, the Euler product holds there, and $\zeta (s)$ has no zeros there.

### Convergence

A sequence of complex numbers $z_{n}$ **converges** to $w$ if $|z_{n}  - w| \to  0$, which happens exactly when the real parts and the imaginary parts converge separately. Since $\mathbb{R}$ is complete, so is $\mathbb{C}$: every Cauchy sequence of complex numbers converges. A series $\sum  a_{n}$ of complex numbers **converges absolutely** if $\sum  |a_{n} |$ converges, and then it converges.

The following results of Chapter 4 transfer with the same proofs, because each used only the triangle inequality and completeness:

- absolutely convergent series may be rearranged and grouped freely (Theorems 4.17 and 4.21);
- absolutely convergent series may be multiplied, and Dirichlet series multiply by Dirichlet convolution (Theorems 4.18 and 4.20);
- the Weierstrass $M$-test gives uniform convergence (Theorem 4.24), and uniform limits of continuous functions are continuous (Theorem 4.23).

The ordering results of Chapter 4 do not transfer. There is no Leibniz test for complex terms, since "alternating" has no meaning in $\mathbb{C}$, and the monotone convergence theorem has no analogue. This is one more reason that absolute convergence is the working tool in the complex domain.

### The zeta function for $\sigma  > 1$

**Theorem 7.1.** The series

$$
\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s}
$$

converges absolutely for every $s$ with $\sigma  > 1$, and uniformly on every half-plane $\sigma  \ge  1 + \delta$ with $\delta  > 0$. Its sum is a continuous function of $s$ there.

*Proof.* By §7.1, $|n^{-s} |$ equals $n$ to the power $-\sigma$, which is at most $n$ to the power $-1 - \delta$ on the half-plane. The series of these bounds converges by Corollary 4.11, and the $M$-test does the rest. $\blacksquare$

The region of convergence is $a$ **half-plane**, not a disk. This is the basic geometric difference between Dirichlet series and power series: the size of $n^{-s}$ depends only on $\sigma$, so convergence is decided by how far to the right $s$ lies, regardless of $t$. On the line $\sigma  = 1$ the series diverges, and for $\sigma  \le  0$ its terms do not even tend to zero (Exercise 7.6). Defining $\zeta (s)$ to the left of $\sigma  = 1$ is the task of Chapters 9 and 12.

### The Euler product and the absence of zeros

The proof of Theorem 5.3 used only absolute convergence and unique factorization, so it holds for complex $s$:

**Theorem 7.2.** For $\sigma  > 1$,

$$
\zeta(s) = \prod_p \frac{1}{1 - p^{-s}}, \qquad \frac{1}{\zeta(s)} = \sum_{n=1}^{\infty} \frac{\mu(n)}{n^s},
$$

and in particular **$\zeta (s) \ne  0$ for $\sigma  > 1$**.

*Proof.* The product formula follows exactly as in Theorem 5.3, with |·| in place of absolute values of reals. For the second formula, the series of $\mu (n)n^{-s}$ converges absolutely for $\sigma  > 1$, and its Dirichlet product with the series for $\zeta (s)$ is the series of $(\mu  \ast  1)(n)n^{-s}$, which by Lemma 2.4 is just 1. A number whose product with something is 1 cannot be zero. $\blacksquare$

The statement that $\zeta$ has no zeros with $\sigma  > 1$ looks modest. It is the first of three regions in which the zeros of $\zeta$ are understood: $\sigma  > 1$ (here), the line $\sigma  = 1$ (Chapter 14, the heart of the Prime Number Theorem), and $\sigma  < 0$ (Chapter 17, where the zeros are known exactly). The strip $0 \le  \sigma  \le  1$ between them is where the Riemann Hypothesis lives.

## 7.3 Complex differentiability

A complex derivative looks like a real one, but it must give the same answer whichever direction the increment comes from. That single requirement is so strong that it forces the real and imaginary parts of the function to be linked by two partial differential equations, and in Chapter 8 it will force the function to be infinitely differentiable.

**Definition 7.3.** Let $f$ be defined on an open set $U \subseteq  \mathbb{C}$. Then $f$ is **complex differentiable** at $z \in  U$ if the limit

$$
f'(z) = \lim_{h \to 0} \frac{f(z + h) - f(z)}{h}
$$

exists, where $h$ tends to 0 through complex values in any manner. If $f$ is complex differentiable at every point of $U$, it is **holomorphic** on $U$.

The usual rules for sums, products, quotients and compositions hold with the usual proofs. So polynomials are holomorphic on $\mathbb{C}$, with $(z^{n} )' = nz^{n-1}$, and rational functions are holomorphic wherever their denominators are nonzero.

### Two counterexamples

**Conjugation.** Let $f(z) = \bar{z}$. The difference quotient is $\bar{h} /h$. If $h$ is real, it equals 1; if $h$ is purely imaginary, it equals −1. The limit does not exist, at any point. So $\bar{z}$ is nowhere holomorphic, even though as a map of the plane it is a reflection, as smooth as a map can be. Complex differentiability is not a smoothness condition; it is a condition on the *shape* of the derivative.

**The squared modulus.** Let $f(z) = |z|^{2}  = z \bar{z}$. At $z = 0$ the difference quotient is $\bar{h}$, which tends to 0, so $f'(0) = 0$. At any $z \ne  0$, the quotient is $\bar{z}  + \bar{h}  + z \bar{h} /h$, and the last term has no limit. So $|z|^{2}$ is complex differentiable at exactly one point, and holomorphic nowhere.

### The Cauchy–Riemann equations

Write $f = u + iv$, with $u$ and $v$ real-valued functions of $(x, y)$. If $f'(z)$ exists, compute it two ways. Along a real increment $h$,

$$
f'(z) = \frac{\partial u}{\partial x} + i\,\frac{\partial v}{\partial x},
$$

and along an imaginary increment ik, dividing by ik,

$$
f'(z) = \frac{\partial v}{\partial y} - i\,\frac{\partial u}{\partial y}.
$$

Equating real and imaginary parts gives the **Cauchy–Riemann equations**:

$$
\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}.
$$

**Theorem 7.4.** If $u$ and $v$ have continuous partial derivatives on $U$ satisfying the Cauchy–Riemann equations, then $f = u + iv$ is holomorphic on U. Conversely, if $f$ is holomorphic, the partial derivatives exist and satisfy the equations.

The converse was just shown. The forward direction follows from the real differentiability of $u$ and $v$, which continuous partials guarantee: the first-order change in $f$ is then a complex multiple of $h$, by the equations (Exercise 7.8).

**Example.** For $e^{z}$, $u = e^{x}  \cos  y$ and $v = e^{x}  \sin  y$. Then $\partial u/\partial x = e^{x}  \cos  y = \partial v/\partial y$ and $\partial u/\partial y = -e^{x}  \sin  y = -\partial v/\partial x$. So $e^{z}$ is holomorphic on $\mathbb{C}$, and its derivative, computed along the real direction, is $e^{x}  \cos  y + i e^{x}  \sin  y = e^{z}$.

The equations were found by d'Alembert in 1752 in a study of fluid flow, used by Euler, and made central by Cauchy (1814) and by Riemann in his 1851 doctoral thesis, where he took them as the *definition* of a complex function. Riemann's geometric viewpoint, which sees a holomorphic function as a map of the plane, runs through his work on the zeta function.

### Why rigidity is coming

Differentiating the equations once more (assuming second derivatives exist, which Chapter 8 proves) gives

$$
\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0,
$$

and the same for $v$: the real and imaginary parts of a holomorphic function are **harmonic**. Harmonic functions are determined on a disk by their values on its boundary circle, as a stretched membrane or a steady temperature distribution is. This is the first glimpse of the rigidity that Chapter 8 establishes in full: a holomorphic function cannot be modified locally without changing it everywhere. Real differentiable functions have nothing of the kind; for instance $x|x|$ is differentiable once on $\mathbb{R}$ but not twice.

## 7.4 Power series

Power series converge on disks, and inside their disk of convergence they are holomorphic and can be differentiated term by term as often as we like. They are the first large supply of holomorphic functions, and Chapter 8 shows they are the only ones: every holomorphic function is locally a power series.

### The disk of convergence

**Lemma 7.5 (Abel).** If the series $\sum  a_{n} w^{n}$ converges for some $w \ne  0$, then $\sum  a_{n} z^{n}$ converges absolutely for every $z$ with $|z| < |w|$, and uniformly on every smaller closed disk $|z| \le  r < |w|$.

*Proof.* The terms $a_{n} w^{n}$ tend to zero, so they are bounded, say by M. For $|z| \le  r$, the terms satisfy $|a_{n} z^{n} | \le  M(r/|w|)^{n}$, which is a convergent geometric series. The $M$-test finishes the proof. $\blacksquare$

It follows that there is a number $R$ in \[0, ∞\], the **radius of convergence**, such that the series converges absolutely for $|z| < R$ and diverges for $|z| >$ R. Cauchy (1821) and Hadamard (1892) gave a formula for it,

$$
\frac{1}{R} = \limsup_{n \to \infty} |a_n|^{1/n},
$$

proved by comparing with geometric series (Exercise 7.10). For a series centered at $z_{0}$, replace $z$ by $z - z_{0}$. Three examples show the range:

| Series | Radius |
| --- | --- |
| $\sum  z^{n}$ | 1 |
| $\sum  z^{n} /n!$ | ∞ |
| $\sum  n! z^{n}$ | 0 |

On the boundary circle anything can happen. The series $\sum  z^{n}$ diverges at every point of $|z| = 1$, since its terms have modulus 1. The series $\sum  z^{n} /n$ converges at every point of the circle except $z = 1$ (Exercise 7.11). The series $\sum  z^{n} /n^{2}$ converges absolutely at every point of the circle, yet its sum cannot be extended holomorphically past $z = 1$, a phenomenon studied in Chapter 9.

### Power series are holomorphic

**Theorem 7.6.** Let $f(z) = \sum  a_{n} z^{n}$ have radius of convergence $R > 0$. Then $f$ is holomorphic on the disk $|z| < R$, and its derivative is the differentiated series,

$$
f'(z) = \sum_{n=1}^{\infty} n\,a_n z^{n-1},
$$

which has the same radius of convergence. Consequently $f$ has derivatives of all orders on the disk, and $a_{n}  = f^{(n)} (0)/n!$.

*Sketch of proof.* The differentiated series has the same radius, because $n$ to the power $1/n$ tends to 1. For fixed $z$ with $|z| < r < R$, write the difference quotient of $f$ minus the differentiated series term by term. Each term is $a_{n}$ times

$$
\frac{(z+h)^n - z^n}{h} - n z^{n-1},
$$

which by the binomial theorem is at most $|h| n^{2}  r^{n-2}$ in modulus when $|z + h| \le  r$. Since $\sum  n^{2} |a_{n} |r^{n-2}$ converges, the whole difference is $O(|h|)$. $\blacksquare$

### Exponential and trigonometric functions

Define $e^{z}$, $\cos  z$ and $\sin  z$ by their Taylor series, all with infinite radius:

$$
e^z = \sum_{n=0}^{\infty} \frac{z^n}{n!}, \qquad \cos z = \sum_{n=0}^{\infty} \frac{(-1)^n z^{2n}}{(2n)!}, \qquad \sin z = \sum_{n=0}^{\infty} \frac{(-1)^n z^{2n+1}}{(2n+1)!}.
$$

Substituting $z = iy$ into the exponential series and separating even and odd terms gives $e^{iy}  = \cos  y + i \sin  y$, which is **Euler's formula** (1748). Multiplying the series (Theorem 4.18) proves $e^{z+w}  = e^{z} e^{w}$. Together these show that the series definition agrees with the definition of §7.1.

### Why radii are what they are

The real function $1/(1 + x^{2} )$ is smooth on the whole real line, yet its Taylor series at 0, which is $1 - x^{2}  + x^{4}  - \cdots$, converges only for $|x| < 1$. Real analysis has no explanation for the number 1. Complex analysis does: the function $1/(1 + z^{2} )$ blows up at $z = \pm i$, at distance 1 from the origin, and a power series cannot converge on a disk containing a point where its sum must be infinite. In general, the radius of convergence of the Taylor series of a holomorphic function is the distance to the nearest point where the function cannot be defined holomorphically (Chapter 8). The behavior of a function on the real line is controlled by what it does off the real line. That is the whole reason Riemann needed complex $s$.

## 7.5 What holomorphy looks like

Viewed as a map of the plane, a holomorphic function with nonzero derivative is, in the small, a rotation combined with a scaling. It preserves angles. Viewed through its logarithm, the plane has a hole at 0 that no continuous logarithm can cross, and keeping track of how arguments wind around holes is the basis of zero-counting in Chapter 21.

### Conformality

If $f$ is holomorphic near $z_{0}$, then for small $h$,

$$
f(z_0 + h) \approx f(z_0) + f'(z_0)\,h.
$$

Multiplication by the complex number $f'(z_{0} ) = \rho e^{i\alpha }$ scales every small displacement $h$ by $\rho$ and rotates it by $\alpha$. So if $f'(z_{0} ) \ne  0$, two curves meeting at $z_{0}$ at some angle are carried to two curves meeting at $f(z_{0} )$ at the same angle, with the same orientation. Such a map is called **conformal**. A real differentiable map of the plane can stretch differently in different directions; the Cauchy–Riemann equations are precisely the condition that it does not.

Where $f'(z_{0} ) = 0$, angles are multiplied. For $f(z) = z^{2}$, the rays from 0 at angles $\theta$ and $\varphi$ go to rays at angles $2\theta$ and $2\varphi$: the right angle between the positive real and imaginary axes opens into the straight angle between the positive and negative real axes.

Conformal maps have long been used to make maps of the Earth. Mercator's projection (1569) is conformal, which is why it preserves compass bearings and why it enlarges Greenland so badly: a conformal map can preserve angles or areas, but not both.

### The logarithm cannot go around the origin

**Theorem 7.7.** There is no continuous function $L$ on the punctured plane $\mathbb{C}  \setminus$ {0}, or even on the unit circle, with $\exp (L(z)) = z$ for all $z$.

*Proof.* Suppose $L$ were such a function on the circle $|z| = 1$, and define $g(\theta ) = L(\exp (i\theta ))$ for $0 \le  \theta  \le  2\pi$. Since $\exp (g(\theta )) = \exp (i\theta )$, the difference $g(\theta ) - i\theta$ is always a multiple of $2\pi i$; being continuous on an interval, it is constant. Then $g(2\pi ) - g(0) = 2\pi i$. But $\exp (2\pi i) = \exp (0) = 1$, so $g(2\pi )$ and $g(0)$ are both $L(1)$, and their difference is 0. Contradiction. $\blacksquare$

On the plane with the negative real axis removed, the principal logarithm $\operatorname{Log}  z$ of §7.1 is continuous, and by the Cauchy–Riemann equations it is holomorphic, with derivative $1/z$ (Exercise 7.13). Any region that does not surround 0 carries such $a$ **branch** of the logarithm; any region that does surround 0 carries none.

### Why this matters for $\zeta$

The series for $\zeta (s)$ uses only powers of positive integers, defined by real logarithms, so no branches arise. But the logarithm of $\zeta$ itself, and its argument, do require care. In Chapter 14 we take $\log  \zeta (s)$ on the half-plane $\sigma  > 1$, where $\zeta$ has no zeros and the Euler product supplies a natural branch:

$$
\log \zeta(s) = \sum_p \sum_{k=1}^{\infty} \frac{1}{k\,p^{ks}} \qquad (\sigma > 1).
$$

In Chapter 21, the number of zeros of $\zeta$ up to height $T$ will be computed by following the argument of $\zeta$ continuously along a path, and measuring how many times it winds around 0. Theorem 7.7 is the reason winding numbers exist.

## 7.6 The zeta function on the half-plane $\sigma  > 1$

On each vertical line to the right of $\sigma  = 1$, the modulus of $\zeta$ stays between two explicit bounds, and it comes arbitrarily close to both, infinitely often. The reason is that the numbers $\log  2$, $\log  3$, $\log  5$, … behave like independent frequencies, which is unique factorization in yet another guise.

### $\zeta$ is holomorphic

Each term $n^{-s}  = \exp (-s \log  n)$ is holomorphic in $s$, with derivative $-(\log  n)n^{-s}$. The series converges uniformly on each half-plane $\sigma  \ge  1 + \delta$ (Theorem 7.1). In Chapter 8 we prove Weierstrass's theorem that a uniform limit of holomorphic functions is holomorphic, and may be differentiated term by term. Granting it,

$$
\zeta'(s) = -\sum_{n=1}^{\infty} \frac{\log n}{n^s} \qquad (\sigma > 1),
$$

exactly as for real $s$ in §4.7. Since the coefficients of the series are real, $\zeta$ also satisfies the **reflection property** $\zeta (\bar{s} ) = \overline{\zeta(s)}$: values at conjugate points are conjugate. So it is enough to study $\zeta$ in the upper half-plane $t \ge  0$.

### Bounds on vertical lines

**Theorem 7.8.** For $\sigma  > 1$ and every real $t$,

$$
\frac{\zeta(2\sigma)}{\zeta(\sigma)} \;\le\; \left|\zeta(\sigma + it)\right| \;\le\; \zeta(\sigma).
$$

*Proof.* The upper bound is the triangle inequality: $|\sum  n^{-s} | \le  \sum  |n^{-s} | = \zeta (\sigma )$. For the lower bound, use the Euler product for $1/\zeta (s)$ and the triangle inequality on each factor:

$$
\left|\frac{1}{\zeta(s)}\right| = \prod_p \left|1 - p^{-s}\right| \le \prod_p \left(1 + p^{-\sigma}\right) = \prod_p \frac{1 - p^{-2\sigma}}{1 - p^{-\sigma}} = \frac{\zeta(\sigma)}{\zeta(2\sigma)}.
$$

Taking reciprocals gives the lower bound. $\blacksquare$

The upper bound is attained at $t = 0$. The lower bound is attained by no $t$, but it is approached. Choose a large $N$ and try to make each of the angles $t \log  2$, $t \log  3$, …, $t \log  p$, for the first $N$ primes $p$, close to an odd multiple of $\pi$. Then each factor $1 - p^{-s}$ is close to 1 plus the positive number $p$ to the power $-\sigma$, and the product approaches its upper bound. That such $t$ exist is a consequence of **Kronecker's theorem** on simultaneous approximation, together with the fact that $\log  2$, $\log  3$, $\log  5$, … are linearly independent over the rationals. That independence is unique factorization again. A relation

$$
a_2 \log 2 + a_3 \log 3 + a_5 \log 5 + \cdots = 0, \qquad a_p \in \mathbb{Z},
$$

would give 2 to the power $a_{2}$ times 3 to the power $a_{3}$ times $\cdots$ equal to 1, two different factorizations of the same rational number. Harald Bohr developed this idea in the 1910s into a detailed description of the values that $\zeta$ takes on vertical lines.

For $\sigma  = 2$ the bounds are $\zeta (4)/\zeta (2) = \pi ^{2} /15 \approx  0.658$ and $\zeta (2) = \pi ^{2} /6 \approx  1.645$. The chart shows $|\zeta (2 +$ it)| for $0 \le  t \le  50$. The maximum is attained at $t = 0$; the smallest value in this range is about 0.690, and values closer to 0.658 occur only for much larger $t$, when enough of the angles $t \log  p$ line up.

As $\sigma$ decreases toward 1, the upper bound $\zeta (\sigma )$ tends to infinity and the lower bound $\zeta (2\sigma )/\zeta (\sigma )$ tends to 0. So these bounds say nothing at all on the line $\sigma  = 1$. Whether $\zeta$ can vanish there is a deep question, and its answer, no, is equivalent to the Prime Number Theorem (Chapter 14).

![Computed with mpmath 1.3, sampled every 0.25 in $t$; dashed lines are the bounds of Theorem 7.8](fig7.pdf){width=95%}

## 7.7 Exercises

7.1 ◦ Write $1 + i$, −2 and $3 - 4i$ in polar form, and compute $(1 + i)^{8}$.

7.2 ◦ Find all complex $z$ with $e^{z}  = -2$, and all $z$ with $e^{z}  = i$.

7.3 ◦ For $a$, $b > 0$ and complex $s$, $w$, prove that $a^{s+w}  = a^{s} a^{w}$, $(ab)^{s}  = a^{s} b^{s}$ and $|a^{s} | = a$ raised to the power $\operatorname{Re}  s$.

7.4 ◦ Compute $3^{-s}$ for $s = 2 + 5i$ in the form $x + iy$, and its modulus and argument.

7.5 • Draw the first ten arrows $n^{-s}$ for $s = 1/2 + 14i$, placed head to tail. Describe the shape of the path. (This is a partial sum of a series that does not converge; Chapter 12 shows how to extract the value of $\zeta$ from such paths.)

7.6 • Show that $\sum  n^{-s}$ diverges for every $s$ with $\sigma  \le  0$, because its terms do not tend to 0. For $0 < \sigma  \le  1$, show that it diverges when $t = 0$, and (harder) for every $t$, using partial summation to compare with the integral of $x^{-s}$.

7.7 ◦ Show directly from the definition that $f(z) = z^{3}$ is holomorphic with derivative $3z^{2}$, and that $f(z) = \operatorname{Re}  z$ is nowhere holomorphic.

7.8 • Prove the forward direction of Theorem 7.4: if $u$, $v$ have continuous partial derivatives satisfying the Cauchy–Riemann equations, then $f = u + iv$ is complex differentiable.

7.9 • Show that a holomorphic function on a connected open set whose values are all real must be constant. (Use the Cauchy–Riemann equations.)

7.10 • Prove the Cauchy–Hadamard formula for the radius of convergence, by comparing with geometric series.

7.11 • Show that $\sum  z^{n} /n$ converges at every $z$ with $|z| = 1$ except $z = 1$. (Use partial summation with the partial sums of $z^{n}$, which are bounded when $z \ne  1$.)

7.12 ◦ Find the radius of convergence of the Taylor series of $1/(1 + z^{2} )$ at $z_{0}  = 1$, and explain the answer using the points $\pm i$.

7.13 • Show that the principal logarithm is holomorphic on $\mathbb{C}$ with the non-positive real axis removed, with derivative $1/z$. (Write $\operatorname{Log}  z = \log |z| + i \arg  z$ and check the Cauchy–Riemann equations in polar coordinates.)

7.14 • Show that there is no continuous square root on the unit circle: no continuous $g$ with $g(z)^{2}  = z$ for $|z| = 1$.

7.15 ◦ Verify the reflection property $\zeta (\bar{s} ) = \overline{\zeta(s)}$ for $\sigma  > 1$ directly from the series.

7.16 • Show that the product of $(1 + p^{-a} )$ over all primes $p$ equals $\zeta (a)/\zeta (2$a) for real $a > 1$, as used in Theorem 7.8. What does this product count?

7.17 • For $\sigma  > 1$, show that the real part of $\zeta (\sigma  +$ it) is positive whenever $\zeta (\sigma ) < 2$. Find the value of $\sigma$ where $\zeta (\sigma ) = 2$, and deduce that $\zeta (s)$ has positive real part on the half-plane to the right of it. (Hint: $\operatorname{Re}  \zeta (s) \ge  1 - (\zeta (\sigma ) - 1)$.)

7.18 \symstar{} Compute $|\zeta (2 +$ it)| for $0 \le  t \le  10^{4}$, and record the smallest value found. How close does it come to $\pi ^{2} /15$? Try to predict good values of $t$ by making $t \log  2$, $t \log  3$ and $t \log  5$ all close to odd multiples of $\pi$.

7.19 \symstar{} Plot the image under $\zeta$ of the vertical line $\sigma  = 2$, as a curve in the complex plane, for $0 \le  t \le  100$. Describe the region it fills.

7.20 \symstar{} (History.) Riemann's 1851 doctoral thesis, "Foundations for a general theory of functions of a complex variable," introduced the geometric viewpoint of this chapter. Read an account of it, and compare Riemann's definition of a complex function with Weierstrass's definition by power series.

## 7.8 Notes and further reading

**Complex analysis texts.** E. M. Stein and R. Shakarchi, *Complex Analysis* (2003), is the closest in spirit to Part III: it is concise, aimed at applications including number theory, and its last chapters treat the zeta function and the Prime Number Theorem. L. Ahlfors, *Complex Analysis* ($3rd$ ed., 1979), is the classic, with a strongly geometric viewpoint. T. Needham, *Visual Complex Analysis* (1997), makes the conformal picture of §7.5 vivid with hundreds of figures, and is the best book for building intuition.

**History.** The development from Euler to Cauchy to Riemann and Weierstrass is told in U. Bottazzini and J. Gray, *Hidden Harmony — Geometric Fantasies: The Rise of Complex Function Theory* (2013). Riemann's thesis is in his *Collected Papers*, in the English translation by R. Baker, C. Christenson and H. Orde (2004).

**Values of $\zeta$ on vertical lines.** H. Bohr and B. Jessen developed the theory sketched in §7.6 in a series of papers around 1930. A modern account, with the probabilistic interpretation that treats the angles $t \log  p$ as independent random variables, is in E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function* ($2nd$ ed., revised by D. R. Heath-Brown, 1986), Chapter XI.

**Looking ahead.** Chapter 8 introduces integration along paths in the complex plane and proves Cauchy's theorem. From it follow the facts promised in this chapter: holomorphic functions are infinitely differentiable, equal their Taylor series, and are determined by their values on any small region.

## Computational projects

**$P7.1 \zeta$ on the line $\sigma  = 2$.** Using `zeta` from Appendix $K$, compute $|\zeta (2 +$ it)| for $0 \le  t \le  200$ and find its minimum. Compare with the lower bound $\zeta (4)/\zeta (2)$ of Theorem 7.8.

**$P7.2$ Domain coloring.** Color each point of the rectangle $-10 \le  \sigma  \le  10$, $0 \le  t \le  40$ by the argument of $\zeta (\sigma  +$ it) and shade by its modulus. Locate by eye the trivial zeros, the first few nontrivial zeros and the pole.


# Chapter 8. Cauchy's Theorem

Cauchy's theorem says that the integral of a holomorphic function around a closed loop is zero, provided the function has no singularities inside the loop. Almost everything distinctive about complex analysis follows from it: holomorphic functions are infinitely differentiable, equal their Taylor series, are determined by their boundary values, and can be counted on to behave well under limits. Where singularities are present, the integral is no longer zero, and its value, computed by residues, carries exactly the information that the explicit formulas of Chapter 19 extract from $\zeta$.

This chapter proves Cauchy's theorem in the form this book needs, with Goursat's proof for triangles, and derives its consequences. Three results are used repeatedly later: the integral formula and Cauchy's estimates (in Newman's proof of the Prime Number Theorem, Chapter 15, and in bounds for $\zeta '$, Chapters 14 and 21), Weierstrass's theorem on limits (to show that $\zeta$ and $\Gamma$ are holomorphic), and the argument principle (to count the zeros of $\zeta$, Chapter 21).

## 8.1 Paths and contour integrals

A complex integral is taken along a path, not over an interval. When the integrand has an antiderivative, the integral depends only on the endpoints; when it does not, the path matters, and the simplest example of this, $1/z$ around the origin, is the seed of residue theory.

### Definitions

$A$ **path** is a continuous, piecewise continuously differentiable map $\gamma$ : $[a, b] \to  \mathbb{C}$. It is **closed** if $\gamma (a) = \gamma (b)$. The **contour integral** of a continuous function $f$ along $\gamma$ is

$$
\int_\gamma f(z)\,dz = \int_a^b f\big(\gamma(t)\big)\,\gamma'(t)\,dt.
$$

A change of parameter that preserves direction does not change the integral; reversing direction changes its sign. The **length** of $\gamma$ is the integral of $|\gamma '(t)|$ over $[a, b]$.

**Lemma 8.1 (ML-inequality).** If $|f| \le  M$ on $\gamma$ and $\gamma$ has length $L$, then

$$
\left|\int_\gamma f(z)\,dz\right| \le M L.
$$

This crude estimate is the workhorse of every contour argument in the book: to show a piece of a contour contributes little, bound the integrand and multiply by the length.

### The fundamental example

Let $\gamma (t) = re^{it}$ for $0 \le  t \le  2\pi$, the circle of radius $r$ about 0, traversed counterclockwise. For an integer $n$,

$$
\oint_{|z| = r} z^n\,dz = \int_0^{2\pi} r^n e^{int}\cdot i r e^{it}\,dt = i r^{n+1}\int_0^{2\pi} e^{i(n+1)t}\,dt = \begin{cases} 2\pi i & n = -1, \\ 0 & n \ne -1. \end{cases}
$$

Every power of $z$ integrates to zero around the circle, except $1/z$. The whole of residue theory (§8.6) is this computation, applied term by term to a series.

### Primitives

$A$ **primitive** of $f$ on an open set $U$ is a holomorphic $F$ with $F' = f$ on U. If $f$ has a primitive, the chain rule gives $(F \circ  \gamma )'(t) = f(\gamma (t))\gamma '(t)$, and so

$$
\int_\gamma f(z)\,dz = F\big(\gamma(b)\big) - F\big(\gamma(a)\big).
$$

In particular the integral of $f$ around any closed path in $U$ is zero. Since $z^{n+1} /(n + 1)$ is a primitive of $z^{n}$ for $n \ne  -1$, this explains the zeros in the fundamental example.

**Counterexample.** The function $1/z$ has no primitive on $\mathbb{C}  \setminus$ {0}, because its integral around the unit circle is $2\pi i$, not 0. A primitive would be a holomorphic logarithm on the punctured plane, which Theorem 7.7 rules out. On the slit plane, $\operatorname{Log}  z$ is a primitive, and the integral around a closed path that does not cross the slit is zero. The $2\pi i$ records how much the argument of $z$ increases as $z$ travels once around 0.

## 8.2 Cauchy's theorem

On any region without holes, the integral of a holomorphic function around every closed path is zero. The proof begins with triangles, where a subdivision argument of Goursat needs nothing beyond the definition of the derivative, and builds a primitive from there.

### Goursat's lemma

**Lemma 8.2 (Goursat, 1900).** Let $f$ be holomorphic on an open set containing a closed triangle $T$ and its interior. Then the integral of $f$ around the boundary $\partial T$ is zero.

*Proof.* Let I be the modulus of the integral of $f$ around $\partial T$, and let $d$ and $p$ be the diameter and perimeter of T. Join the midpoints of the sides to divide $T$ into four congruent triangles. The integrals around their boundaries add up to the integral around $\partial T$, since the inner edges are traversed twice in opposite directions. So at least one of the four, call it $T_{1}$, has an integral of modulus at least $I/4$. Repeat with $T_{1}$, and so on, to get nested triangles $T_{1}  \supset  T_{2}  \supset  \cdots$ with

$$
\left|\oint_{\partial T_n} f(z)\,dz\right| \ge \frac{I}{4^n}, \qquad \operatorname{diam} T_n = \frac{d}{2^n}, \qquad \operatorname{perimeter} T_n = \frac{p}{2^n}.
$$

The nested closed triangles shrink to a single point $z_{0}$, at which $f$ is complex differentiable. So for $z$ near $z_{0}$,

$$
f(z) = f(z_0) + f'(z_0)(z - z_0) + \varepsilon(z)\,(z - z_0), \qquad \varepsilon(z) \to 0 \text{ as } z \to z_0.
$$

The first two terms are a polynomial in $z$, which has a primitive, so they integrate to zero around $\partial T_{n}$. For the last term, $|z - z_{0} | \le  d/2^{n}$ on $\partial T_{n}$. Given $\eta  > 0$, for large $n$ we have $|\varepsilon (z)| < \eta$ on $T_{n}$, and the ML-inequality gives

$$
\frac{I}{4^n} \le \left|\oint_{\partial T_n} \varepsilon(z)(z - z_0)\,dz\right| \le \eta\cdot\frac{d}{2^n}\cdot\frac{p}{2^n}.
$$

So $I \le  \eta  d p$ for every $\eta  > 0$, and $I = 0$. $\blacksquare$

Cauchy's original proof (1825) assumed that $f'$ is continuous and used Green's theorem from vector calculus. Édouard Goursat's proof removes that assumption. It matters: the continuity of $f'$ is one of the *conclusions* we want to draw, so it cannot be an assumption.

### From triangles to convex regions

**Theorem 8.3 (Cauchy's theorem for convex sets).** Let $f$ be holomorphic on a convex open set U. Then $f$ has a primitive on $U$, and the integral of $f$ around every closed path in $U$ is zero.

*Proof.* Fix $z_{0}  \in  U$ and define $F(z)$ as the integral of $f$ along the straight segment from $z_{0}$ to $z$, which lies in $U$ by convexity. For small $h$, Goursat's lemma applied to the triangle with vertices $z_{0}$, $z$, $z + h$ shows that $F(z + h) - F(z)$ is the integral of $f$ along the segment from $z$ to $z + h$. That integral equals $h f(z)$ plus a term bounded by $|h|$ times the maximum of $|f(w) - f(z)|$ over the segment, which tends to zero with $h$. So $F'(z) = f(z)$. The second statement follows from §8.1. $\blacksquare$

The proof still works if $f$ is merely continuous on $U$ and holomorphic at all but one point (Exercise 8.4). This small extension is exactly what the integral formula of §8.3 needs.

### Beyond convex sets

The same conclusion holds on any **simply connected** open set, one with no holes, and more generally for any closed path that can be continuously shrunk to a point without leaving the region where $f$ is holomorphic. We will not need the general topological version. In practice, every contour in this book is a circle, a rectangle, or a combination of segments and arcs, and the following consequence of Theorem 8.3 suffices.

**Deformation principle.** If two closed paths can be joined by a chain of overlapping convex regions on each of which $f$ is holomorphic, the integrals of $f$ around them are equal. In particular, the integral around a circle enclosing a single singularity does not depend on the radius, as long as no other singularity is crossed.

**Counterexample.** On the annulus $1 < |z| < 3$, the function $1/z$ is holomorphic, yet its integral around the circle $|z| = 2$ is $2\pi i$. The annulus has a hole, and the circle cannot be shrunk to a point within it. Holes in the domain are exactly what allow nonzero integrals, and the next sections turn this from an obstacle into a tool.

## 8.3 Cauchy's integral formula

The values of a holomorphic function inside a circle are determined by its values on the circle, through an explicit integral. Expanding that integral as a geometric series shows that every holomorphic function is locally a power series, and bounding it gives estimates for all derivatives at once.

**Theorem 8.4 (Cauchy's integral formula).** Let $f$ be holomorphic on an open set containing the closed disk $|w - z_{0} | \le  r$, and let $C$ be its boundary circle, traversed counterclockwise. Then for every $z$ with $|z - z_{0} | < r$,

$$
f(z) = \frac{1}{2\pi i}\oint_C \frac{f(w)}{w - z}\,dw.
$$

*Proof.* Define $g(w) = (f(w) - f(z))/(w - z)$ for $w \ne  z$, and $g(z) = f'(z)$. Then $g$ is continuous on a slightly larger disk and holomorphic except possibly at $z$, so its integral around $C$ is zero (Theorem 8.3 with Exercise 8.4). Hence

$$
\oint_C \frac{f(w)}{w - z}\,dw = f(z)\oint_C \frac{dw}{w - z}.
$$

The last integral equals $2\pi i$: expanding $1/(w - z)$ as a geometric series in $(z - z_{0} )/(w - z_{0} )$ and integrating term by term, only the first term survives, by the fundamental example of §8.1. $\blacksquare$

The formula is a statement about rigidity. A harmonic function, or a temperature distribution in equilibrium, is determined inside a disk by its boundary values; a holomorphic function is too. No real differentiable function has this property.

### Holomorphic functions are power series

**Theorem 8.5.** Let $f$ be holomorphic on an open set $U$, and let $D$ be any open disk centered at $z_{0}$ whose closure lies in U. Then on $D$,

$$
f(z) = \sum_{n=0}^{\infty} a_n (z - z_0)^n, \qquad a_n = \frac{f^{(n)}(z_0)}{n!} = \frac{1}{2\pi i}\oint_{|w - z_0| = r} \frac{f(w)}{(w - z_0)^{n+1}}\,dw,
$$

for any $r$ between the radius of $D$ and the distance from $z_{0}$ to the boundary of U. In particular $f$ has derivatives of all orders on $U$, and each is holomorphic.

*Proof.* In the integral formula, expand

$$
\frac{1}{w - z} = \frac{1}{(w - z_0) - (z - z_0)} = \sum_{n=0}^{\infty} \frac{(z - z_0)^n}{(w - z_0)^{n+1}}.
$$

For $|z - z_{0} | < |w - z_{0} | = r$ the series converges uniformly in $w$ on the circle, so it may be integrated term by term (Theorem 4.25). This gives the power series. By Theorem 7.6, a power series is infinitely differentiable, with $a_{n}  = f^{(n)} (z_{0} )/n!$. $\blacksquare$

Two consequences settle promises of earlier chapters. First, the Taylor series of $f$ at $z_{0}$ converges on the largest open disk around $z_{0}$ contained in $U$, which justifies the claim of §7.4 that the radius of convergence is the distance to the nearest point where $f$ cannot be defined holomorphically. Second, since $f'$ is holomorphic, so are the partial derivatives of its real and imaginary parts, and the harmonicity computation of §7.3 is valid.

In real analysis, differentiable functions need not be twice differentiable, and infinitely differentiable functions need not equal their Taylor series (the example $\exp (-1/x^{2} )$ of Chapter 9). In complex analysis, once differentiable means analytic. This is the single most important difference between the two subjects.

### Cauchy's estimates and Liouville's theorem

Bounding the integral for $a_{n}$ by the ML-inequality gives:

**Corollary 8.6 (Cauchy's estimates).** If $f$ is holomorphic on a neighborhood of the closed disk $|z - z_{0} | \le  r$ and $|f| \le  M$ on the boundary circle, then for every $n \ge  0$,

$$
\left|f^{(n)}(z_0)\right| \le \frac{n!\,M}{r^n}.
$$

A bound on $f$ alone controls all of its derivatives. This is used repeatedly in Chapters 14 and 21 to pass from bounds on $\zeta$ to bounds on $\zeta '$.

**Corollary 8.7 (Liouville's theorem).** $A$ bounded holomorphic function on all of $\mathbb{C}$ is constant.

*Proof.* If $|f| \le  M$ everywhere, apply Corollary 8.6 with $n = 1$ on a disk of any radius $r$: $|f'(z_{0} )| \le  M/r$. Letting $r \to  \infty$ gives $f' = 0$ everywhere. $\blacksquare$

**Counterexample from real analysis.** The function $\sin  x$ is bounded on $\mathbb{R}$ and not constant. Liouville's theorem is not contradicted, because $\sin  z$ is unbounded on $\mathbb{C}$: $\sin (iy) = i \sinh  y$, which grows exponentially. Boundedness on the real line says little; boundedness on the whole plane is a severe restriction.

**Corollary 8.8 (Fundamental Theorem of Algebra).** Every non-constant polynomial with complex coefficients has a root in $\mathbb{C}$.

*Proof.* If the polynomial $p$ had no root, $1/p$ would be holomorphic on $\mathbb{C}$. Since $|p(z)| \to  \infty$ as $|z| \to  \infty$, $1/p$ would also be bounded, hence constant by Liouville, so $p$ would be constant. $\blacksquare$

Gauss gave several proofs of this theorem, beginning with his doctoral dissertation of 1799. This one, the shortest, follows Cauchy (1844); Liouville's name is attached to the lemma because he lectured on it in 1847, and his lectures became widely known.

## 8.4 Limits of holomorphic functions

A uniform limit of holomorphic functions is holomorphic, and its derivatives are the limits of the derivatives. In real analysis this fails badly. In complex analysis it is a short consequence of Cauchy's theorem, and it is how we know that $\zeta (s)$ and $\Gamma (s)$ are holomorphic.

### Morera's theorem

Cauchy's theorem has a converse.

**Theorem 8.9 (Morera, 1886).** Let $f$ be continuous on an open disk $D$, and suppose the integral of $f$ around the boundary of every triangle in $D$ is zero. Then $f$ is holomorphic on $D$.

*Proof.* The construction in the proof of Theorem 8.3 uses only the vanishing of integrals around triangles. It produces $F$, holomorphic on $D$, with $F' = f$. By Theorem 8.5, the derivative of a holomorphic function is holomorphic, so $f$ is holomorphic. $\blacksquare$

### Weierstrass's theorem

Say that functions $f_{n}$ converge **locally uniformly** on $U$ if they converge uniformly on every closed disk contained in $U$.

**Theorem 8.10 (Weierstrass).** Let $f_{n}$ be holomorphic on an open set $U$ and converge locally uniformly to $f$. Then $f$ is holomorphic on $U$, and $f_{n} '$ converges locally uniformly to $f'$.

*Proof.* The function $f$ is continuous, as a uniform limit of continuous functions. On any disk in $U$, the integral of $f$ around a triangle is the limit of the integrals of $f_{n}$, which are all zero by Goursat's lemma. By Morera, $f$ is holomorphic. For the derivatives, apply Cauchy's estimate (Corollary 8.6, $n = 1$) to $f_{n}  - f$ on a slightly larger disk: $|f_{n} '(z) - f'(z)|$ is at most the maximum of $|f_{n}  - f|$ on that disk divided by its radius, which tends to zero uniformly. $\blacksquare$

**Contrast with real analysis.** Weierstrass's own example of 1872 is a uniform limit of trigonometric polynomials that is differentiable nowhere. Any continuous function on \[0, 1\] is even a uniform limit of polynomials (Weierstrass's approximation theorem, 1885). Uniform convergence preserves continuity on the real line, but nothing more. In the complex plane, it preserves everything.

### Consequences for Dirichlet series

**Corollary 8.11.** $\zeta (s)$ is holomorphic on the half-plane $\sigma  > 1$, and its derivatives may be computed term by term:

$$
\zeta^{(k)}(s) = (-1)^k \sum_{n=1}^{\infty} \frac{(\log n)^k}{n^s} \qquad (\sigma > 1,\; k \ge 0).
$$

*Proof.* The partial sums of $\sum  n^{-s}$ are holomorphic and, by Theorem 7.1, converge uniformly on every half-plane $\sigma  \ge  1 + \delta$, so in particular locally uniformly on $\sigma  > 1$. Apply Theorem $8.10 k$ times. $\blacksquare$

The same argument shows that every Dirichlet series $\sum  a(n)n^{-s}$ is holomorphic on the half-plane where it converges absolutely. This covers $1/\zeta (s)$, $\zeta (s)^{2}$, and the series for $\zeta '(s)/\zeta (s)$ used in Chapter 14.

### Integrals depending on a parameter

Several functions in this book are defined by integrals rather than series.

**Theorem 8.12.** Let $\varphi (t, s)$ be continuous for $t$ in an interval I and $s$ in an open set $U$, and holomorphic in $s$ for each fixed $t$. If the integral

$$
F(s) = \int_I \varphi(t, s)\,dt
$$

converges uniformly for $s$ in each closed disk inside $U$, then $F$ is holomorphic on $U$, and $F'$ is obtained by differentiating under the integral sign.

*Proof.* For a finite closed interval, the integral over a triangle in $U$ may be exchanged with the integral over $t$ (both integrands are continuous), giving zero by Goursat; so $F$ is holomorphic by Morera. For an infinite or open interval, $F$ is a locally uniform limit of integrals over finite closed subintervals, and Theorem 8.10 applies. $\blacksquare$

This theorem is used in Chapter 10 to show that Euler's integral for $\Gamma (s)$ is holomorphic on $\sigma  > 0$, and in Chapter 12 to show that the integral representation continuing $\zeta (s)$ to $\sigma  > 0$ is holomorphic.

## 8.5 Zeros and the maximum modulus principle

The zeros of a holomorphic function that is not identically zero are isolated, and each has a well-defined multiplicity. Its modulus cannot have a maximum inside a region. Both facts are immediate from the power series expansion, and both govern how we will study the zeros of $\zeta$.

### Isolated zeros

**Theorem 8.13.** Let $f$ be holomorphic on a disk $D$ centered at $z_{0}$, with $f(z_{0} ) = 0$, and not identically zero on D. Then there are a unique integer $m \ge  1$ and a holomorphic function $g$ on $D$ with $g(z_{0} ) \ne  0$ such that

$$
f(z) = (z - z_0)^m\, g(z).
$$

In particular $f$ has no other zeros in some smaller disk around $z_{0}$.

*Proof.* Expand $f$ in its Taylor series at $z_{0}$ (Theorem 8.5). Not every coefficient is zero, since otherwise $f$ would vanish on D. Let $m$ be the index of the first nonzero coefficient; then $f(z) = (z - z_{0} )^{m}  g(z)$, where $g$ is the power series with the remaining coefficients shifted down, and $g(z_{0} ) = a_{m}  \ne  0$. By continuity $g$ is nonzero near $z_{0}$. $\blacksquare$

The number $m$ is the **order** or **multiplicity** of the zero. A zero of order 1 is **simple**. Every zero of $\zeta$ that has ever been computed is simple, but it is not known whether all of them are (Chapter 20).

**Counterexamples from real analysis.** The real function $\exp (-1/x^{2} )$, extended by 0 at $x = 0$, has a zero of infinite order at 0: every derivative vanishes there, yet the function is not zero. The function $\sin (1/x)$ has zeros at $1/(k\pi )$, accumulating at 0. Neither situation is possible for a function holomorphic at 0. (Both functions are badly singular at $z = 0$ when $x$ is replaced by a complex variable; for instance $\exp (-1/z^{2} )$ is unbounded near 0 along the imaginary axis.)

In Chapter 9 the local statement of Theorem 8.13 becomes the global **identity theorem**: a holomorphic function on a connected open set that vanishes on a set with a limit point vanishes identically. That is the principle that makes analytic continuation unique.

### The mean value property and maximum modulus

Taking $z = z_{0}$ in Cauchy's integral formula, with $w = z_{0}  + re^{it}$, gives

$$
f(z_0) = \frac{1}{2\pi}\int_0^{2\pi} f\!\left(z_0 + re^{it}\right) dt.
$$

The value at the center is the average of the values on any circle around it.

**Theorem 8.14 (Maximum modulus principle).** If $f$ is holomorphic on a connected open set $U$ and $|f|$ attains a maximum at some point of $U$, then $f$ is constant. Consequently, if $U$ is bounded and $f$ is continuous on its closure, the maximum of $|f|$ over the closure is attained on the boundary.

*Proof.* Suppose $|f(z_{0} )|$ is maximal. By the mean value property, $|f(z_{0} )|$ is at most the average of $|f|$ over each small circle around $z_{0}$, and each value on the circle is at most $|f(z_{0} )|$. Equality forces $|f| = |f(z_{0} )|$ on every small circle, hence on a disk. A holomorphic function of constant modulus on a disk is constant (Exercise 8.11). The set where $f$ equals $f(z_{0} )$ is then open and closed in $U$, so it is all of $U$. $\blacksquare$

The maximum modulus principle is the starting point of a family of results, the Phragmén–Lindelöf theorems, that interpolate bounds for a function between two vertical lines. In Chapter 21 they bound $|\zeta (\sigma  +$ it)| in the critical strip from its known sizes on the lines $\sigma  = 1 + \delta$ and $\sigma  = -\delta$, which is the first step in counting the zeros of $\zeta$.

## 8.6 Singularities, residues and the argument principle

Where a function fails to be holomorphic at an isolated point, the integral around that point need not vanish. It equals $2\pi i$ times a single coefficient, the residue. Applied to the logarithmic derivative $f'/f$, residues count zeros. This section supplies the two tools on which the explicit formula (Chapter 19) and the counting of zeros (Chapter 21) are built.

### Laurent series and isolated singularities

If $f$ is holomorphic on a punctured disk $0 < |z - z_{0} | < R$, it has $a$ **Laurent expansion** there, a series in both positive and negative powers,

$$
f(z) = \sum_{n=-\infty}^{\infty} a_n (z - z_0)^n, \qquad a_n = \frac{1}{2\pi i}\oint_{|w - z_0| = r} \frac{f(w)}{(w - z_0)^{n+1}}\,dw,
$$

for any $0 < r <$ R. The proof applies Cauchy's formula on an annulus, expanding $1/(w - z)$ in two different geometric series on the outer and inner circles (Exercise 8.14). The point $z_{0}$ is an **isolated singularity**, of one of three kinds:

| Kind | Laurent series | Behavior near $z_{0}$ | Example at $z_{0}  = 0$ |
| --- | --- | --- | --- |
| Removable | no negative powers | bounded; $f$ extends holomorphically | $\sin  z / z$ |
| Pole of order $m$ | finitely many negative powers, lowest $(z - z_{0} )^{-m}$ |  | $f(z)$ |
| Essential | infinitely many negative powers | wild | $\exp (1/z)$ |

**Riemann's removable singularity theorem** says that if $f$ is bounded near $z_{0}$, the singularity is removable: the coefficients with negative index are bounded by $M r^{n}$ for every small $r$, so they vanish. Essential singularities, by contrast, are as wild as possible. Along the positive real axis $\exp (1/z)$ tends to infinity, along the negative real axis it tends to 0, and Picard's theorem (1879) says it takes every nonzero complex value infinitely often in every neighborhood of 0.

A function that is holomorphic except for poles is **meromorphic**. The function $\zeta$ will turn out to be meromorphic on all of $\mathbb{C}$ with a single pole, at $s = 1$ (Chapters 12 and 17).

### Residues

The coefficient $a_{-1}$ is the **residue** of $f$ at $z_{0}$, written $\operatorname{Res} (f, z_{0} )$. By the formula above with $n = -1$, it equals the integral of $f$ around a small circle divided by $2\pi i$: of all the terms of the Laurent series, only the $1/(z - z_{0} )$ term survives integration, by the fundamental example of §8.1. At a simple pole there are two useful formulas:

$$
\operatorname{Res}(f, z_0) = \lim_{z \to z_0}(z - z_0)\,f(z), \qquad \operatorname{Res}\!\left(\frac{g}{h}, z_0\right) = \frac{g(z_0)}{h'(z_0)} \ \text{ if } h(z_0) = 0 \ne h'(z_0).
$$

**Theorem 8.15 (Residue theorem).** Let $C$ be a circle or a rectangle, traversed counterclockwise, and let $f$ be meromorphic on an open set containing $C$ and its interior, with no poles on C. Then

$$
\oint_C f(z)\,dz = 2\pi i \sum_{z_k \text{ inside } C} \operatorname{Res}(f, z_k).
$$

*Proof.* Subtract from $f$ the negative-power parts of its Laurent series at each of the finitely many poles inside C. What remains has only removable singularities, so its integral is zero by Cauchy's theorem. Each subtracted part integrates to $2\pi i$ times its residue. $\blacksquare$

**Example 1: a real integral.** To evaluate the integral of $\cos  x/(1 + x^{2} )$ over the real line, integrate $f(z) = e^{iz} /(1 + z^{2} )$ around the boundary of the half-disk of radius $R$ in the upper half-plane. The only pole inside is $z = i$, with residue $e^{-1} /(2i)$. On the semicircle $|e^{iz} | \le  1$, so that part is at most $\pi R/(R^{2}  - 1) \to  0$. Taking real parts,

$$
\int_{-\infty}^{\infty} \frac{\cos x}{1 + x^2}\,dx = 2\pi i \cdot \frac{e^{-1}}{2i} = \frac{\pi}{e}.
$$

No real-variable method gives this so directly.

**Example 2: $\zeta (2)$ once more.** The function $\pi  \cot (\pi z)$ has simple poles at every integer $n$, each with residue 1, by the second formula above. So $g(z) = \pi  \cot (\pi z)/z^{2}$ has residue $1/n^{2}$ at each $n \ne  0$, and at $z = 0$, where it has a pole of order 3, its residue is $-\pi ^{2} /3$ (from the Laurent expansion $\pi  \cot (\pi z) = 1/z - \pi ^{2} z/3 - \cdots$). Integrating $g$ around the square with corners ($\pm (N +$ ½), $\pm (N +$ ½$)i$), on which $\cot (\pi z)$ is bounded independently of $N$, the integral tends to 0 as $N \to  \infty$. The residue theorem therefore gives

$$
2\sum_{n=1}^{\infty} \frac{1}{n^2} - \frac{\pi^2}{3} = 0, \qquad\text{so}\qquad \zeta(2) = \frac{\pi^2}{6}.
$$

This is the rigorous form of Euler's factorization argument of §5.1: the partial fraction expansion of $\cot$ is the logarithmic derivative of the product for $\sin$.

### The argument principle

If $f$ has a zero of order $m$ at $z_{0}$, then $f(z) = (z - z_{0} )^{m} g(z)$ with $g(z_{0} ) \ne  0$, and

$$
\frac{f'(z)}{f(z)} = \frac{m}{z - z_0} + \frac{g'(z)}{g(z)}.
$$

So the **logarithmic derivative** $f'/f$ has a simple pole at each zero of $f$, with residue equal to its multiplicity. At a pole of order $m$, the same computation gives residue $-m$.

**Theorem 8.16 (Argument principle).** Under the hypotheses of the residue theorem, if $f$ has no zeros or poles on $C$,

$$
\frac{1}{2\pi i}\oint_C \frac{f'(z)}{f(z)}\,dz = Z - P,
$$

where $Z$ and $P$ are the numbers of zeros and poles of $f$ inside $C$, each counted with multiplicity.

The left side has a geometric meaning: $f'/f$ is the derivative of $\log  f$, so the integral measures the total change in $\log  f$ around C. The real part $\log  |f|$ returns to its starting value, so only the imaginary part, the argument of $f$, contributes. Hence $Z - P$ is the number of times the curve $f(C)$ winds around 0. Counting zeros is reduced to watching an argument turn.

Chapter 21 applies this to $\zeta$, around a tall rectangle in the critical strip, to count the zeros up to height T. Chapter 19 applies the residue theorem to $-\zeta '(s)/\zeta (s)$, whose residues at the zeros of $\zeta$ are their multiplicities, to produce the explicit formula connecting the zeros of $\zeta$ to the primes. The logarithmic derivative of $\zeta$ is the hinge on which the whole theory turns.

## 8.7 Exercises

8.1 ◦ Compute the integral of $\bar{z}$ around the unit circle, and the integral of $z^{2}$ along the straight segment from 0 to $1 + i$ and along the path that goes from 0 to 1 and then to $1 + i$. Explain why the two integrals of $z^{2}$ agree.

8.2 ◦ Prove the ML-inequality (Lemma 8.1).

8.3 • Compute the integral of $1/z$ along the upper and lower halves of the unit circle from 1 to −1. Explain the difference in terms of the logarithm.

8.4 • Show that the conclusion of Theorem 8.3 still holds if $f$ is continuous on $U$ and holomorphic on $U$ minus a single point $p$. (Treat triangles with $p$ as a vertex by cutting off a small triangle at $p$, then triangles containing $p$ by subdividing.)

8.5 ◦ Use Cauchy's integral formula to evaluate the integral of $e^{z} /(z - 1)$ around the circle $|z| = 2$, and of $\sin  z/z^{3}$ around $|z| = 1$.

8.6 • Use Cauchy's estimates to show that an entire function with $|f(z)| \le  C(1 + |z|)^{k}$ for all $z$ is a polynomial of degree at most $k$.

8.7 • Show that if $f$ is entire and the real part of $f$ is bounded above, then $f$ is constant. (Apply Liouville to $\exp (f)$.)

8.8 • Prove that if $f_{n}$ are holomorphic and $\sum  f_{n}$ converges locally uniformly on $U$, then the sum is holomorphic and may be differentiated term by term. Deduce that every Dirichlet series is holomorphic on the open half-plane where it converges absolutely.

8.9 • Use Theorem 8.12 to show that $F(s)$, the integral of $e^{-t}  t^{s}$ over \[1, ∞), is an entire function of $s$.

8.10 ◦ Find the order of the zero at 0 of $\sin  z - z$, and of $1 - \cos  z$.

8.11 • Show that a holomorphic function with constant modulus on a disk is constant. (Use the Cauchy–Riemann equations on $|f|^{2}  = u^{2}  + v^{2}$.)

8.12 • Find the maximum of $|e^{z} |$ on the closed unit disk, and of $|z^{2}  - 1|$ on the closed unit disk. Where are the maxima attained?

8.13 • (Minimum modulus.) Show that a nonvanishing holomorphic function on a bounded region, continuous on its closure, attains its minimum modulus on the boundary. Give a counterexample when the function has a zero.

8.14 • Derive the Laurent expansion of §8.6 from Cauchy's integral formula on an annulus $r_{1}  < |z - z_{0} | < r_{2}$, expanding $1/(w - z)$ as a series in $(z - z_{0} )/(w - z_{0} )$ on the outer circle and in $(w - z_{0} )/(z - z_{0} )$ on the inner circle.

8.15 ◦ Classify the singularity at 0 of each of $1/(e^{z}  - 1)$, $z/\sin  z$, $z \sin (1/z)$ and $(\cos  z - 1)/z^{2}$. Find the residue in each case.

8.16 • Find the residues of $1/(z(z + 1)(z + 2))$ at its three poles, and use the residue theorem to integrate it around the circle $|z| = 3$. (This function reappears in Chapter 10 as $\Gamma (z)/\Gamma (z + 3)$.)

8.17 • Evaluate the integral of $1/(1 + x^{4} )$ over the real line by integrating around a half-disk. (The answer is $\pi /\sqrt{2}$.)

8.18 • By integrating $\pi  \cot (\pi z)/z^{4}$ around large squares, as in Example 2, show that $\zeta (4) = \pi ^{4} /90$.

8.19 • Use the argument principle to show that $z^{5}  + 3z + 1$ has exactly one zero in the unit disk. (Compare with $3z$ on the unit circle; this is a case of Rouché's theorem.)

8.20 \symstar{} Plot the image of the circle $|z| = 1.5$ under $f(z) = z^{3}  - z + 0.5$, and count how many times it winds around 0. Check your count against the zeros of $f$.

8.21 \symstar{} (History.) Cauchy's 1825 memoir on definite integrals taken between imaginary limits introduced the theorem of this chapter, but it was largely ignored for years. Read an account of its reception, and of how Cauchy's ideas reached Riemann and Weierstrass.

## 8.8 Notes and further reading

**Proofs of Cauchy's theorem.** Goursat's argument appeared in "Sur la définition générale des fonctions analytiques, d'après Cauchy," *Transactions of the American Mathematical Society* 1 (1900). The general homology form of Cauchy's theorem, valid for any cycle that does not wind around points outside the domain, is proved elegantly in J. D. Dixon, "A brief proof of Cauchy's integral theorem," *Proceedings of the American Mathematical Society* 29 (1971). Stein and Shakarchi's *Complex Analysis*, Chapters 2–3, follow essentially the route of this chapter.

**Residue calculus.** D. S. Mitrinović and J. D. Kečkić, *The Cauchy Method of Residues* (1984), is a large collection of worked applications, including many sums like Example 2. The cotangent method for $\zeta (2k)$ is due in essence to Cauchy; it gives all of Euler's formulas for even zeta values at once (Exercise 8.18 and Chapter 17).

**Value distribution.** Picard's theorem on essential singularities is the starting point of Nevanlinna theory, which measures how often a meromorphic function takes each value. W. K. Hayman, *Meromorphic Functions* (1964), is the classic account; the zeros of $\zeta$ can be viewed as one special case of that question.

**Looking ahead.** Chapter 9 uses the isolated zeros of §8.5 to prove the identity theorem, and from it the uniqueness of analytic continuation. This is the principle that allows $\zeta (s)$, defined by a series only for $\sigma  > 1$, to have a well-defined meaning everywhere else in the plane.

## Computational projects

**$P8.1$ Counting zeros by integration.** Implement numerical contour integration around a circle with the trapezoid rule, and use the argument principle to count zeros of $z^{5}  + 3z + 1$ inside $|z| = r$ for several $r$. How many sample points does the rule need for a reliable integer?

**$P8.2$ Residues numerically.** Check the residue computation of the integral of $\cos  x/(1 + x^{2} )$ by direct numerical integration, and check the computation of $\zeta (2)$ from $\pi  \cot (\pi z)/z^{2}$ by integrating around squares of growing size.


# Chapter 9. Analytic Continuation

The series $1 + 2^{-s}  + 3^{-s}  + \cdots$ converges only for $\sigma  > 1$. Yet the Riemann Hypothesis is a statement about $\zeta (s)$ at points with $0 < \sigma  < 1$, where the series diverges. What is $\zeta$ there?

The answer is analytic continuation. A holomorphic function cannot be modified on any small region without changing it everywhere, so if a holomorphic function on a larger region agrees with the series where the series converges, it is the only possible extension. This chapter proves that uniqueness (the identity theorem), shows several ways of constructing extensions, and describes the obstacles that can prevent them. It ends with a preview of the three routes by which this book continues $\zeta$, and a precise explanation of statements such as "$1 + 2 + 3 + \cdots  = -1/12$."

The chapter is short on new machinery and long on examples. Its single theorem is a consequence of the isolated zeros of §8.5; its importance lies in how it changes the meaning of every formula that follows.

## 9.1 The identity theorem

Two holomorphic functions on a connected region that agree on a tiny segment, or even on a convergent sequence of points, agree everywhere. Each hypothesis in this statement is necessary, as three counterexamples show.

**Theorem 9.1 (Identity theorem).** Let $U$ be a connected open set and $f$ holomorphic on U. If the zeros of $f$ have a limit point in $U$, then $f$ is identically zero on U. Consequently, if two holomorphic functions on $U$ agree on a set with a limit point in $U$, they agree on all of $U$.

*Proof.* Let A be the set of points $z \in  U$ at which $f$ and all its derivatives vanish. A is closed in $U$, since each condition $f^{(n)} (z) = 0$ is closed. A is open: if $z \in  A$, the Taylor series of $f$ at $z$ has every coefficient zero, so $f$ vanishes on a disk around $z$ (Theorem 8.5), and so do its derivatives. Now let $z_{0}  \in  U$ be a limit point of zeros of $f$. By continuity $f(z_{0} ) = 0$, and the zero is not isolated, so by Theorem $8.13 f$ vanishes identically near $z_{0}$; hence $z_{0}  \in$ A. A nonempty subset of a connected set that is both open and closed is the whole set. So $A =$ U. Apply this to the difference of two functions for the second statement. $\blacksquare$

### Each hypothesis is needed

- **Holomorphy, not smoothness.** Let $g(x) = \exp (-1/x^{2} )$ for $x > 0$ and $g(x) = 0$ for $x \le  0$. Then $g$ is infinitely differentiable on $\mathbb{R}$, agrees with the zero function on the whole half-line $x \le  0$, and differs from it everywhere else. Smooth real functions can be glued; holomorphic functions cannot.
- **Connectedness.** On the union of two disjoint disks, the function that is 0 on one disk and 1 on the other is holomorphic. It vanishes on an entire disk without vanishing identically.
- **The limit point must lie in $U$.** The function $\sin (1/z)$ is holomorphic on $\mathbb{C}  \setminus$ {0} and vanishes at $1/(k\pi )$ for every nonzero integer $k$. These zeros accumulate at 0, which is not in the domain. The function is not identically zero, and there is no contradiction.

### Permanence of identities

The identity theorem turns real identities into complex ones for free. For example, $\sin ^{2} z + \cos ^{2} z - 1$ is entire and vanishes on the real line, so it vanishes on $\mathbb{C}$. The identity $e^{z+w}  = e^{z} e^{w}$ needs only to be checked for real $z$ and $w$: fix real $w$, and the two sides are entire functions of $z$ that agree on $\mathbb{R}$; then fix complex $z$ and repeat in $w$. Mathematicians before Weierstrass used this **principle of permanence** freely and informally; the identity theorem is its justification.

For the zeta function, permanence works in the same way. Every identity proved for real $s > 1$, such as

$$
\zeta(s)^2 = \sum_{n=1}^{\infty}\frac{d(n)}{n^s} \qquad\text{or}\qquad \zeta(s)\sum_{n=1}^{\infty}\frac{\mu(n)}{n^s} = 1,
$$

holds automatically for complex $s$ with $\sigma  > 1$, since both sides are holomorphic there (Corollary 8.11) and agree on the real half-line. And once $\zeta$ is continued beyond $\sigma  > 1$, any identity between holomorphic functions that holds on $\sigma  > 1$ persists on the whole connected region where both sides are defined.

## 9.2 Analytic continuation

A function defined by a formula on a small region often has a natural extension to a much larger one, and when it does, the extension is unique. The values it takes where the original formula fails can look paradoxical. Understanding exactly what they mean, and what they do not, is the main point of this section.

**Definition 9.2.** Let $f$ be holomorphic on an open set $U$, and let $V$ be a connected open set containing U. A holomorphic function $F$ on $V$ with $F = f$ on $U$ is an **analytic continuation** of $f$ to $V$.

**Corollary 9.3 (Uniqueness).** If $U$ is nonempty, $f$ has at most one analytic continuation to $V$.

*Proof.* Two continuations agree on $U$, which contains a disk and hence limit points, so they agree on $V$ by the identity theorem. $\blacksquare$

The continuation is determined by $f$, not by the formula that defined it. Any method of producing it, by a different series, an integral, a functional equation or a numerical algorithm, must give the same answer.

### The geometric series

The series $\sum  z^{n}$ converges only for $|z| < 1$, where it equals $1/(1 - z)$. The function $1/(1 - z)$ is holomorphic on $\mathbb{C}  \setminus$ {1}, which is connected. So it is *the* analytic continuation of the series. At points outside the disk, the continuation takes perfectly definite values:

| $z$ | Series | Value of the continuation |
| --- | --- | --- |
| 1/2 | $1 + 1/2 + 1/4 + \cdots$ (converges) | 2 |
| −1 | $1 - 1 + 1 - 1 + \cdots$ (diverges) | 1/2 |
| 2 | $1 + 2 + 4 + 8 + \cdots$ (diverges) | −1 |
| 1 | $1 + 1 + 1 + \cdots$ (diverges) | pole: no value |

The second row is **Grandi's series**, which Guido Grandi discussed in 1703 and which Leibniz and Euler both assigned the value 1/2. The third row is the source of the folklore identity "$1 + 2 + 4 + 8 + \cdots  = -1$," which is used in computer arithmetic: in two's-complement notation, the integer with every binary digit 1 represents −1.

### What such statements mean

A divergent series has no sum in the sense of Chapter 4. A statement like "$1 + 2 + 4 + \cdots  = -1$" means: the terms 1, 2, 4, … are the values at $z = 2$ of a family of terms $z^{n}$ whose series converges for some $z$, and the analytic continuation of that series has the value −1 at $z = 2$.

The value depends on the family, not just on the numbers. Consider $1 + 2 + 3 + \cdots$.

- As the values at $s = -1$ of the terms $n^{-s}$, the series is $\zeta (-1)$. Chapter 12 shows that $\zeta$ continues to $s = -1$ with $\zeta (-1) = -1/12$.
- As the values at $z = 1$ of the terms $nz^{n}$, the series is the continuation of $z/(1 - z)^{2}$ to $z = 1$, which is a pole.
- Insert zeros: $0 + 1 + 0 + 2 + 0 + 3 + \cdots$, the values at $s = -1$ of the terms $n \cdot  (2n)^{-s}$ placed at positions $2n$. Their Dirichlet series is $2^{-s} \zeta (s - 1)$, whose value at $s = -1$ is $2 \cdot  (-1/12) = -1/6$.

So inserting zeros changes the "sum" from −1/12 to −1/6. For convergent series this could never happen. The moral: **"$1 + 2 + 3 + \cdots  = -1/12$" is a true statement about the function $\zeta$, not about the sequence 1, 2, 3, ….** It is meaningful and useful, and Ramanujan's letters to Hardy (§12.4) show how much can be done with it, but it is not a sum.

### Euler's divergent series

Euler computed with divergent series boldly and, remarkably, almost always correctly. In 1749 he argued that

$$
1 - 2 + 3 - 4 + \cdots = \frac14,
$$

by noting that the series of $(-1)^{n-1}  n x^{n-1}$ converges to $1/(1 + x)^{2}$ for $|x| < 1$, and setting $x = 1$. This method, later called **Abel summation**, assigns to a series the limit of its power series as $x \to  1^{-}$. In Chapter 12 we will see that the same value arises as $\eta (-1)$, the alternating zeta function at $s = -1$, and that $\eta (-1) = (1 - 2^{2} )\zeta (-1) = -3 \cdot  (-1/12) = 1/4$. Euler's answer agrees with analytic continuation. That agreement is not luck: when two reasonable methods both assign values, and both come from holomorphic functions related by a valid identity, permanence forces them to agree.

## 9.3 Continuation along chains of disks

When no closed formula is available, a function given by a power series can still be continued step by step: re-expand it around a new center inside its disk, and the new disk may poke outside the old one. Weierstrass built his whole theory of analytic functions on this procedure.

### $\operatorname{Re}$-expanding a power series

Let $f(z) = \sum  a_{n} (z - z_{0} )^{n}$ have radius of convergence $R$, and pick $z_{1}$ with $|z_{1}  - z_{0} | <$ R. By Theorem 8.5, $f$ equals its Taylor series at $z_{1}$ on the largest disk around $z_{1}$ inside the original disk, so the new series has radius at least $R - |z_{1}  - z_{0} |$. It may have a larger radius, and then it defines $f$ on a region beyond the original disk.

**Example.** For the geometric series $f(z) = \sum  z^{n}$, with $R = 1$, re-expand at $z_{1}  = -1/2$. The derivatives of $1/(1 - z)$ at −1/2 give

$$
f(z) = \sum_{n=0}^{\infty} \frac{(z + \tfrac12)^n}{(\tfrac32)^{n+1}}, \qquad \left|z + \tfrac12\right| < \tfrac32.
$$

The new disk, of radius 3/2 centered at −1/2, reaches out to −2, well beyond the unit disk. Its radius is the distance from −1/2 to the singular point 1. Repeating the process with centers moving away from 1, the chain of disks covers any point of $\mathbb{C}$ other than 1, and the values agree with $1/(1 - z)$.

![Schematic: centers at 0, −1/2 and on the circle of radius 3/2 about 1](fig9.pdf){width=95%}

### Continuation along a path

$A$ **function element** is a pair $(f, D)$ of a disk $D$ and a holomorphic function $f$ on D. Two elements $(f, D)$ and $(g, E)$ are **direct continuations** of each other if $D$ and $E$ overlap and $f = g$ on the overlap. Given a path $\gamma$, $a$ **continuation along $\gamma$** is a chain of elements $(f_{0} , D_{0} )$, $(f_{1} , D_{1} )$, …, $(f_{k} , D_{k} )$, each a direct continuation of the next, whose disks cover $\gamma$ in order.

By the identity theorem, continuation along a given path is unique if it exists: the element at the end of $\gamma$ depends only on the element at the start and on $\gamma$ itself, not on the choice of disks. What it can depend on is the path. Section 9.4 shows that two paths with the same endpoints can lead to different elements, and explains when they cannot.

Weierstrass defined an **analytic function** to be the collection of all function elements obtainable from one of them by continuation along all possible paths. For $1/(1 - z)$ this gives a single-valued function on $\mathbb{C}  \setminus$ {1}. For $\log  z$ it gives infinitely many values at each point, differing by multiples of $2\pi i$. Riemann's alternative was to build a surface on which such a function becomes single-valued, its **Riemann surface**, a construction that grew into much of modern geometry.

### A practical point

$\operatorname{Re}$-expansion is a valid method in principle, but a poor one numerically: each step loses accuracy, and the radii can shrink near singularities. For $\zeta$, the continuations of Chapters 12 and 17 use global formulas valid on large regions at once, and these are what make computations like those of Chapter 22 possible.

## 9.4 Obstructions

Continuation can fail in two ways. A function may have a whole curve of singularities, a natural boundary, beyond which no continuation exists. Or continuation may succeed along every path but return different values along different paths. The zeta function suffers from neither, but some of its close relatives do.

### Natural boundaries

**Theorem 9.4.** The function

$$
f(z) = \sum_{k=0}^{\infty} z^{2^k} = z + z^2 + z^4 + z^8 + \cdots
$$

is holomorphic on the unit disk and cannot be continued across any arc of the unit circle.

*Proof.* For real $r$ increasing to 1, $f(r)$ increases without bound, since every term is positive and any finite number of terms tends to their count. The series satisfies $f(z) = z + f(z^{2} )$, and iterating $K$ times,

$$
f(z) = \sum_{k=0}^{K-1} z^{2^k} + f\!\left(z^{2^K}\right).
$$

Now let $\omega$ be any root of unity with $\omega$ raised to the power $2^{K}$ equal to 1. Along the radius $z = r\omega$, the finite sum stays bounded, while the last term is $f(r$ raised to the power $2^{K}$), which tends to infinity as $r \to  1$. So $f$ is unbounded near $\omega$. Such roots of unity are dense on the circle, so every arc contains points near which $f$ is unbounded, and no holomorphic continuation across the arc can exist. $\blacksquare$

Hadamard proved in 1892 that any power series with sufficiently sparse nonzero terms, such as the sum of $z$ raised to the powers 1!, 2!, 3!, …, has its circle of convergence as a natural boundary. Natural boundaries are common, not exotic.

**$A$ relative of $\zeta$ with a natural boundary.** The **prime zeta function** $P(s)$, the sum of $p^{-s}$ over primes, converges for $\sigma  > 1$. Using Möbius inversion on $\log  \zeta (s)$ (Exercise 9.10), it can be written as

$$
P(s) = \sum_{k=1}^{\infty} \frac{\mu(k)}{k}\,\log\zeta(ks),
$$

which continues it to $\sigma  > 0$, apart from logarithmic singularities at $s = 1/k$ and at $\rho /k$ for every zero $\rho$ of $\zeta$. As $k$ grows these singularities crowd toward the line $\sigma  = 0$, and Landau and Walfisz proved in 1920 that $P(s)$ cannot be continued past it. Summing over the primes directly produces a function far less well-behaved than summing over all integers: the Euler product is what makes $\zeta$ extendable.

### Path dependence and the monodromy theorem

Continue the principal logarithm $\operatorname{Log}  z$ from the point 1 counterclockwise around the unit circle. Along the way, the continuation is always a logarithm of $z$, and by continuity it returns to 1 with value $2\pi i$, not 0. Going around twice gives $4\pi i$. The square root behaves similarly, returning with the opposite sign after one circuit. Path dependence always involves a hole in the region: here, the point 0, where no element of $\log  z$ or $\sqrt{z}$ is defined.

**Theorem 9.5 (Monodromy theorem).** Let $V$ be a simply connected open set and $(f, D)$ a function element with $D \subset$ V. If $(f, D)$ can be continued along every path in $V$, then there is a single holomorphic function on $V$ that agrees with every such continuation.

The proof shows that continuations along two paths with the same endpoints agree whenever one path can be deformed into the other within $V$, which is always possible when $V$ has no holes. We use the theorem in one specific form.

**The logarithm of $\zeta$.** In Chapter 21 we need $\log  \zeta (s)$ and $\arg  \zeta (s)$ at points in the critical strip. The function $\zeta$ is holomorphic and nonzero on $\sigma  > 1$, where $\log  \zeta (s)$ is defined by the series of §7.5. To define $\log  \zeta (s)$ at a point $s = \sigma  +$ iT with $\zeta (s) \ne  0$, we continue it along the horizontal segment from 2 + iT to $s$, together with the vertical segment from 2 to 2 + iT. If that path avoids the zeros of $\zeta$ and the pole at $s = 1$, the continuation exists and is unique. Different conventions about paths give values that differ by multiples of $2\pi i$, and the counting of zeros depends on fixing one convention carefully.

## 9.5 Continuation by integrals and functional equations

In practice, continuations are rarely built from chains of disks. Three global techniques do almost all the work in this book: rewriting an integral so that it converges on a larger region, subtracting off the part of an integrand that causes divergence, and using a functional equation to transport values from one region to another.

### Rewriting the integral

The integral of $e^{-st}$ over $t \in  [0, \infty )$ converges only for $\sigma  > 0$, where it equals $1/s$. The function $1/s$ is holomorphic on $\mathbb{C}  \setminus$ {0}, so it is the continuation. More often no closed form is available, and the trick is to rewrite the integral by integration by parts. If $\varphi$ is bounded and continuous on \[1, ∞), and $\Phi (x)$, the integral of $\varphi$ from 1 to $x$, is also bounded, then for $\sigma  > 0$,

$$
\int_1^{\infty} \varphi(x)\,x^{-s}\,dx = \Big[\Phi(x)\,x^{-s}\Big]_1^{\infty} + s\int_1^{\infty} \Phi(x)\,x^{-s-1}\,dx = s\int_1^{\infty} \Phi(x)\,x^{-s-1}\,dx.
$$

The left side needs $\sigma  > 1$ to converge absolutely if $\varphi$ merely bounded; the right side converges absolutely for $\sigma  > 0$, and by Theorem 8.12 it is holomorphic there. Chapter 12 applies exactly this idea to the fractional part {$x$}, whose integral over each unit interval is 1/2, to continue $\zeta (s)$ from $\sigma  > 1$ to $\sigma  > 0$.

### Subtracting the singular part

Consider, for $\sigma  > 0$,

$$
F(s) = \int_0^1 t^{s-1} e^{-t}\,dt.
$$

The divergence for $\sigma  \le  0$ comes from the behavior of the integrand near $t = 0$, where $e^{-t}  \approx  1 - t + t^{2} /2 - \cdots$. Expand $e^{-t}$ in its power series and integrate term by term, which is legitimate for $\sigma  > 0$ by uniform convergence:

$$
F(s) = \sum_{k=0}^{\infty} \frac{(-1)^k}{k!}\int_0^1 t^{s+k-1}\,dt = \sum_{k=0}^{\infty} \frac{(-1)^k}{k!\,(s + k)}.
$$

The series on the right converges locally uniformly on $\mathbb{C}$ away from the points 0, −1, −2, …, because of the $k!$ in the denominator. So it defines the continuation of $F$ to a meromorphic function on $\mathbb{C}$, with a simple pole at each non-positive integer $-k$, of residue $(-1)^{k} /k!$. Chapter 10 uses this to continue the Gamma function, whose integral is $F(s)$ plus an integral over \[1, ∞) that is already entire.

### Functional equations

Suppose $F$ is holomorphic on $\sigma  > 0$ and satisfies $F(s + 1) =$ sF$(s)$ there. For $\sigma  > -1$, the right side of

$$
F(s) = \frac{F(s+1)}{s}
$$

makes sense except at $s = 0$, so it defines a continuation of $F$ to $\sigma  > -1$, minus the point 0. Repeating $n$ times extends $F$ to $\sigma  > -n$, minus the points 0, −1, …, $-(n - 1)$. By uniqueness, these continuations agree on their overlaps, so together they define $F$ as a meromorphic function on all of $\mathbb{C}$. This is the second method of continuing $\Gamma$ in Chapter 10, and it agrees with the first because both are continuations of the same function.

The most important functional equation in this book is Riemann's. Chapter 17 proves that $\zeta (s)$ and $\zeta (1 - s)$ are related by an explicit factor built from $\Gamma$ and powers of $\pi$. Since $1 - s$ has real part greater than 1 when $s$ has real part less than 0, the equation transports the convergent series on the right half-plane to the left half-plane. Combined with the continuation to $\sigma  > 0$ of Chapter 12, it defines $\zeta$ on the whole plane.

## 9.6 A preview: three ways to continue $\zeta$

This book continues $\zeta$ beyond $\sigma  > 1$ in three different ways, in Chapters 12 and 17. They look unrelated: an alternating series, an integral involving fractional parts, and a functional equation derived from Jacobi's theta function. The identity theorem guarantees that they produce the same function, and each makes visible a different feature of it.

| Method | Formula, in outline | Region reached | Where |
| --- | --- | --- | --- |
| Alternating series | $\zeta (s) = \eta (s)/(1 - 2^{1-s} )$, with $\eta (s) = 1 - 2^{-s}  + 3^{-s}  - \cdots$ | $\sigma  > 0$, except possibly where $2^{1-s}  = 1$ | Chapter 12 |
| Fractional parts | $\zeta (s) = s/(s - 1) - s \times$ (integral of {$x$} $x^{-s-1}$ over \[1, ∞)) | $\sigma  > 0$, except $s = 1$ | Chapter 12 |
| Functional equation | $\zeta (s)$ expressed through $\zeta (1 - s)$, $\Gamma$ and powers of $\pi$ | all of $\mathbb{C}$ except $s = 1$ | Chapter 17 |

The first method is the simplest, since $\eta$ converges (conditionally) for $\sigma  > 0$, and it is how the Riemann Hypothesis can be stated with the least machinery. But taken alone it leaves a question open: the denominator $1 - 2^{1-s}$ vanishes not only at $s = 1$ but also at the points

$$
s = 1 + \frac{2\pi i k}{\log 2}, \qquad k = \pm 1, \pm 2, \ldots,
$$

which lie on the line $\sigma  = 1$. Does $\zeta$ have poles there? The second method answers: its formula is holomorphic on $\sigma  > 0$ except at $s = 1$, so by uniqueness $\zeta$ has no other poles there, and $\eta$ must vanish at each of these points to cancel the zero of the denominator. Neither formula alone shows both facts; together, through the identity theorem, they do.

The third method is the deepest. It reveals that $\zeta$, once completed by a factor involving the Gamma function, is symmetric under $s \mapsto  1 - s$, which places all the interesting zeros in the strip $0 < \sigma  < 1$ and makes the line $\sigma  = 1/2$ special. It also yields exact values at negative integers:

$$
\zeta(0) = -\tfrac12, \qquad \zeta(-1) = -\tfrac{1}{12}, \qquad \zeta(-2) = 0, \qquad \zeta(-3) = \tfrac{1}{120}, \qquad \zeta(-4) = 0.
$$

Euler found these numbers in 1749 by manipulating divergent series, a century before anyone could say what $\zeta (-1)$ meant. That his answers agree with the continuation is the identity theorem's final vindication of his methods. We now have the language to state precisely what he computed, and Chapters 10 to 12 build the tools to prove it.

## 9.7 Exercises

9.1 ◦ Use the identity theorem to prove $\cos (z + w) = \cos  z \cos  w - \sin  z \sin  w$ for all complex $z$, $w$, from the real case.

9.2 ◦ Is there a holomorphic function $f$ on the unit disk with $f(1/n) = 1/n^{2}$ for $n \ge  2$? With $f(1/n) = (-1)^{n} /n$? Justify both answers.

9.3 • Let $f$ be entire with $f(1/n) = 0$ for all $n \ge  1$. Show $f \equiv  0$. Give an example of a non-zero function holomorphic on $\mathbb{C}  \setminus$ {0} with the same zeros.

9.4 • Show that if $f$ is holomorphic on a connected open set and $f^{(n)} (z_{0} ) = 0$ for all $n$ at some point $z_{0}$, then $f$ is constant. Contrast with $\exp (-1/x^{2} )$.

9.5 ◦ Compute the values assigned to $1 - 1 + 1 - \cdots$ by the continuation of $\sum  z^{n}$, and to $1 - 2 + 4 - 8 + \cdots$. Then compute the Abel sum of $1 - 1 + 1 - \cdots$ directly.

9.6 • Show that $\sum  z^{n} /n$ continues to $-\operatorname{Log} (1 - z)$ on $\mathbb{C}$ minus the half-line \[1, ∞). What value does the continuation assign at $z = -1$, and is the series convergent there?

9.7 • Verify the claim of §9.2 that the series with terms $n$ at positions $2n$ and 0 elsewhere has Dirichlet series $2^{-s} \zeta (s - 1)$. Assuming $\zeta (-1) = -1/12$, compute the "sum" it assigns, and also the "sum" assigned to $1 + 2 + 3 + \cdots$ written with a zero after every term.

9.8 • $\operatorname{Re}$-expand $\sum  z^{n}$ around $z_{1}  = i/2$ and find the radius of the new disk. Which points outside the unit disk does it reach?

9.9 • Continue $\sqrt{z}$ from 1 around the unit circle once, counterclockwise, using a chain of disks, and show that it returns with value −1.

9.10 • Show that $\log  \zeta (s)$ is the sum of $P(ks)/k$ over $k \ge  1$ for $\sigma  > 1$, where $P$ is the prime zeta function. Use Möbius inversion (in the form of Exercise 2.5, adapted to this sum over $k$) to prove the formula for $P(s)$ in §9.4.

9.11 • Show that the function $f$ of Theorem 9.4 tends to infinity along every radius ending at a $2^{K}$-th root of unity, and prove that these roots of unity are dense on the unit circle.

9.12 • Show that the Dirichlet series $\sum  (-1)^{n-1} n^{-s}$ for $\eta (s)$ converges for $\sigma  > 0$ (pair consecutive terms), and that for $\sigma  > 1$ it equals $(1 - 2^{1-s} )\zeta (s)$.

9.13 ◦ Verify that the series in §9.5 for the integral of $t^{s-1} e^{-t}$ over \[0, 1\] has residue $(-1)^{k} /k!$ at $s = -k$.

9.14 • Suppose $F$ is holomorphic on $\sigma  > 0$ with $F(s + 1) =$ sF$(s)$, and $F(1) = 1$. Use the functional-equation continuation of §9.5 to find the residue of the continued $F$ at $s = -n$ for each $n \ge  0$.

9.15 • Using $\eta (1) = \log  2$ and the formula $\zeta (s) = \eta (s)/(1 - 2^{1-s} )$, show that $\zeta$ has a simple pole at $s = 1$ with residue 1.

9.16 \symstar{} Compute partial sums of $\eta (s)$ at $s = 1 + 2\pi i/\log  2$, using the averaging trick of Euler (average consecutive partial sums, repeatedly). Confirm numerically that $\eta$ vanishes there, as §9.6 predicts.

9.17 \symstar{} Take Euler's argument for $1 - 2 + 3 - 4 + \cdots  = 1/4$ and adapt it to compute the Abel sum of $1 - 4 + 9 - 16 + \cdots$. Compare with $\eta (-2) = (1 - 2^{3} )\zeta (-2)$.

9.18 \symstar{} (History.) Read G. H. Hardy, *Divergent Series* (1949), Chapter $I$, on Euler's attitude to divergent series and the controversies it caused. Summarize the principles Hardy proposes for a "reasonable" summation method.

## 9.8 Notes and further reading

**Divergent series.** G. H. Hardy, *Divergent Series* (1949), is the classic account, both historical and mathematical, of how values can be assigned to divergent series consistently; its first chapter on Euler is a delight. For a modern and physics-oriented discussion of "$1 + 2 + 3 + \cdots  = -1/12$" and zeta regularization, see T. Tao's blog post "The Euler–Maclaurin formula, Bernoulli numbers, the zeta function, and real-variable analytic continuation" (2010), which shows how the value −1/12 emerges from smoothed sums without complex analysis.

**Weierstrass and Riemann.** The contrast between Weierstrass's function elements and Riemann's surfaces is discussed in Bottazzini and Gray's *Hidden Harmony* (cited in §7.8). H. Weyl, *The Concept of a Riemann Surface* (1913; English translation 1955), was the first rigorous account of Riemann's idea and remains readable.

**Natural boundaries.** The prime zeta function's natural boundary is due to E. Landau and A. Walfisz, "Über die Nichtfortsetzbarkeit einiger durch Dirichletsche Reihen definierter Funktionen," *Rendiconti del Circolo Matematico di Palermo* 44 (1920). The theorem of Hadamard on gap series and its many refinements are surveyed in $J$.-P. Kahane, "Lacunary Taylor and Fourier series," *Bulletin of the American Mathematical Society* 70 (1964).

**Looking ahead.** Chapter 10 applies the methods of §9.5 to the Gamma function: Euler's integral, continued by subtracting singular parts and by its functional equation, with poles at the non-positive integers and no zeros. $\Gamma$ is the factor that turns $\zeta$ into the symmetric function of Chapter 17.

## Computational projects

**$P9.1$ A chain of disks.** $\operatorname{Re}$-expand $\sum  z^{n}$ numerically (as a truncated power series) around the centers of the chart in §9.3, carrying 40 coefficients from disk to disk. How much accuracy is lost at each step?

**$P9.2$ A natural boundary.** Evaluate the partial sums of $\sum  z$ to the power $2^{k}$ at $z = r\cdot \exp (2\pi i j/2^{m} )$ for $r \to  1$, and watch them blow up at every root of unity of order a power of 2.


# Chapter 10. The Gamma Function

The Gamma function extends the factorial $n!$ from whole numbers to the complex plane. It is the second most important function in this book, and it enters for one reason: the zeta function becomes symmetric only after it is multiplied by a Gamma factor. Riemann's functional equation (Chapter 17) relates

$$
\pi^{-s/2}\,\Gamma\!\left(\tfrac{s}{2}\right)\zeta(s) \qquad\text{and}\qquad \pi^{-(1-s)/2}\,\Gamma\!\left(\tfrac{1-s}{2}\right)\zeta(1-s),
$$

and everything we know about $\zeta$ in the left half-plane is read off from the properties of $\Gamma$ proved in this chapter: where its poles are, that it has no zeros, and how fast it decays on vertical lines.

The chapter is also a showcase for Part III. $\Gamma$ is defined by an integral, continued by the two methods of §9.5, written as an infinite product with the help of Weierstrass's theorem, and estimated with a contour argument. Its history runs from a letter Euler wrote at the age of 22 to a 1922 theorem explaining why it is the right extension of $n!$, which is a sharper question than it looks.

## 10.1 Euler's interpolation problem

The factorials 1, 1, 2, 6, 24, 120, … are defined only at whole numbers. In 1729 Christian Goldbach and Daniel Bernoulli asked whether there is a natural smooth curve through them. Euler answered within months, first with an infinite product and then with an integral, and the integral is the definition used today.

### Euler's answer

In a letter to Goldbach of 13 October 1729, Euler proposed the infinite product that §10.4 derives as Gauss's limit formula. In a second letter, of 8 January 1730, he gave an integral: $n!$ equals the integral of $(-\log  x)^{n}$ over \[0, 1\], an expression that makes sense for any $n > -1$. Substituting $x = e^{-t}$ turns it into the form Legendre later standardized.

**Definition 10.1.** For $\sigma  > 0$, the **Gamma function** is

$$
\Gamma(s) = \int_0^{\infty} t^{s-1}\,e^{-t}\,dt.
$$

The name and the letter $\Gamma$ are Legendre's (1811). His choice of $t^{s-1}$, which makes $\Gamma (n) = (n - 1)!$ rather than $n!$, has inconvenienced students ever since. Gauss preferred the function $\Pi (s) = \Gamma (s + 1)$, with $\Pi (n) = n!$, but Legendre's notation prevailed.

**Theorem 10.2.** The integral converges absolutely for $\sigma  > 0$ and defines a holomorphic function there.

*Proof.* The modulus of $t^{s-1}$ is $t$ raised to the real power $\sigma  - 1$. Near $t = 0$ this is integrable on \[0, 1\] exactly when $\sigma  > 0$. On \[1, ∞) the factor $e^{-t}$ dominates any power of $t$. Both bounds are uniform for $\sigma$ in any interval $[a, b]$ with $0 < a < b$, so the integral converges uniformly on every closed disk in the half-plane $\sigma  > 0$, and Theorem 8.12 gives holomorphy. $\blacksquare$

### The functional equation

**Theorem 10.3.** For $\sigma  > 0$,

$$
\Gamma(s + 1) = s\,\Gamma(s), \qquad \Gamma(1) = 1, \qquad\text{hence}\qquad \Gamma(n + 1) = n! \ \text{ for } n = 0, 1, 2, \ldots
$$

*Proof.* Integrate by parts, differentiating $t^{s}$ and integrating $e^{-t}$:

$$
\Gamma(s + 1) = \int_0^{\infty} t^{s}e^{-t}\,dt = \Big[-t^{s}e^{-t}\Big]_0^{\infty} + s\int_0^{\infty} t^{s-1}e^{-t}\,dt = s\,\Gamma(s).
$$

The boundary term vanishes at both ends when $\sigma  > 0$. Directly, $\Gamma (1)$ is the integral of $e^{-t}$, which is 1. Induction gives the factorials. $\blacksquare$

So $\Gamma$ interpolates the factorials, shifted by one. It is far from the only function that does (§10.5), but it is the one that the rest of mathematics keeps encountering: in probability (the Gamma and chi-squared distributions), in geometry (volumes of balls, §10.3), in physics, and in the functional equation of $\zeta$.

## 10.2 Continuation to the whole plane

$\Gamma$ extends to a meromorphic function on $\mathbb{C}$ whose only singularities are simple poles at 0, −1, −2, …. Both methods of §9.5 prove this, and by uniqueness they give the same function.

**Theorem 10.4.** $\Gamma (s)$ continues to a meromorphic function on $\mathbb{C}$, holomorphic except for simple poles at $s = 0$, −1, −2, …, with

$$
\operatorname{Res}\big(\Gamma, -k\big) = \frac{(-1)^k}{k!}, \qquad k = 0, 1, 2, \ldots
$$

The functional equation $\Gamma (s + 1) = s\Gamma (s)$ holds for all $s$ other than the poles.

*First proof (functional equation).* For $\sigma  > -n$, define $\Gamma (s)$ as $\Gamma (s + n)$ divided by $s(s + 1)\cdots (s + n - 1)$. The numerator is already defined, since $s + n$ has positive real part. This is meromorphic on $\sigma  > -n$ with possible poles only at 0, −1, …, $-(n - 1)$, and it agrees with $\Gamma$ on $\sigma  > 0$ by the functional equation. Letting $n$ grow defines $\Gamma$ everywhere. Near $s = -k$, take $n = k + 1$:

$$
\Gamma(s) = \frac{\Gamma(s + k + 1)}{s(s+1)\cdots(s+k)}, \qquad (s + k)\,\Gamma(s) \to \frac{\Gamma(1)}{(-k)(-k+1)\cdots(-1)} = \frac{(-1)^k}{k!}.
$$

So each $-k$ is a simple pole with the stated residue. $\blacksquare$

*Second proof (subtracting the singular part).* Split the integral at $t = 1$. The part over \[1, ∞) converges for every $s$ and is entire. The part over \[0, 1\] was computed in §9.5:

$$
\Gamma(s) = \sum_{k=0}^{\infty} \frac{(-1)^k}{k!\,(s + k)} + \int_1^{\infty} t^{s-1}e^{-t}\,dt.
$$

The series converges locally uniformly away from the non-positive integers and exhibits each pole and residue explicitly. $\blacksquare$

The second formula is an example of $a$ **partial fraction expansion**: a meromorphic function written as a sum of its singular parts plus an entire function. Mittag-Leffler proved in 1884 that every meromorphic function on $\mathbb{C}$ has one.

### The real graph

On the positive real axis $\Gamma$ is positive, with $\Gamma (1) = \Gamma (2) = 1$, and it has a single minimum between them:

$$
\Gamma(x_0) = 0.88560\ldots \qquad\text{at}\qquad x_0 = 1.46163\ldots
$$

It tends to +∞ as $x \to  0^{+}$, like $1/x$, and grows faster than any exponential as $x \to  \infty$. On each interval $(-k - 1, -k)$ between consecutive poles, $\Gamma$ has constant sign, alternating from one interval to the next: negative on (−1, 0), positive on (−2, −1), and so on. Since the residues $(-1)^{k} /k!$ shrink rapidly, the branches between poles hug the axis more and more closely as $x$ becomes more negative. The chart shows the graph from −4 to 5.

![Computed with mpmath 1.3, sampled every 0.02 and clipped to $|\Gamma (x)| \le  6$; dashed lines mark the poles](fig10.pdf){width=95%}

## $10.3 \Gamma (1/2) = \sqrt{\pi }$

The value of $\Gamma$ halfway between 0! and 1! involves $\pi$. Euler found this in his first letter of 1729, and it was the first sign that his interpolation was more than a curiosity.

**Theorem 10.5.** $\Gamma (1/2) = \sqrt{\pi }$.

*Proof.* Substituting $t = u^{2}$ in the integral for $\Gamma (1/2)$,

$$
\Gamma\!\left(\tfrac12\right) = \int_0^{\infty} t^{-1/2}e^{-t}\,dt = 2\int_0^{\infty} e^{-u^2}\,du = \int_{-\infty}^{\infty} e^{-u^2}\,du.
$$

Call the last integral I. Then $I^{2}$ is the integral of $\exp (-x^{2}  - y^{2} )$ over the plane, which in polar coordinates is

$$
I^2 = \int_0^{2\pi}\int_0^{\infty} e^{-r^2}\,r\,dr\,d\theta = 2\pi \cdot \frac12 = \pi.
$$

So $I = \sqrt{\pi }$. $\blacksquare$

The Gaussian integral is the reason the normal distribution of probability theory has the factor $1/\sqrt{2\pi }$, and the proof by squaring is due to Poisson. Combined with the functional equation, Theorem 10.5 gives every half-integer value:

$$
\Gamma\!\left(n + \tfrac12\right) = \frac{(2n)!}{4^n\,n!}\sqrt{\pi}, \qquad \Gamma\!\left(\tfrac32\right) = \frac{\sqrt\pi}{2}, \qquad \Gamma\!\left(-\tfrac12\right) = -2\sqrt{\pi}.
$$

In Gauss's notation, "one-half factorial" is $\Pi (1/2) = \sqrt{\pi }/2 \approx  0.886$.

### Volumes of balls: a counterintuitive application

The volume of the unit ball in $n$-dimensional space is

$$
V_n = \frac{\pi^{n/2}}{\Gamma\!\left(\tfrac{n}{2} + 1\right)}.
$$

This gives $V_{1}  = 2$ (an interval), $V_{2}  = \pi$, $V_{3}  = 4\pi /3$, as expected, and it can be proved by computing the $n$-dimensional Gaussian integral in two ways (Exercise 10.8). The surprise is what happens as $n$ grows:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 10 | 20 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $V_{n}$ | 2 | 3.142 | 4.189 | 4.935 | 5.264 | 5.168 | 2.550 | 0.0258 |

The volume of the unit ball increases up to dimension 5 and then decreases to zero, because $\Gamma (n/2 + 1)$ eventually grows much faster than $\pi$ raised to the power $n/2$. In high dimensions, almost all of the volume of a cube lies outside its inscribed ball, a fact that matters in statistics and data science (the "curse of dimensionality"). Our intuition, trained in three dimensions, is a poor guide; the Gamma function is a reliable one.

## 10.4 Products, reflection and duplication

Euler's first description of $\Gamma$ was an infinite product, and products reveal what integrals hide. From the product we learn that $1/\Gamma$ is an entire function whose zeros are exactly the non-positive integers, so $\Gamma$ itself is never zero, and that $\Gamma (s)$ and $\Gamma (1 - s)$ combine into an elementary function. These are the facts Chapter 17 needs.

### Gauss's limit formula

**Theorem 10.6 (Euler, Gauss).** For every complex $s$ other than 0, −1, −2, …,

$$
\Gamma(s) = \lim_{n \to \infty} \frac{n!\; n^{s}}{s(s+1)(s+2)\cdots(s+n)}.
$$

*Proof for $\sigma  > 0$.* Since $(1 - t/n)^{n}$ increases to $e^{-t}$ for $0 \le  t \le  n$, the integrals

$$
\Gamma_n(s) = \int_0^n t^{s-1}\left(1 - \frac{t}{n}\right)^n dt
$$

converge to $\Gamma (s)$ (dominated by the integrand of $\Gamma (\sigma )$). Substituting $t = nu$ and integrating by parts $n$ times, each time differentiating the power of $1 - u$ and integrating the power of $u$, gives $\Gamma _{n} (s) = n! n^{s} /(s(s + 1)\cdots (s + n))$ (Exercise 10.10). For other $s$, both sides satisfy the same functional equation, so the formula extends to the whole plane minus the poles (Exercise 10.11). $\blacksquare$

For $s = 1/2$ the formula gives Wallis's product for $\pi /2$ (Exercise 5.3), which is how Euler first saw $\pi$ appear.

### Weierstrass's product

Take the reciprocal of Gauss's formula and write $n^{s}  = \exp (s \log  n)$. Multiplying and dividing by $\exp (s(1 + 1/2 + \cdots  + 1/n))$,

$$
\frac{s(s+1)\cdots(s+n)}{n!\, n^{s}} = s\, e^{\,s\,(H_n - \log n)} \prod_{k=1}^{n}\left(1 + \frac{s}{k}\right)e^{-s/k}.
$$

As $n \to  \infty$, $H_{n}  - \log  n$ tends to Euler's constant $\gamma$ (Theorem 4.12). This proves:

**Theorem 10.7 (Weierstrass, 1856).** For all complex $s$,

$$
\frac{1}{\Gamma(s)} = s\,e^{\gamma s}\prod_{n=1}^{\infty}\left(1 + \frac{s}{n}\right)e^{-s/n}.
$$

The product converges locally uniformly on $\mathbb{C}$, so $1/\Gamma$ is an **entire** function, by Weierstrass's theorem (Theorem 8.10). Its zeros are exactly $s = 0$, −1, −2, …, all simple.

**The convergence factors are needed.** Without the factors $\exp (-s/n)$, the product of $(1 + s/n)$ would diverge for every $s \ne  0$, because the sum of $s/n$ diverges (Exercise 5.5). Each factor $\exp (-s/n)$ cancels the first-order term of the corresponding $(1 + s/n)$, leaving terms of size about $s^{2} /n^{2}$, whose sum converges. Weierstrass's general theory of such products, invented for this purpose, is what finally justified Euler's product for $\sin  x$ of §5.1.

**Corollary 10.8.** $\Gamma (s)$ is never zero.

This matters enormously. In Chapter 17, $\zeta (s)$ is recovered from the completed function by dividing by $\Gamma (s/2)$. Because $\Gamma$ has no zeros, the division introduces no poles, and the only new zeros of $\zeta$ come from the poles of $\Gamma (s/2)$: these are the **trivial zeros** of $\zeta$ at −2, −4, −6, ….

### The reflection formula

**Theorem 10.9 (Euler's reflection formula).** For $s$ not an integer,

$$
\Gamma(s)\,\Gamma(1 - s) = \frac{\pi}{\sin \pi s}.
$$

*Proof.* Multiply the products of Theorem 10.7 for $s$ and $-s$. The exponential factors cancel in pairs, leaving

$$
\frac{1}{\Gamma(s)\,\Gamma(-s)} = -s^2\prod_{n=1}^{\infty}\left(1 - \frac{s^2}{n^2}\right) = -\frac{s \sin \pi s}{\pi},
$$

using Euler's product $\sin  \pi s = \pi s \prod (1 - s^{2} /n^{2} )$, now justified by Weierstrass's theory (or by integrating the cotangent expansion of §8.6, Exercise 10.13). Finally $\Gamma (1 - s) = -s\Gamma (-s)$. $\blacksquare$

At $s = 1/2$ the formula gives $\Gamma (1/2)^{2}  = \pi$, a second proof of Theorem 10.5. On the line $\sigma  = 1/2$, since $\Gamma (\bar{s} )$ is the conjugate of $\Gamma (s)$, it gives an exact formula for the size of $\Gamma$:

$$
\left|\Gamma\!\left(\tfrac12 + it\right)\right|^2 = \Gamma\!\left(\tfrac12 + it\right)\Gamma\!\left(\tfrac12 - it\right) = \frac{\pi}{\sin\pi\left(\tfrac12 + it\right)} = \frac{\pi}{\cosh \pi t}.
$$

So $|\Gamma (1/2 +$ it)| decays like $\sqrt{2\pi } \exp (-\pi |t|/2)$: exponentially fast up the critical line. At $t = 10$ it is about $3.8 \times  10^{-7}$.

### The duplication formula

**Theorem 10.10 (Legendre, 1809).** For all $s$ other than the poles,

$$
\Gamma(s)\,\Gamma\!\left(s + \tfrac12\right) = 2^{1 - 2s}\sqrt{\pi}\;\Gamma(2s).
$$

The proof applies Gauss's limit formula to both sides (Exercise 10.14). In Chapter 17, the reflection and duplication formulas together convert Riemann's symmetric form of the functional equation into the asymmetric form used for computing $\zeta$ at negative integers.

## 10.5 Which interpolation?

Infinitely many smooth functions pass through the factorials, and infinitely many even satisfy the functional equation $f(x + 1) = xf(x)$. What singles out $\Gamma$ is a structural condition: convexity of its logarithm on the real line, or boundedness in a vertical strip in the complex plane. This is the first instance of a pattern that returns with $\zeta$: a functional equation alone does not determine a function, but a functional equation plus a growth condition does.

### Counterexamples

- **Periodic factors.** For any real a with $|a| < 1$, the function $F(x) = \Gamma (x)(1 + a \sin  2\pi x)$ satisfies $F(x + 1) =$ xF$(x)$ and $F(1) = 1$, so $F(n) = (n - 1)!$ for every positive integer $n$. It is smooth and positive on (0, ∞), and it is not $\Gamma$.
- **An entire interpolation.** Hadamard found in 1894 a function $H(x)$ that is entire, with no poles at all, and satisfies $H(n) = (n - 1)!$ for every positive integer $n$. It does not satisfy the functional equation.

So neither "interpolates the factorials" nor "satisfies the functional equation" is enough to characterize $\Gamma$.

### The Bohr–Mollerup theorem

A positive function $f$ is **logarithmically convex** if $\log  f$ is convex. Hölder's inequality applied to Euler's integral shows that $\Gamma$ is logarithmically convex on (0, ∞) (Exercise 10.16).

**Theorem 10.11 (Bohr and Mollerup, 1922).** $\Gamma$ is the only function $f$ : $(0, \infty ) \to  (0, \infty )$ such that

1. $f(x + 1) = xf(x)$ for all $x > 0$,
2. $f(1) = 1$, and
3. $\log  f$ is convex.

*Sketch of proof.* Conditions 1 and 2 fix $f$ at the integers. For $0 < x < 1$ and an integer $n \ge  2$, convexity of $\log  f$ says that the slope of $\log  f$ over $[n, n + x]$ lies between its slopes over $[n - 1, n]$ and $[n, n + 1]$, which are $\log (n - 1)$ and $\log  n$. Exponentiating and using condition 1 to move from $n + x$ back to $x$ gives

$$
\frac{(n-1)!\,(n-1)^{x}}{x(x+1)\cdots(x+n-1)} \;\le\; f(x) \;\le\; \frac{(n-1)!\,n^{x}}{x(x+1)\cdots(x+n-1)}.
$$

As $n \to  \infty$ both bounds tend to the same limit, Gauss's formula for $\Gamma (x)$. So $f(x) = \Gamma (x)$ on (0, 1), and condition 1 extends this to all $x > 0$. $\blacksquare$

Emil Artin made this theorem the foundation of his short book *Die Gammafunktion* (1931), deriving every property of $\Gamma$ from the three conditions. The counterexample $F$ above fails condition 3: the factor $1 + a \sin  2\pi x$ destroys convexity of the logarithm.

### Wielandt's theorem

In the complex plane, a growth condition replaces convexity.

**Theorem 10.12 (Wielandt, 1939).** Let $F$ be holomorphic on $\sigma  > 0$, with $F(s + 1) =$ sF$(s)$, $F(1) = 1$, and $F$ bounded on the strip $1 \le  \sigma  \le  2$. Then $F = \Gamma$.

*Sketch of proof.* The difference $h = F - \Gamma$ satisfies the same functional equation, vanishes at $s = 1$, and is bounded on the strip ($\Gamma$ is bounded there by $\Gamma (\sigma )$). The functional equation continues $h$ to an entire function, the would-be poles being removable because $h(1) = 0$. The function $h(s)h(1 - s)$ is then entire, periodic with period 1 up to sign, and bounded on a vertical strip of width 1, hence bounded everywhere and constant by Liouville. Evaluating at $s = 1$ shows the constant is 0, so $h \equiv  0$. $\blacksquare$

The counterexample fails here too: on a vertical line, $\sin (2\pi (\sigma  +$ it)) grows like $\exp (2\pi |t|)$, much faster than $\Gamma$ decays (§10.6), so $\Gamma (s)(1 + a \sin  2\pi s)$ is unbounded on the strip.

**The analogy with $\zeta$.** Hans Hamburger proved in 1921 that $\zeta$ is essentially determined by its functional equation (Chapter 17) together with its Dirichlet series and a mild growth condition. Without such conditions, one can multiply by periodic factors, as here, and destroy the arithmetic meaning. Growth conditions are the hidden hypotheses that make functional equations powerful.

## 10.6 Stirling's formula

For large arguments, $\Gamma$ is approximated with astonishing accuracy by elementary functions. On the real axis this is Stirling's formula for $n!$; on vertical lines it says that $\Gamma$ decays exponentially, at a rate this book uses repeatedly to convert information about $\zeta$ on one side of the critical strip into information on the other.

### On the real axis

**Theorem 10.13 (Stirling's formula; de Moivre and Stirling, 1730).** As $x \to  \infty$,

$$
\Gamma(x + 1) \sim \sqrt{2\pi x}\left(\frac{x}{e}\right)^{x}.
$$

*Sketch of proof (Laplace's method).* Write $\Gamma (x + 1)$ as the integral of $\exp (x \log  t - t)$ over $t > 0$. The exponent is largest at $t = x$, where it equals $x \log  x - x$. Substituting $t = x + u\sqrt{x}$ and expanding the exponent to second order in $u$ gives $x \log  x - x - u^{2} /2 +$ (smaller terms). So the integral is approximately $x^{x} e^{-x} \sqrt{x}$ times the integral of $\exp (-u^{2} /2)$ over the real line, which is $\sqrt{2\pi }$ by §10.3. Making the error terms precise is routine (Exercise 10.18). $\blacksquare$

De Moivre found the shape $n^{n+1/2}  e^{-n}$ times a constant; Stirling identified the constant as $\sqrt{2\pi }$, using Wallis's product. The approximation is excellent even for small $n$:

| $n$ | $n!$ | Stirling's approximation | ratio |
| --- | --- | --- | --- |
| 1 | 1 | 0.9221 | 1.0844 |
| 5 | 120 | 118.019 | 1.0168 |
| 10 | 3,628,800 | 3,598,695.6 | 1.0084 |
| 20 | $2.4329 \times  10^{18}$ | $2.4228 \times  10^{18}$ | 1.0042 |

The ratio is very close to $1 + 1/(12n)$, the first term of an asymptotic series of the same divergent but useful kind as in §3.3.

### In the complex plane

The complex version is stated for $\log  \Gamma (s)$, defined as the branch that is real on the positive real axis and continued to the plane cut along the negative real axis.

**Theorem 10.14 (Complex Stirling formula).** For every $\delta  > 0$, as $|s| \to  \infty$ with $|\arg  s| \le  \pi  - \delta$,

$$
\log\Gamma(s) = \left(s - \tfrac12\right)\log s - s + \tfrac12\log 2\pi + O\!\left(\frac{1}{|s|}\right),
$$

with the implied constant depending only on $\delta$.

The proof uses the Euler–Maclaurin summation formula of Chapter 12 applied to the logarithm of Gauss's product; we give it there. The condition on $\arg  s$ keeps $s$ away from the poles on the negative axis.

### Decay on vertical lines

Taking real parts in Theorem 10.14 with $s = \sigma  +$ it, fixed $\sigma$ and $|t| \to  \infty$, gives the form most used in this book:

$$
\left|\Gamma(\sigma + it)\right| = \sqrt{2\pi}\;|t|^{\sigma - 1/2}\,e^{-\pi|t|/2}\left(1 + O\!\left(\frac{1}{|t|}\right)\right).
$$

The main factor is the exponential: $\Gamma$ decays like $\exp (-\pi |t|/2)$ up any vertical line, whatever $\sigma$ is. For $\sigma  = 1/2$ this matches the exact formula $\pi /\cosh  \pi t$ of §10.4. The power of $|t|$ depends on $\sigma$, and that dependence is what matters for $\zeta$.

In the functional equation of Chapter 17, the ratio of $\Gamma ((1 - s)/2)$ to $\Gamma (s/2)$ appears. By the formula above, the exponential factors cancel, and the ratio has modulus about $|t|/2$ raised to the power $1/2 - \sigma$. Consequently

$$
|\zeta(1 - \sigma - it)| \approx \left(\frac{|t|}{2\pi}\right)^{\sigma - 1/2} |\zeta(\sigma + it)|.
$$

On the line $\sigma  = 1/2$ the two sides have the same size, which is one way to see why that line is special. To the left of the critical strip, $\zeta$ grows like a power of $|t|$. Chapter 21 combines this with Phragmén–Lindelöf (§8.5) to bound $\zeta$ inside the strip. And the phase of $\Gamma (1/4 +$ it/2), computed from Theorem 10.14, is the Riemann–Siegel theta function that turns $\zeta$ on the critical line into a real function in Chapter 22.

## 10.7 Exercises

10.1 ◦ Show that $n!$ equals the integral of $(-\log  x)^{n}$ over \[0, 1\], as Euler wrote in 1730, by substituting $x = e^{-t}$.

10.2 ◦ Compute $\Gamma (5/2)$, $\Gamma (-3/2)$ and $\Gamma (-5/2)$ exactly.

10.3 ◦ Show that $\Gamma (\bar{s} )$ is the complex conjugate of $\Gamma (s)$.

10.4 • Show that the residue of $\Gamma (s/2)$ at $s = -2k$ is $2(-1)^{k} /k!$. (This is the residue that produces the trivial zero of $\zeta$ at $-2k$ in Chapter 17.)

10.5 • Show that $\Gamma '(1) = -\gamma$, using the Weierstrass product. Deduce that the integral of $e^{-t}  \log  t$ over (0, ∞) equals $-\gamma$.

10.6 • The **digamma function** is $\psi (s) = \Gamma '(s)/\Gamma (s)$. Show that

$$
\psi(s) = -\gamma - \frac1s + \sum_{n=1}^{\infty}\left(\frac1n - \frac{1}{s+n}\right),
$$

and that $\psi (n + 1) = H_{n}  - \gamma$ for positive integers $n$.

10.7 • (The Beta function.) For $a$, $b > 0$ define

$$
B(a, b) = \int_0^1 t^{a-1}(1 - t)^{b-1}\,dt.
$$

Show that $B(a, b) = \Gamma (a)\Gamma (b)/\Gamma (a + b)$, by writing $\Gamma (a)\Gamma (b)$ as a double integral over the positive quadrant and changing variables to $u = x + y$, $t = x/(x + y)$.

10.8 • Prove the formula for $V_{n}$ in §10.3 by computing the integral of $\exp (-|x|^{2} )$ over $\mathbb{R} ^{n}$ in two ways: as the $n$-th power of $\sqrt{\pi }$, and in polar coordinates.

10.9 ◦ Find the dimension $n$ at which $V_{n}$ is largest, and the limit of $V_{n}$ as $n \to  \infty$.

10.10 • Prove the formula $\Gamma _{n} (s) = n! n^{s} /(s(s + 1)\cdots (s + n))$ used in Theorem 10.6.

10.11 • Show that both sides of Gauss's formula satisfy $f(s + 1) = sf(s)$, and use this to extend Theorem 10.6 from $\sigma  > 0$ to all $s$ other than the poles.

10.12 ◦ Use the reflection formula to compute $\Gamma (1/4)\Gamma (3/4)$.

10.13 • Integrate the partial fraction expansion of $\pi  \cot (\pi z)$, namely $1/z$ plus the sum of $2z/(z^{2}  - n^{2} )$ over $n \ge  1$, to derive Euler's product for $\sin (\pi z)$.

10.14 • Prove the duplication formula, Theorem 10.10, using Gauss's limit formula on both sides. Determine the constant $\sqrt{\pi }$ by setting $s = 1/2$.

10.15 • Show that $\Gamma (s) \ne  0$ directly from the reflection formula, without using the Weierstrass product.

10.16 • Use Hölder's inequality on Euler's integral to show that $\Gamma (ax + (1 - a)y) \le  \Gamma (x)^{a} \Gamma (y)^{1-a}$ for $x$, $y > 0$ and $0 < a < 1$, that is, that $\Gamma$ is logarithmically convex.

10.17 • Show that $F(x) = \Gamma (x)(1 + a \sin  2\pi x)$, with $0 < |a| < 1$, is not logarithmically convex on (0, ∞), and is unbounded on the strip $1 \le  \sigma  \le  2$ when extended to complex $x$.

10.18 • Make the sketch of Theorem 10.13 rigorous. Split the integral into $|t - x| \le  x^{2/3}$ and the rest, and bound each part.

10.19 ◦ Use Stirling's formula to estimate the number of decimal digits of 1000!, and compare with the exact value 2,568.

10.20 • Use Stirling's formula to show that the central binomial coefficient $C(2n, n)$ is asymptotic to $4^{n} /\sqrt{\pi n}$. Compare with the bounds used in Lemma 5.8 and Exercise 5.13.

10.21 \symstar{} Compute $|\Gamma (\sigma  +$ it)| for $\sigma  = 0.25$, 0.5, 0.75 and $t$ from 1 to 50, and compare with the asymptotic formula of §10.6. How large must $|t|$ be for the relative error to fall below 1%?

10.22 \symstar{} (History.) Read P. J. Davis, "Leonhard Euler's integral: a historical profile of the Gamma function," *American Mathematical Monthly* 66 (1959), which won the Chauvenet Prize. Summarize the roles of Euler, Legendre, Gauss and Weierstrass.

## 10.8 Notes and further reading

**Classic accounts.** E. Artin, *The Gamma Function* (1931; English translation 1964), develops everything from the Bohr–Mollerup theorem in under forty pages. P. J. Davis's 1959 *Monthly* article (Exercise 10.22) is the best short history. E. T. Whittaker and G. N. Watson, *$A$ Course of Modern Analysis* (1902; $5th$ ed. 2021), Chapter XII, remains a comprehensive reference, including Binet's formulas and the complex Stirling series.

**Wielandt's theorem.** R. Remmert, "Wielandt's theorem about the $\Gamma$-function," *American Mathematical Monthly* 103 (1996), tells the story of this little-known characterization and gives a clean proof. Remmert's *Classical Topics in Complex Function Theory* (1998) has a full chapter on $\Gamma$ from the complex point of view.

**Hadamard's function and other interpolations.** P. Luschny maintains an online survey, "Is the Gamma function misdefined?", of alternative factorial interpolations including Hadamard's, a lively reminder that the uniqueness theorems of §10.5 are needed.

**Hamburger's theorem.** H. Hamburger, "Über die Riemannsche Funktionalgleichung der $\zeta$-Funktion," *Mathematische Zeitschrift* 10 (1921). A modern account is in Titchmarsh's *Theory of the Riemann Zeta-Function*, §2.13.

**Looking ahead.** Part III is complete. Part IV returns to the zeta function with the full toolkit. Chapter 11 develops Dirichlet series in general, including their half-planes of convergence and the role of partial summation, and Chapter 12 continues $\zeta$ across the line $\sigma  = 1$, locating its pole and proving that the phantom poles of §9.6 do not exist.

## Computational projects

**$P10.1$ Your own $\Gamma$.** Implement $\log  \Gamma (z)$ for complex $z$ by shifting $z$ to the right with the functional equation and then applying the Stirling series of §12.6. Test it against `math.lgamma` on the real axis and against mpmath off it.

**$P10.2$ Decay on vertical lines.** Compute $|\Gamma (\sigma  +$ it)| for $\sigma  = 0.25$, 0.5, 0.75 and $1 \le  t \le  50$, and compare with $\sqrt{2\pi } |t|$ to the power $\sigma  - 1/2$ times $\exp (-\pi |t|/2)$.



```{=latex}
\part[The Zeta Function]{The Zeta Function\\[2.5em]\parbox{0.8\textwidth}{\normalfont\normalsize\itshape\raggedright With the toolkit in hand, Part IV returns to $\zeta$ itself. Chapter 11 places it in the family of Dirichlet series and proves Perron's formula, the bridge from analytic properties back to counts of primes. Chapter 12 carries $\zeta$ across the line $\sigma=1$, locates its single pole, and computes its first values where the series diverges. The one fact the Prime Number Theorem needs from this part, that $\zeta(s)-1/(s-1)$ is holomorphic on $\sigma>0$, is proved in its first section.}}
```


# Chapter 11. Dirichlet Series

Part IV returns to the zeta function with the tools of Part III. This chapter studies the whole family to which $\zeta$ belongs: Dirichlet series, the sums of $a(n)n^{-s}$ for arithmetic functions a. Chapters 4 and 5 already used several of them; here we develop their general theory.

Three facts organize the chapter. First, a Dirichlet series converges on a half-plane, and the line where conditional convergence begins can lie up to one unit to the left of the line where absolute convergence begins; the alternating zeta function is the first example. Second, a Dirichlet series determines its coefficients, so identities between series are identities between arithmetic functions. Third, and most important for what follows, partial sums of the coefficients can be recovered from the series by a contour integral, Perron's formula. That integral is the bridge from the analytic properties of $\zeta$ to counts of primes, and every proof in Chapters 15 and 19 crosses it.

Throughout, $s = \sigma  +$ it, and $a(n)$ denotes an arithmetic function, that is, a complex-valued function on the positive integers.

## 11.1 Dirichlet series

A Dirichlet series packages an arithmetic function into a single analytic function. Each arithmetic question has its series, and many of the series are built from $\zeta$.

**Definition 11.1.** The **Dirichlet series** of an arithmetic function a is

$$
F(s) = \sum_{n=1}^{\infty} \frac{a(n)}{n^s},
$$

for those complex $s$ at which the series converges.

Dirichlet introduced these series in 1837, to prove his theorem on primes in arithmetic progressions; Riemann's paper of 1859 used the special case $a(n) = 1$. The table collects the examples that this book uses, all valid on the half-plane $\sigma  > 1$ unless noted. The proofs are by Dirichlet multiplication (§4.5) and Euler products (§5.2), with the identity theorem extending them from real to complex $s$.

| Coefficient $a(n)$ | Dirichlet series | Where |
| --- | --- | --- |
| 1 | $\zeta (s)$ | Chapter 5 |
| $\mu (n)$, the Möbius function | $1/\zeta (s)$ | §4.5 |
| $d(n)$, the number of divisors | $\zeta (s)^{2}$ | §4.5 |
| $\sigma (n)$, the sum of divisors | $\zeta (s)\zeta (s - 1)$, for $\sigma  > 2$ | §4.5 |
| $\varphi (n)$, Euler's totient | $\zeta (s - 1)/\zeta (s)$, for $\sigma  > 2$ | Exercise 4.17 |
| $\lambda (n)$, Liouville's function | $\zeta (2$s$)/\zeta (s$) | Exercise 4.18 |
| $\mu (n)^{2}$, squarefree indicator | $\zeta (s)/\zeta (2$s) | Exercise 11.2 |
| $\log  n$ | $-\zeta '(s)$ | §8.4 |
| $\Lambda (n)$, von Mangoldt's function | $-\zeta '(s)/\zeta (s)$ | §11.4 |
| $\Lambda (n)/\log  n$, for $n \ge  2$ | $\log  \zeta (s)$ | §11.4 |
| $(-1)^{n-1}$ | $\eta (s) = (1 - 2^{1-s} )\zeta (s)$, converging for $\sigma  > 0$ | §11.2 |
| $\chi _{4} (n)$, the character $\mathbin{\mathrm{mod}}  4$ | $L(s, \chi _{4} )$, converging for $\sigma  > 0$ | below |

The last entry is the simplest example of $a$ **Dirichlet $L$-function**. The function $\chi _{4}$ is 0 on even numbers, 1 on numbers $\equiv  1 \pmod{4}$, and −1 on numbers $\equiv  3 \pmod{4}$. It is completely multiplicative, $\chi _{4} (mn) = \chi _{4} (m)\chi _{4} (n)$ for all $m$, $n$, so its series has an Euler product, and

$$
L(s, \chi_4) = 1 - \frac{1}{3^s} + \frac{1}{5^s} - \frac{1}{7^s} + \cdots = \prod_{p \equiv 1 \,(4)}\frac{1}{1 - p^{-s}}\prod_{p \equiv 3\,(4)}\frac{1}{1 + p^{-s}}.
$$

At $s = 1$ the series is Leibniz's series for $\pi /4$. Dirichlet proved his theorem for the progressions 1 and $3 \mathbin{\mathrm{mod}}  4$ by showing that $L(1, \chi _{4} ) \ne  0$, which is obvious here, and the general case by proving the same non-vanishing for every character, which is not. The analogy with $\zeta$ is close: $\zeta$'s pole at $s = 1$ forces infinitely many primes, and L's non-vanishing at $s = 1$ distributes them among the residue classes.

## 11.2 Half-planes of convergence

A power series converges on a disk and converges absolutely on the same disk. A Dirichlet series converges on a half-plane and converges absolutely on a possibly smaller half-plane, and the strip between the two can have width up to 1. Inside that strip the series converges only through cancellation among its terms, and much of the interest of $\zeta$ lies in a strip of exactly this kind.

### Convergence spreads to the right

**Theorem 11.2 (Jensen, 1884; Cahen, 1894).** If the Dirichlet series of a converges at $s_{0}$, it converges at every $s$ with $\sigma  > \sigma _{0}$, and the convergence is uniform on every compact subset of that half-plane.

*Proof.* Write $b(n) = a(n)n^{-s0}$ and let $B(x)$ be the sum of $b(n)$ over $n > x$, the tail of the convergent series at $s_{0}$; it tends to 0. Then $a(n)n^{-s}  = b(n)n^{-(s-s0)}$, and partial summation (Theorem 5.7, applied to tails) gives, for $M < N$,

$$
\sum_{M < n \le N} \frac{a(n)}{n^s} = B(M)M^{-(s - s_0)} - B(N)N^{-(s - s_0)} - (s - s_0)\int_M^N B(x)\,x^{-(s - s_0) - 1}\,dx.
$$

Let $w = s - s_{0}$, with $\operatorname{Re}  w = \delta  > 0$. If $|B(x)| \le  \varepsilon$ for $x \ge  M$, the right side is at most $\varepsilon (2 + |w|/\delta )$ in absolute value. So the Cauchy criterion holds, uniformly for $w$ in any compact set with $\operatorname{Re}  w$ bounded below by a positive number. $\blacksquare$

### Two abscissas

By Theorem 11.2 there is a number $\sigma _{c}$, the **abscissa of convergence**, such that the series converges for $\sigma  > \sigma _{c}$ and diverges for $\sigma  < \sigma _{c}$. Applying the theorem to $|a(n)|$ gives the **abscissa of absolute convergence** $\sigma _{a}$. (Either may be ±∞.)

**Theorem 11.3.** $\sigma _{c}  \le  \sigma _{a}  \le  \sigma _{c}  + 1$.

*Proof.* The first inequality is trivial. For the second, if the series converges at $s_{0}$ its terms are bounded, $|a(n)n^{-s0} | \le  C$, so for $\sigma  > \sigma _{0}  + 1$ the terms are at most $C$ times $n$ to the power $-(\sigma  - \sigma _{0} )$, whose sum converges. $\blacksquare$

| Series | $\sigma _{c}$ | $\sigma _{a}$ | Width of the strip |
| --- | --- | --- | --- |
| $\zeta (s)$ | 1 | 1 | 0 |
| $\eta (s) = 1 - 2^{-s}  + 3^{-s}  - \cdots$ | 0 | 1 | 1 |
| $L(s, \chi _{4} )$ | 0 | 1 | 1 |
| $\sum  \mu (n)n^{-s}  = 1/\zeta (s)$ | unknown, between 1/2 and 1 | 1 | unknown |

The last row deserves emphasis. The series for $1/\zeta (s)$ converges absolutely for $\sigma  > 1$. It cannot converge to the left of any zero of $\zeta$, since its sum would then be finite where $1/\zeta$ has a pole; so $\sigma _{c}  \ge  1/2$, because zeros with real part 1/2 exist (Chapter 22). Whether $\sigma _{c}  = 1/2$ is **equivalent to the Riemann Hypothesis** (Chapter 20). The question "where does a Dirichlet series start to converge?" is, for this series, the deepest open question in the subject.

### Computing $\sigma _{c}$

The abscissa of convergence is governed by the growth of the partial sums $A(x)$, the sum of $a(n)$ over $n \le  x$, as the proof of Theorem 11.2 suggests.

**Theorem 11.4 (Cahen's formula).** If $\sigma _{c}  \ge  0$, then

$$
\sigma_c = \limsup_{x \to \infty} \frac{\log |A(x)|}{\log x}.
$$

In words: if the partial sums grow like $x$ to the power $\theta$, the series converges for $\sigma  > \theta$ and not to the left. For $\eta$ and $L(s, \chi _{4} )$ the partial sums are bounded, so $\theta  = 0$. For $\mu$, the Riemann Hypothesis is the statement that the partial sums $M(x)$ grow no faster than $x$ to the power $1/2 + \varepsilon$ (Chapter 20).

### A new phenomenon

Power series have no strip of conditional convergence: by Abel's lemma (Lemma 7.5) convergence at $w$ forces absolute convergence on the smaller disk. The difference comes from the size of the terms. In a power series the terms of $\sum  a_{n} z^{n}$ shrink geometrically inside the disk; in a Dirichlet series the terms shrink only polynomially, like $n$ to the power $-\sigma$, so a shift by $\delta$ in $\sigma$ buys only a factor $n$ to the power $-\delta$, which may not be enough to force absolute convergence.

Harald Bohr asked in 1913 how wide the strip between absolute convergence and *uniform* convergence can be. Bohnenblust and Hille answered in 1931 that it can be as wide as 1/2 and no wider, a result whose methods are still being refined today.

## 11.3 Holomorphy and uniqueness

A Dirichlet series is holomorphic on its half-plane of convergence, it is nearly constant far to the right, and it determines its coefficients. The last fact turns analytic identities into arithmetic ones.

**Theorem 11.5.** The Dirichlet series $F(s)$ of a is holomorphic on $\sigma  > \sigma _{c}$, and its derivatives are obtained by differentiating term by term:

$$
F^{(k)}(s) = (-1)^k \sum_{n=1}^{\infty} \frac{a(n)\,(\log n)^k}{n^s}.
$$

*Proof.* By Theorem 11.2 the partial sums converge locally uniformly on $\sigma  > \sigma _{c}$; apply Weierstrass's theorem (Theorem 8.10). $\blacksquare$

### Size on vertical lines

Two estimates describe how large $F$ can be.

- **Far to the right.** For $\sigma  \ge  \sigma _{a}  + \delta$, $|F(s)|$ is at most the convergent sum of $|a(n)|$ times $n$ to the power $-\sigma _{a}  - \delta$, independently of $t$. Moreover $F(s) \to  a(1)$ as $\sigma  \to  \infty$, uniformly in $t$, because every term with $n \ge  2$ tends to zero.
- **In the strip.** For $\sigma _{c}  < \sigma  \le  \sigma _{a}$, the proof of Theorem 11.2 gives $|F(\sigma  +$ it$)| \le  C(1 + |t|$), with $C$ depending on $\sigma$. So a Dirichlet series grows at most linearly up a vertical line in its strip of conditional convergence.

The second estimate is crude, and improving it for $\zeta$ inside the critical strip is a central theme of Chapter 21. The Lindelöf Hypothesis, a consequence of the Riemann Hypothesis, asserts that $\zeta (1/2 +$ it) grows more slowly than any positive power of $|t|$.

### Coefficients are determined

**Theorem 11.6 (Uniqueness).** Suppose the Dirichlet series of a converges absolutely for $\sigma  > \sigma _{a}$, and $F(s_{k} ) = 0$ for a sequence of points $s_{k}$ whose real parts tend to +∞. Then $a(n) = 0$ for every $n$.

*Proof.* Suppose not, and let $N$ be the least index with $a(N) \ne  0$. Then

$$
N^{s}F(s) = a(N) + \sum_{n > N} a(n)\left(\frac{N}{n}\right)^{s}.
$$

As $\sigma  \to  \infty$, each term of the sum tends to zero, and the sum is dominated by its value at a fixed $\sigma _{1}  > \sigma _{a}$, so the whole sum tends to zero. Evaluating at $s = s_{k}$, the left side is 0 for every $k$, which forces $a(N) = 0$, a contradiction. $\blacksquare$

**Corollary 11.7.** If two Dirichlet series agree on such a sequence, their coefficients are identical.

This is how analytic identities become arithmetic ones. For example, the identity $\zeta (s) \cdot  (\zeta (s - 1)/\zeta (s)) = \zeta (s - 1)$ compares the Dirichlet series of $1 \ast  \varphi$ with that of the identity function $n \mapsto  n$, giving

$$
\sum_{d \mid n} \varphi(d) = n \qquad\text{for every } n \ge 1,
$$

which is Gauss's theorem (Disquisitiones, §39). Many identities among arithmetic functions are proved most easily by multiplying the corresponding Dirichlet series and reading off coefficients (Exercises 11.6–11.9).

**$A$ caution.** The theorem needs the points $s_{k}$ to go off to the right. A non-zero Dirichlet series can vanish at infinitely many points in a bounded region: $\zeta$ itself vanishes at infinitely many points of the strip $0 < \sigma  < 1$, although it has no zeros where its series converges. Zeros of a Dirichlet series, as a holomorphic function, are isolated, as for any holomorphic function, but they need not be confined to any region.

## 11.4 Multiplicative functions and the logarithmic derivative of $\zeta$

Multiplicative functions are exactly those whose Dirichlet series factor over the primes. The most important of these factorizations, for this book, is the one that expresses the logarithmic derivative $-\zeta '/\zeta$ as a sum over prime powers weighted by $\log  p$.

### Euler products in general

**Theorem 11.8.** Let a be multiplicative, and suppose its Dirichlet series converges absolutely at $s$. Then

$$
\sum_{n=1}^{\infty} \frac{a(n)}{n^s} = \prod_p \left(1 + \frac{a(p)}{p^s} + \frac{a(p^2)}{p^{2s}} + \cdots\right).
$$

If a is completely multiplicative, each factor is a geometric series and the product is that of $(1 - a(p)p^{-s} )^{-1}$. Conversely, by Corollary 11.7, a Dirichlet series with an Euler product of this shape has multiplicative coefficients.

The proof is that of Theorem 5.3, with $|a|$ in the role of 1 for absolute convergence. The converse is useful in practice: to see that a function such as 2 to the power $\omega (n)$, where $\omega (n)$ counts distinct prime factors, is multiplicative, it is enough to find its Euler product.

### The von Mangoldt function

Recall from Exercise 5.15 that **$\Lambda (n)$** equals $\log  p$ if $n$ is a power of a prime $p$, and 0 otherwise. Its basic property is that $\log  n$ is the sum of $\Lambda (d)$ over the divisors $d$ of $n$: by unique factorization, $\log  n$ is the sum of the logarithms of its prime factors counted with multiplicity, and each prime power $p^{k}$ dividing $n$ contributes exactly one $\log  p$.

**Theorem 11.9.** For $\sigma  > 1$,

$$
\log\zeta(s) = \sum_{n=2}^{\infty} \frac{\Lambda(n)}{\log n}\, n^{-s}, \qquad -\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^{\infty} \frac{\Lambda(n)}{n^s}.
$$

*First proof.* Take logarithms in the Euler product, using the branch of §7.5, and expand: $\log  \zeta (s)$ is the double sum of $p^{-ks} /k$ over primes $p$ and $k \ge  1$. The term for $p^{k}  = n$ has $1/k = \log  p/\log  n = \Lambda (n)/\log  n$. Differentiating term by term (Theorem 11.5) gives the second formula. $\blacksquare$

*Second proof of the second formula.* Since $\log  = 1 \ast  \Lambda$, multiplying Dirichlet series gives $-\zeta '(s) = \zeta (s) \cdot  \sum  \Lambda (n)n^{-s}$. Divide by $\zeta (s)$, which is nonzero for $\sigma  > 1$. $\blacksquare$

### Why $-\zeta '/\zeta$ is the central function

The logarithmic derivative combines the two things we want to connect.

- **Its coefficients count primes.** The partial sums of $\Lambda (n)$ define **Chebyshev's function**

  $$
\psi(x) = \sum_{n \le x} \Lambda(n) = \sum_{p^k \le x} \log p.
$$

  The prime powers with $k \ge  2$ contribute only $O(\sqrt{x} \log  x)$ (Exercise 11.12), so $\psi (x)$ and the function $\theta (x)$ of Chapter 5 differ by very little, and the Prime Number Theorem is equivalent to $\psi (x) \sim  x$.
- **Its poles locate zeros.** By §8.6, $-\zeta '/\zeta$ has a simple pole with residue +1 at the pole $s = 1$ of $\zeta$, and a simple pole with residue $-m$ at each zero of $\zeta$ of order $m$. It has no other singularities where $\zeta$ is meromorphic.

The pole at $s = 1$ corresponds to the main term $x$ in $\psi (x)$; each zero $\rho$ corresponds to a correction term; and Perron's formula, in the next section but one, makes the correspondence exact. Numerically, $\psi (x)$ is a remarkably clean approximation to $x$:

| $x$ | $\psi (x)$ | $\psi (x) - x$ |
| --- | --- | --- |
| $10^{2}$ | 94.05 | −5.95 |
| $10^{3}$ | 996.68 | −3.32 |
| $10^{4}$ | 10,013.40 | 13.40 |
| $10^{5}$ | 100,051.56 | 51.56 |
| $10^{6}$ | 999,586.60 | −413.40 |
| $10^{7}$ | 9,998,539.40 | −1,460.60 |

Unlike $\pi (x) - \operatorname{li} (x)$, the error $\psi (x) - x$ changes sign often, and its size stays well below $\sqrt{x}$ (which is 3,162 at $10^{7}$). Weighting by $\log  p$ and including prime powers removes the systematic bias that §3.6 traced to prime squares. That is why the analytic theory prefers $\psi$.

## 11.5 Landau's theorem

For a power series with non-negative coefficients, the point where the circle of convergence meets the positive real axis is always a singularity (Pringsheim, 1894). Landau proved the analogue for Dirichlet series in 1905: if the coefficients are non-negative, the series cannot be continued past its abscissa of convergence along the real axis. The theorem is short, and it is the tool behind several results of the form "the error term must oscillate."

**Theorem 11.10 (Landau, 1905).** Let $a(n) \ge  0$ for all $n$, and let the Dirichlet series $F(s)$ of a have finite abscissa of convergence $\sigma _{c}$. Then $F$ cannot be continued holomorphically to any disk around the real point $s = \sigma _{c}$.

*Proof.* Suppose $F$ extends holomorphically to a disk $|s - \sigma _{c} | < 2\delta$. Then $F$ is holomorphic on the union of this disk with the half-plane $\sigma  > \sigma _{c}$, which contains the disk of radius $\sqrt{5} \delta$ centered at $c = \sigma _{c}  + \delta$ (the part of that disk to the left of the line $\sigma  = \sigma _{c}$ lies within distance $2\delta$ of $\sigma _{c}$). Since $\sqrt{5} \delta  > 2\delta$, the Taylor series of $F$ at $c$ converges at the point $c - 2\delta  = \sigma _{c}  - \delta$. Its coefficients are $F^{(k)} (c)/k!$, and by Theorem 11.5,

$$
F(\sigma_c - \delta) = \sum_{k=0}^{\infty} \frac{(2\delta)^k}{k!}\,(-1)^k F^{(k)}(c) = \sum_{k=0}^{\infty} \frac{(2\delta)^k}{k!} \sum_{n=1}^{\infty} \frac{a(n)(\log n)^k}{n^{c}}.
$$

Every term of the double series is non-negative, so the order of summation may be exchanged (§4.6). Summing over $k$ first, the inner sum is the exponential series of $2\delta  \log  n$, which equals $n$ raised to the power $2\delta$. The result is

$$
F(\sigma_c - \delta) = \sum_{n=1}^{\infty} \frac{a(n)}{n^{c - 2\delta}} = \sum_{n=1}^{\infty} \frac{a(n)}{n^{\sigma_c - \delta}}.
$$

So the Dirichlet series converges at $\sigma _{c}  - \delta$, contradicting the definition of $\sigma _{c}$. $\blacksquare$

Non-negativity is essential, and without it the theorem fails dramatically: $\eta (s)$ has $\sigma _{c}  = 0$ but extends to an entire function, and $\zeta (s)$ itself extends past $\sigma  = 1$ except at a single point. The theorem says that the singularity at $s = 1$ is forced for $\zeta$, whose coefficients are all positive, while $\eta$, with alternating signs, escapes.

### How Landau's theorem is used

The typical application proves that some error term cannot have constant sign. Here is the pattern, which Chapter 20 develops.

Suppose that $\psi (x) - x$ were eventually always less than $x$ to the power $\theta$, for some $\theta  < 1$. Consider the Dirichlet-type integral of ($x$ to the power $\theta ) - (\psi (x) - x$) against $x^{-s-1}$: its integrand is eventually non-negative, so by a version of Landau's theorem for integrals, its abscissa of convergence is a singularity. But this integral can be computed in terms of $-\zeta '(s)/\zeta (s)$, and it is holomorphic on the real axis down to $\theta$, unless $\zeta$ has a real zero there. Comparing gives a contradiction whenever $\zeta$ has a non-real zero with real part greater than $\theta$. So **one-sided bounds on prime counts force constraints on zeros**. Landau and Littlewood used this kind of argument to prove that $\psi (x) - x$ and $\pi (x) - \operatorname{li} (x)$ change sign infinitely often, the theorem behind Skewes' number in §3.6.

## 11.6 From series back to sums: Mellin and Perron

Partial summation turns the partial sums $A(x)$ into the Dirichlet series $F(s)$. Perron's formula runs the other way: it recovers $A(x)$ from $F(s)$ by integrating along a vertical line. Moving that line to the left, past the poles of $F$, is how information about the zeros of $\zeta$ becomes information about primes.

### The Mellin transform of the partial sums

**Theorem 11.11.** Let $A(x)$ be the sum of $a(n)$ over $n \le  x$. For $\sigma  > \max (\sigma _{c} , 0)$,

$$
F(s) = s\int_1^{\infty} A(x)\,x^{-s-1}\,dx.
$$

*Proof.* Apply partial summation (Theorem 5.7) to the sum of $a(n)n^{-s}$ over $n \le  N$ with $f(x) = x^{-s}$, and let $N \to  \infty$. The boundary term $A(N)N^{-s}$ tends to zero, because by Cahen's formula $A(N)$ grows more slowly than $N$ to the power $\sigma$. $\blacksquare$

For $\zeta$, with $A(x) = \lfloor x\rfloor$, this is the starting point of the continuation in Chapter 12. For $-\zeta '/\zeta$ it gives

$$
-\frac{\zeta'(s)}{\zeta(s)} = s\int_1^{\infty} \psi(x)\,x^{-s-1}\,dx \qquad (\sigma > 1),
$$

which expresses the logarithmic derivative of $\zeta$ as a transform of Chebyshev's function. This formula, in the version with $\theta$ instead of $\psi$, is the input to Newman's proof of the Prime Number Theorem in Chapter 15.

### A discontinuous integral

The key to inverting the transform is an integral that acts as an on/off switch. For $c > 0$, write the integral from $c - i\infty$ to $c + i\infty$ for the limit as $T \to  \infty$ of the integral along the segment from $c -$ iT to $c +$ iT.

**Lemma 11.12.** For $c > 0$ and $y > 0$,

$$
\frac{1}{2\pi i}\int_{c - i\infty}^{c + i\infty} \frac{y^s}{s}\,ds = \begin{cases} 1 & y > 1, \\ \tfrac12 & y = 1, \\ 0 & 0 < y < 1. \end{cases}
$$

*Proof for $y \ne  1$.* If $y > 1$, the function $y^{s} /s$ is small far to the left, since $|y^{s} | = y$ to the power $\sigma$. Close the segment from $c -$ iT to $c +$ iT into a rectangle with left side at $\sigma  = -$U. Inside, the only pole is at $s = 0$, with residue 1. On the horizontal sides $|y^{s} /s| \le  y$ to the power $\sigma$ divided by $T$, so they contribute at most ($y$ to the power $c)/(T \log  y$). On the left side, the contribution is at most a constant times $y$ to the power $-U$ times $T/U$, which tends to 0 as $U \to  \infty$. So the segment integral is $1 + O(y$ to the power $c$ divided by $T \log  y$), which tends to 1. If $0 < y < 1$, close the rectangle to the right instead, where $y^{s}$ is small; there is no pole inside, and the integral tends to 0. The case $y = 1$ is a direct computation (Exercise 11.15). $\blacksquare$

The proof gives more than the limit. For $y \ne  1$, truncating at height $T$ introduces an error of at most $y$ to the power $c$ divided by $\pi T|\log  y|$. This quantitative version is what makes Perron's formula usable.

### Perron's formula

**Theorem 11.13 (Perron, 1908).** Let $F$ be the Dirichlet series of $a$, and let $c > \max (\sigma _{a} , 0)$. For $x > 0$ not an integer,

$$
A(x) = \sum_{n \le x} a(n) = \frac{1}{2\pi i}\int_{c - i\infty}^{c + i\infty} F(s)\,\frac{x^s}{s}\,ds.
$$

*Idea of the proof.* Substitute the series for $F$, which converges absolutely on the line $\sigma  = c$, and integrate term by term. The term for $n$ is $a(n)$ times the integral of $(x/n)^{s} /s$, which by Lemma 11.12 is $a(n)$ if $n < x$ and 0 if $n > x$. Summing gives $A(x)$. The interchange of sum and integral is justified with the truncated version of the lemma; the details, and the version with an explicit error term for finite $T$, are in Exercise 11.16. $\blacksquare$

Perron's formula is an exact identity, but its integral converges slowly, because $F(s)x^{s} /s$ decays only like $1/|t|$ up the line. In practice one uses smoothed versions, in which the sharp cutoff $n \le  x$ is replaced by a smooth weight and the kernel $1/s$ by one that decays faster. Chapter 19 does this.

### The road ahead

Applied to $-\zeta '/\zeta$, Perron's formula reads

$$
\psi(x) = \frac{1}{2\pi i}\int_{c - i\infty}^{c + i\infty} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds \qquad (c > 1).
$$

Now imagine moving the line of integration far to the left, as in the proof of Lemma 11.12. Each pole crossed contributes its residue. The pole of $\zeta$ at $s = 1$ gives the residue $x$, the main term of the Prime Number Theorem. Each zero $\rho$ of $\zeta$ gives a term equal to minus $x$ raised to the power $\rho$, divided by $\rho$. The pole of $1/s$ at $s = 0$ gives a constant, and the trivial zeros at −2, −4, … give a small term. This is the **explicit formula** of Riemann and von Mangoldt, proved in Chapter 19:

$$
\psi(x) = x - \sum_{\rho} \frac{x^{\rho}}{\rho} - \log 2\pi - \tfrac12\log\!\left(1 - x^{-2}\right).
$$

To carry this out we need to know $\zeta$ to the left of $\sigma  = 1$, which Chapters 12 and 17 provide; to know where its zeros can be, which Chapters 14 and 17 begin; and to control $-\zeta '/\zeta$ on the horizontal segments, which Chapter 21 handles. The rest of the book is, in a sense, the justification of the contour shift sketched in this paragraph.

## 11.7 Exercises

11.1 ◦ Find $\sigma _{c}$ and $\sigma _{a}$ for the Dirichlet series with coefficients $a(n) = (-1)^{n-1}  \log  n$, and for $a(n) = 1/\log (n + 1)$.

11.2 ◦ Show that the Dirichlet series of $\mu (n)^{2}$, the indicator of squarefree numbers, is $\zeta (s)/\zeta (2$s) for $\sigma  > 1$, using Euler products.

11.3 • Show that $L(s, \chi _{4} )$ converges for $\sigma  > 0$ and that $L(1, \chi _{4} ) = \pi /4$. (For the value, integrate the geometric series for $1/(1 + x^{2} )$.)

11.4 • Prove Cahen's formula (Theorem 11.4) in the case where the partial sums $A(x)$ are bounded, showing $\sigma _{c}  \le  0$.

11.5 • Construct a Dirichlet series with $\sigma _{c}  = 1/2$ and $\sigma _{a}  = 1$. (Hint: use $a(n) = \pm 1$ with signs chosen so that the partial sums grow like $\sqrt{n}$.)

11.6 • Use Dirichlet series to prove that the sum of $\mu (d) d$ over the divisors $d$ of $n$ equals the product of $(1 - p)$ over the primes $p$ dividing $n$.

11.7 • Prove that the Dirichlet series of $d(n)^{2}$ is $\zeta (s)^{4} /\zeta (2$s), by computing the Euler factor at each prime. (This identity is due to Ramanujan, 1916.)

11.8 • Show that the sum of $\lambda (d)$ over the divisors $d$ of $n$ is 1 if $n$ is a perfect square and 0 otherwise, by comparing $\zeta (s) \cdot  \zeta (2$s$)/\zeta (s$) with $\zeta (2$s).

11.9 • Prove that $\Lambda  = \mu  \ast  \log$, that is, $\Lambda (n)$ is the sum of $\mu (d) \log (n/d)$ over divisors $d$ of $n$. Deduce a second formula for $-\zeta '/\zeta$.

11.10 ◦ Use Theorem 11.6 to show that if $\zeta (s)G(s) = 1$ for all large real $s$, where $G$ is a Dirichlet series, then $G$ has coefficients $\mu (n)$.

11.11 • Let $\omega (n)$ be the number of distinct prime factors of $n$. Show that 2 to the power $\omega (n)$ is multiplicative by finding its Euler product, and identify its Dirichlet series in terms of $\zeta$.

11.12 • Show that $\psi (x) - \theta (x)$ is the sum of $\theta (x$ to the power $1/k$) over $2 \le  k \le  \log _{2}  x$, and deduce that $\psi (x) - \theta (x) = O(\sqrt{x} \log  x)$ using Lemma 5.8.

11.13 • Verify the claim of §11.4 that $-\zeta '/\zeta$ has residue $-m$ at a zero of order $m$, and residue +1 at $s = 1$.

11.14 • Apply Landau's theorem to the Dirichlet series of $\mu (n)^{2}$, whose coefficients are non-negative. Where is its singularity on the real axis, and what is $\sigma _{c}$?

11.15 ◦ Show that for $c > 0$, the integral of $1/s$ along the segment from $c -$ iT to $c +$ iT equals $2i \arctan (T/c)$, and deduce the case $y = 1$ of Lemma 11.12.

11.16 • Prove the truncated Perron formula: for $c > \max (\sigma _{a} , 0)$, $T \ge  1$ and $x$ not an integer, the sum $A(x)$ differs from the integral over \[$c -$ iT, $c +$ iT\] by at most

$$
\frac{x^c}{\pi T}\sum_{n=1}^{\infty} \frac{|a(n)|}{n^c\,\left|\log(x/n)\right|}.
$$

11.17 • Use Perron's formula with $F = \zeta$ and a contour shift to the left past $s = 1$ to show heuristically that the number of $n \le  x$ is $x +$ (lower order terms). What role does the pole of $1/s$ at $s = 0$ play? (Assume $\zeta (0) = -1/2$, from Chapter 17.)

11.18 \symstar{} Compute the truncated Perron integral for $F = \zeta$, $x = 10.5$ and $c = 2$, for $T = 10$, 100 and 1,000, by numerical integration. Compare with $\lfloor x\rfloor  = 10$ and with the error bound of Exercise 11.16.

11.19 \symstar{} Plot $\psi (x) - x$ for $x$ up to $10^{7}$ and compare with $\pm \sqrt{x}$. How often does it change sign? Contrast with the plot of $\pi (x) - \operatorname{li} (x)$ from Exercise 3.18.

11.20 \symstar{} (History.) Read about Landau's *Handbuch der Lehre von der Verteilung der Primzahlen* (1909), the first comprehensive treatment of analytic number theory. How did it shape the subject's notation and methods?

## 11.8 Notes and further reading

**General theory.** G. H. Hardy and M. Riesz, *The General Theory of Dirichlet's Series* (1915), is short, classical and still the best single account of abscissas and summability. T. M. Apostol, *Introduction to Analytic Number Theory* (1976), Chapters 11 and 13, develops Dirichlet series, Perron's formula and Landau's theorem at exactly the level of this chapter.

**Perron's formula and its smoothings.** O. Perron, "Zur Theorie der Dirichletschen Reihen," *Journal für die reine und angewandte Mathematik* 134 (1908). H. L. Montgomery and R. C. Vaughan, *Multiplicative Number Theory I: Classical Theory* (2007), Chapter 5, gives the truncated and smoothed versions used in research, with careful error terms.

**Bohr's problem.** H. F. Bohnenblust and E. Hille, "On the absolute convergence of Dirichlet series," *Annals of Mathematics* 32 (1931). The subject was revived in the 2010s; see the survey by A. Defant and P. Sevilla-Peris, *Dirichlet Series and Holomorphic Functions in High Dimensions* (2019).

**Landau.** E. Landau, *Handbuch der Lehre von der Verteilung der Primzahlen* (1909), two volumes, organized the field for a generation; it popularized Bachmann's $O(\cdot )$ notation of 1894 and introduced $o(\cdot )$. Landau's theorem appears in his 1905 paper in *Mathematische Annalen* 61.

**Looking ahead.** Chapter 12 applies Theorem 11.11 to $\zeta$ itself, with $A(x) = \lfloor x\rfloor$, to continue $\zeta$ across the line $\sigma  = 1$ to the half-plane $\sigma  > 0$. It shows that the only singularity there is a simple pole at $s = 1$ with residue 1, settles the phantom poles of §9.6, and introduces Euler–Maclaurin summation, which continues $\zeta$ as far to the left as we like.

## Computational projects

**$P11.1$ Chebyshev's $\psi$.** Compute $\psi (x)$ up to $10^{8}$ and plot $\psi (x) - x$ against $\pm \sqrt{x}$. Count the sign changes.

**$P11.2$ Perron's formula in practice.** Evaluate the truncated Perron integral for $\zeta$ at $x = 10.5$ and $c = 2$, with $T = 10$, 100, 1000, by numerical integration using `zeta`. Compare with $\lfloor x\rfloor  = 10$ and with the error bound of Exercise 11.16.


# Chapter 12. Crossing the Line $\sigma  = 1$

The series for $\zeta (s)$ stops converging at the line $\sigma  = 1$, but the function does not stop there. This chapter carries $\zeta$ across that line, first to the half-plane $\sigma  > 0$ by two simple formulas, and then to the whole complex plane by Euler–Maclaurin summation. Along the way it proves that the only singularity of $\zeta$ is a simple pole at $s = 1$ with residue 1, settles the phantom poles left open in §9.6, and computes the first values of $\zeta$ that no convergent series can reach: $\zeta (1/2) \approx  -1.4604$, $\zeta (0) = -1/2$ and $\zeta (-1) = -1/12$.

Euler–Maclaurin summation is also the practical engine for computing $\zeta$. With it, $\zeta (1/2)$ is found to ten digits with ten terms of a series that diverges there, and every numerical value of $\zeta$ in this book before Chapter 22 can be computed this way.

The Prime Number Theorem needs only §12.1: the statement that $\zeta (s) - 1/(s - 1)$ is holomorphic on $\sigma  > 0$. Readers in a hurry to reach Chapter 15 can stop there and return later.

## 12.1 The integral formula

Writing $\lfloor x\rfloor  = x -$ {$x$}, where {$x$} is the fractional part of $x$, splits the zeta function into an explicit piece with a pole and an integral that converges further to the left. This one identity proves everything the Prime Number Theorem needs from analytic continuation.

**Theorem 12.1.** For $\sigma  > 1$,

$$
\zeta(s) = \frac{s}{s-1} - s\int_1^{\infty} \frac{\{x\}}{x^{s+1}}\,dx.
$$

The integral converges absolutely and defines a holomorphic function for $\sigma  > 0$. Hence the right side continues $\zeta$ to the half-plane $\sigma  > 0$, apart from a simple pole at $s = 1$.

*Proof.* Apply Theorem 11.11 with $a(n) = 1$, so that $A(x) = \lfloor x\rfloor  = x -$ {$x$}:

$$
\zeta(s) = s\int_1^{\infty} \lfloor x \rfloor\, x^{-s-1}\,dx = s\int_1^{\infty} x^{-s}\,dx - s\int_1^{\infty} \{x\}\,x^{-s-1}\,dx = \frac{s}{s-1} - s\int_1^{\infty} \frac{\{x\}}{x^{s+1}}\,dx.
$$

Since $0 \le$ {$x$} $< 1$, the integrand is bounded in modulus by $x$ to the power $-\sigma  - 1$, which is integrable on \[1, ∞) for $\sigma  > 0$, uniformly on $\sigma  \ge  \delta  > 0$. By Theorem 8.12 the integral is holomorphic there. $\blacksquare$

**Corollary 12.2.** The function $\zeta (s) - 1/(s - 1)$ extends to a holomorphic function on $\sigma  > 0$. In particular, $\zeta$ has a simple pole at $s = 1$ with residue 1, and no other singularity in $\sigma  > 0$.

*Proof.* Since $s/(s - 1) = 1 + 1/(s - 1)$, the difference $\zeta (s) - 1/(s - 1)$ equals 1 minus $s$ times the integral, which is holomorphic on $\sigma  > 0$. $\blacksquare$

This corollary is the analytic input to the Prime Number Theorem. In Newman's proof (Chapter 15), it is combined with the absence of zeros on $\sigma  = 1$ (Chapter 14) to show that a related function has no singularities on the closed half-plane $\sigma  \ge  1$.

### The constant term

**Corollary 12.3.** Near $s = 1$,

$$
\zeta(s) = \frac{1}{s-1} + \gamma + O(|s - 1|),
$$

where $\gamma$ is Euler's constant.

*Proof.* By Corollary 12.2, the constant term is the value at $s = 1$ of 1 minus $s$ times the integral, that is, 1 minus the integral of {$x$}$/x^{2}$ over \[1, ∞). On $[n, n + 1]$ we have {$x$} $= x - n$, so

$$
\int_n^{n+1} \frac{x - n}{x^2}\,dx = \log\frac{n+1}{n} - \frac{1}{n+1}.
$$

Summing for $n = 1$, …, $N - 1$, the integral over $[1, N]$ equals $\log  N - (H(N) - 1)$, where $H(N) = 1 + 1/2 + \cdots  + 1/$N. So the constant is the limit of $H(N) - \log  N$, which is $\gamma$ by Theorem 4.12. $\blacksquare$

Euler's constant, introduced in Chapter 4 as the gap between the harmonic series and the logarithm, is thus the constant term of $\zeta$ at its pole. It appears for the same reason in Mertens' third theorem (§5.6).

### Two quick consequences

- **No real zeros in (0, 1).** For real $\sigma$ with $0 < \sigma  < 1$, the term $\sigma /(\sigma  - 1)$ is negative and the integral term is subtracted with a positive integrand, so $\zeta (\sigma ) < \sigma /(\sigma  - 1) < 0$. In particular $\zeta$ has no zeros on the real segment (0, 1).
- **Linear growth in the strip.** For $\sigma  \ge  \delta  > 0$ and $|t| \ge  1$, bounding the integral by the integral of $x$ to the power $-\delta  - 1$ gives $|\zeta (\sigma  +$ it$)| \le  |s|/|s - 1| + |s|/\delta$, which is $O(|t|)$. Section 12.5 improves this considerably near $\sigma  = 1$.

## 12.2 The alternating zeta function

Alternating the signs of the zeta series makes it converge on the whole half-plane $\sigma  > 0$. The resulting function differs from $\zeta$ by an elementary factor, and comparing it with §12.1 settles the question of the phantom poles raised in §9.6.

**Definition 12.4.** The **alternating zeta function**, also called Dirichlet's eta function, is

$$
\eta(s) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n^s} = 1 - \frac{1}{2^s} + \frac{1}{3^s} - \frac{1}{4^s} + \cdots
$$

**Theorem 12.5.** The series for $\eta$ converges for $\sigma  > 0$ and defines a holomorphic function there. For all $s$ with $\sigma  > 0$ and $s$ not of the form $1 + 2\pi ik/\log  2$,

$$
\zeta(s) = \frac{\eta(s)}{1 - 2^{1-s}}.
$$

*Proof.* The partial sums of $(-1)^{n-1}$ are 0 or 1, so they are bounded, and Cahen's formula (Theorem 11.4) gives $\sigma _{c}  \le  0$. By Theorem 11.5, $\eta$ is holomorphic on $\sigma  > 0$. For $\sigma  > 1$, subtracting twice the even terms from $\zeta$ gives

$$
\eta(s) = \zeta(s) - 2\sum_{m=1}^{\infty} \frac{1}{(2m)^s} = \left(1 - 2^{1-s}\right)\zeta(s).
$$

Both sides are holomorphic on $\sigma  > 0$ apart from $s = 1$ (the left side everywhere, the right side by §12.1), so by the identity theorem the equation holds on that whole region. Dividing by $1 - 2^{1-s}$ is allowed wherever it is nonzero. $\blacksquare$

### The phantom poles

The factor $1 - 2^{1-s}$ vanishes when $2^{1-s}  = 1$, that is, at the points

$$
s_k = 1 + \frac{2\pi i k}{\log 2}, \qquad k \in \mathbb{Z},
$$

all on the line $\sigma  = 1$, spaced $2\pi /\log  2 \approx  9.06$ apart. In §9.6 we asked whether $\zeta$ has poles there. It does not, and more is true.

**Corollary 12.6.** For every nonzero integer $k$, $\eta (s_{k} ) = 0$. At $s_{0}  = 1$, the formula of Theorem 12.5 reproduces the pole of $\zeta$ with residue 1.

*Proof.* By Corollary 12.2, $\zeta$ is holomorphic at each $s_{k}$ with $k \ne  0$. The identity $\eta (s) = (1 - 2^{1-s} )\zeta (s)$, valid near $s_{k}$, then gives $\eta (s_{k} ) = 0 \cdot  \zeta (s_{k} ) = 0$. At $s = 1$, the factor is approximately $(s - 1) \log  2$, while $\eta (1) = \log  2$ (the alternating harmonic series, §4.4), so $\zeta (s)$ is approximately $1/(s - 1)$. $\blacksquare$

The zeros of $\eta$ on the line $\sigma  = 1$ can be seen numerically. At $s_{1}  = 1 + 9.0647i$, the partial sums of the series converge slowly, but averaging consecutive partial sums ($a$ simple case of Euler's transformation of series; Exercise 12.5) accelerates them dramatically:

| Approximation to $\eta (s_{1} )$ | Modulus |
| --- | --- |
| Partial sum, 1,000 terms | $5.0 \times  10^{-4}$ |
| Averaged once | $2.3 \times  10^{-6}$ |
| Averaged twice | $1.1 \times  10^{-8}$ |

These are not zeros of $\zeta$. They are zeros of the factor $1 - 2^{1-s}$ transferred to $\eta$, and they illustrate a general caution: a formula for $\zeta$ can have apparent singularities that the function itself does not have. Uniqueness of continuation is what lets us decide which features belong to the function.

### The Riemann Hypothesis, stated with $\eta$

In the strip $0 < \sigma  < 1$ the factor $1 - 2^{1-s}$ has no zeros, since its zeros all lie on $\sigma  = 1$. So **$\zeta$ and $\eta$ have exactly the same zeros in the strip $0 < \sigma  < 1$**. The Riemann Hypothesis can therefore be stated with nothing beyond this section: every zero of the convergent series $1 - 2^{-s}  + 3^{-s}  - \cdots$ with $0 < \sigma  < 1$ has $\sigma  = 1/2$.

## 12.3 Euler–Maclaurin summation

The integral formula of §12.1 came from one integration by parts. Repeating the integration by parts, with the fractional part replaced at each stage by a smoother periodic function, gives the Euler–Maclaurin formula. It continues $\zeta$ one strip at a time across the whole plane, and it is an extremely efficient way to compute $\zeta$.

### Bernoulli numbers and polynomials

The **Bernoulli numbers** $B_{n}$ are the coefficients in

$$
\frac{t}{e^t - 1} = \sum_{n=0}^{\infty} B_n\,\frac{t^n}{n!}, \qquad B_0 = 1,\ B_1 = -\tfrac12,\ B_2 = \tfrac16,\ B_4 = -\tfrac{1}{30},\ B_6 = \tfrac{1}{42},\ B_8 = -\tfrac{1}{30},\ \ldots
$$

and $B_{n}  = 0$ for odd $n \ge  3$, because $t/(e^{t}  - 1) + t/2$ is an even function. Jacob Bernoulli found them in 1713 as the coefficients in formulas for sums of powers $1^{k}  + 2^{k}  + \cdots  + m^{k}$; they are rational, and they grow factorially.

The **Bernoulli polynomials** are defined by $B_{0} (x) = 1$, $B_{n} '(x) =$ nB$_{n-1} (x)$, and the normalization that the integral of $B_{n}$ over \[0, 1\] is 0 for $n \ge  1$. So $B_{1} (x) = x - 1/2$, $B_{2} (x) = x^{2}  - x + 1/6$, and $B_{n} (0) = B_{n}$ for $n \ge  2$. Their periodic extensions $P_{n} (x) = B_{n}$({$x$}) are continuous for $n \ge  2$ and bounded. Note that $P_{1} (x) =$ {$x$} − 1/2, the fractional part with its mean removed.

### The formula

**Theorem 12.7 (Euler–Maclaurin summation).** Let $a < b$ be integers, $K \ge  1$, and $f$ a function with $2K$ continuous derivatives on $[a, b]$. Then

$$
\sum_{a < n \le b} f(n) = \int_a^b f(x)\,dx + \frac{f(b) - f(a)}{2} + \sum_{k=1}^{K} \frac{B_{2k}}{(2k)!}\Big(f^{(2k-1)}(b) - f^{(2k-1)}(a)\Big) - \frac{1}{(2K)!}\int_a^b P_{2K}(x)\,f^{(2K)}(x)\,dx.
$$

*Sketch of proof.* On each interval $[n, n + 1]$, integrate $f'$ against $P_{1} (x) = x - n - 1/2$ by parts; summing over $n$ gives the formula with $K$ replaced by a single correction term and a remainder involving $P_{1}$. Then integrate the remainder by parts repeatedly, using $P_{m+1} ' = (m + 1)P_{m}$ and the fact that $P_{m} (n) = B_{m}$ at integers $n$. The odd Bernoulli numbers beyond $B_{1}$ vanish, which is why only even indices appear (Exercise 12.8). $\blacksquare$

Euler found the formula around 1732 and Colin Maclaurin independently in his *Treatise of Fluxions* (1742). Euler used it to compute $\zeta (2)$ to twenty decimal places, which is how he became confident of the value $\pi ^{2} /6$ before he had a proof, and to compute $\gamma$ to sixteen.

### Continuing $\zeta$ to the whole plane

Apply Theorem 12.7 to $f(x) = x^{-s}$ on $[N, M]$, let $M \to  \infty$ with $\sigma  > 1$, and add the first $N - 1$ terms of the series. The derivatives of $x^{-s}$ produce the rising products $s(s + 1)\cdots (s + j - 1)$.

**Theorem 12.8.** For integers $N \ge  1$ and $K \ge  1$, and $\sigma  > 1$,

$$
\zeta(s) = \sum_{n=1}^{N-1}\frac{1}{n^s} + \frac{N^{1-s}}{s-1} + \frac{N^{-s}}{2} + \sum_{k=1}^{K}\frac{B_{2k}}{(2k)!}\,s(s+1)\cdots(s+2k-2)\,N^{-s-2k+1} - \frac{s(s+1)\cdots(s+2K-1)}{(2K)!}\int_N^{\infty} \frac{P_{2K}(x)}{x^{s+2K}}\,dx.
$$

The last integral converges absolutely for $\sigma  > 1 - 2$K. So the right side is meromorphic on $\sigma  > 1 - 2K$, with its only pole at $s = 1$, and it continues $\zeta$ there.

Since $K$ is arbitrary, **$\zeta$ extends to a meromorphic function on all of $\mathbb{C}$, whose only pole is the simple pole at $s = 1$.** By uniqueness, this continuation agrees with those of §12.1 and §12.2 where they overlap. Chapter 17 reaches the same conclusion by a different route, the functional equation, which reveals more structure.

### Computing with the formula

Theorem 12.8 is also a practical algorithm. Take $s = 1/2$ and $N = 10$, where the original series diverges. Dropping the integral and keeping $K$ correction terms gives:

| Correction terms $K$ | Approximation to $\zeta (1/2)$ | Error |
| --- | --- | --- |
| 0 | −1.4616713 | $1.3 \times  10^{-3}$ |
| 1 | −1.4603536884 | $8.2 \times  10^{-7}$ |
| 2 | −1.4603545119 | $3.1 \times  10^{-9}$ |
| 3 | −1.46035450878 | $2.7 \times  10^{-11}$ |
| 4 | −1.460354508810 | $4.3 \times  10^{-13}$ |

The true value is $\zeta (1/2) = -1.4603545088095868\ldots$. Nine terms of a divergent series plus four corrections give twelve correct digits. As in §3.3, the sum over $k$ does not converge as $K \to  \infty$ for fixed $N$, because the Bernoulli numbers grow factorially; but for each $N$ there is an optimal $K$, and the error at that $K$ decreases rapidly as $N$ grows. This method, refined, computed the zeros of $\zeta$ until the 1930s, when Siegel's discovery of the Riemann–Siegel formula (Chapter 22) provided something much faster high on the critical line.

## 12.4 Values at the non-positive integers

At $s = 0$, −1, −2, …, the Euler–Maclaurin formula with $N = 1$ terminates: the remainder integral is multiplied by a factor that vanishes. So the values of $\zeta$ there are finite sums of Bernoulli numbers, and they are rational. This gives the first proof in this book that $\zeta (-1) = -1/12$, and it reveals the trivial zeros.

Take $N = 1$ in Theorem 12.8. The first sum is empty, and

$$
\zeta(s) = \frac{1}{s-1} + \frac12 + \sum_{k=1}^{K}\frac{B_{2k}}{(2k)!}\,s(s+1)\cdots(s+2k-2) - \frac{s(s+1)\cdots(s+2K-1)}{(2K)!}\int_1^{\infty}\frac{P_{2K}(x)}{x^{s+2K}}\,dx.
$$

Now let $s = -m$ for an integer $m \ge  0$, and choose $K$ so large that $2K - 1 \ge  m$. The product in front of the integral contains the factor $s + m = 0$, so the remainder vanishes, and so does every term of the sum with $2k - 2 \ge  m$. What is left is an exact finite expression.

**Theorem 12.9.** $\zeta (0) = -1/2$, and for every integer $m \ge  1$,

$$
\zeta(-m) = -\frac{B_{m+1}}{m+1}.
$$

In particular $\zeta (-2) = \zeta (-4) = \zeta (-6) = \cdots  = 0$, and

$$
\zeta(-1) = -\frac{1}{12}, \qquad \zeta(-3) = \frac{1}{120}, \qquad \zeta(-5) = -\frac{1}{252}, \qquad \zeta(-7) = \frac{1}{240}.
$$

*Proof of the first cases.* For $s = 0$, take $K = 1$: the formula gives $-1 + 1/2 + (B_{2} /2) \cdot  0 = -1/2$. For $s = -1$, take $K = 1$: the formula gives $-1/2 + 1/2 + (B_{2} /2)(-1) = -1/12$, and the remainder is multiplied by $s(s + 1) = 0$. For $s = -2$, take $K = 2$: the terms are $-1/3 + 1/2 + (1/12)(-2) + 0 = 0$, the $k = 2$ term carrying the factor $s(s + 1)(s + 2) = 0$. The general formula follows from an identity among Bernoulli numbers (Exercise 12.10). $\blacksquare$

### Three remarks

**The trivial zeros.** The zeros at −2, −4, −6, … come from the vanishing of the odd Bernoulli numbers $B_{3}$, $B_{5}$, $B_{7}$, …. In Chapter 17 they acquire a more conceptual explanation, as the poles of the factor $\Gamma (s/2)$ in the functional equation, and they are called the **trivial zeros** of $\zeta$.

**Euler and Ramanujan.** Euler computed these values in 1749, by summing divergent series such as $1 - 2 + 3 - 4 + \cdots  = 1/4$ and converting from $\eta$ to $\zeta$. Ramanujan, in his letters of 1913, wrote $1 + 2 + 3 + \cdots  = -1/12$ "under my theory." Theorem 12.9 is what both of them were computing, and §9.2 explained what such statements mean: they are values of the continuation, not sums.

**Growth on the negative axis.** The Bernoulli numbers grow factorially: $|B_{2k} |$ is approximately $4\sqrt{\pi k}(k/\pi e)^{2k}$. So $|\zeta (1 - 2k)| = |B_{2k} |/(2k)$ grows faster than any exponential as $k$ increases. To the left of the critical strip, $\zeta$ is large, not small. The functional equation of Chapter 17 explains precisely how: it relates $\zeta (1 - 2k)$ to $\zeta (2k)$, which is close to 1, through a factor involving $\Gamma (2k)$.

## 12.5 The zeta function in the strip and on the line $\sigma  = 1$

With $\zeta$ now defined on the half-plane $\sigma  > 0$, we can look at it where the series fails. On the real segment (0, 1) it is negative and increases from −∞ at $s = 1$ to −1/2 at $s = 0$. On the line $\sigma  = 1$ it grows at most logarithmically in $|t|$, a bound that Chapters 14 and 15 need.

### Real values

By §12.1, $\zeta (\sigma ) < 0$ for $0 < \sigma  < 1$. Numerically:

| $\sigma$ | 0 | 0.1 | 0.25 | 0.5 | 0.75 | 0.9 | 0.99 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\zeta (\sigma )$ | −0.5 | −0.6030 | −0.8133 | −1.4604 | −3.4413 | −9.4301 | −99.42 |

The values near $\sigma  = 1$ are dominated by the pole: $\zeta (0.99) \approx  1/(0.99 - 1) + \gamma  = -100 + 0.577$. A function that is about 1.000 at $\sigma  = 50$, about 1.645 at $\sigma  = 2$, tends to +∞ as $\sigma$ decreases to 1, then reappears from −∞ on the other side of the pole and rises to −1/2 at $\sigma  = 0$: the real graph of $\zeta$ already shows that the continuation is not a natural extension of the series' values in any naive sense.

### Growth on the line $\sigma  = 1$

The estimate $O(|t|)$ of §12.1 is too weak for the Prime Number Theorem. The trick for a better one is to sum the series directly up to about $|t|$ terms, where the terms have not yet started to oscillate wildly relative to each other, and use the integral formula only for the tail.

**Theorem 12.10.** There is a constant $C$ such that for $|t| \ge  2$ and $\sigma  \ge  1 - 1/\log |t|$,

$$
|\zeta(\sigma + it)| \le C\log|t|, \qquad |\zeta'(\sigma + it)| \le C(\log|t|)^2.
$$

*Proof.* Applying the argument of Theorem 12.1 to the tail of the series beyond $N$ gives, for $\sigma  > 0$ and any integer $N \ge  1$,

$$
\zeta(s) = \sum_{n=1}^{N} \frac{1}{n^s} + \frac{N^{1-s}}{s-1} - s\int_N^{\infty} \frac{\{x\}}{x^{s+1}}\,dx.
$$

Take $N = \lfloor |t|\rfloor$. For $n \le  N$, the condition on $\sigma$ gives $n$ to the power $-\sigma$ at most $e/n$, since $n$ to the power $1 - \sigma$ is at most $|t|$ to the power $1/\log |t| = e$. So the sum is at most $e(1 + \log  N)$. The second term is at most $e/|t|$. The integral term is at most $|s|$ times $N$ to the power $-\sigma$ divided by $\sigma$, which is $O(1)$ because $|s|$ is about $|t|$ and $N$ to the power $-\sigma$ is about $e/|t|$. For $\zeta '$, differentiate the formula term by term; each term gains at most a factor $\log  N$. $\blacksquare$

The true size of $\zeta (1 +$ it) is much smaller than $\log  |t|$ on average:

| $t$ | 10 | 100 | 1,000 | 10,000 |
| --- | --- | --- | --- | --- |
| $\zeta (1 +$ it) in modulus | 1.395 | 1.634 | 0.942 | 0.770 |
| $\log  t$ | 2.303 | 4.605 | 6.908 | 9.210 |

Vinogradov's methods show that $|\zeta (1 +$ it)| is $O((\log  |t|)$ to the power 2/3), and it is known to be unbounded, as large as a constant times $\log  \log  |t|$ for infinitely many $t$. The crude bound of Theorem 12.10 is nonetheless all that Chapters 14 and 15 require: in the proof that $\zeta$ has no zeros on $\sigma  = 1$, it controls the factor $\zeta (\sigma  + 2$it), and in Newman's proof of the Prime Number Theorem it is not needed at all.

## 12.6 Stirling's formula from Euler–Maclaurin

Chapter 10 stated the complex Stirling formula (Theorem 10.14) and promised a proof by Euler–Maclaurin summation. Applying the formula to the logarithm of Gauss's product for $\Gamma$ gives it, with an error term that is uniform in any sector avoiding the negative real axis.

**Theorem 12.11 (Complex Stirling formula).** For $\delta  > 0$, uniformly for $|\arg  z| \le  \pi  - \delta$ and $|z| \ge  1$,

$$
\log\Gamma(z) = \left(z - \tfrac12\right)\log z - z + \tfrac12\log 2\pi + O\!\left(\frac{1}{|z|}\right).
$$

*Sketch of proof.* By Gauss's formula (Theorem 10.6),

$$
\log\Gamma(z) = \lim_{n \to \infty}\left(\log n! + z\log n - \sum_{k=0}^{n}\log(z + k)\right).
$$

Apply Theorem 12.7 with $K = 1$ to the sum of $\log (z + x)$ over $x = 0$, 1, …, $n$. The integral of $\log (z + x)$ is elementary; the boundary terms are ½$(\log  z + \log (z + n))$ and $B_{2} /2$ times the difference of the derivatives $1/(z + x)$; and the remainder is an integral of $P_{2} (x)$ against $1/(z + x)^{2}$, which converges absolutely. Combining with Stirling's formula for $\log  n!$ and letting $n \to  \infty$ leaves

$$
\log\Gamma(z) = \left(z - \tfrac12\right)\log z - z + C + \frac{1}{12z} - \frac12\int_0^{\infty}\frac{P_2(x)}{(z + x)^2}\,dx.
$$

For $z$ in the sector, $|z + x|$ is at least a constant times $|z| + x$, so the integral is $O(1/|z|)$. The constant $C$ is found by comparing with the real Stirling formula (Theorem 10.13), which gives $C =$ ½ $\log  2\pi$. $\blacksquare$

Keeping more Euler–Maclaurin terms gives the **Stirling series**,

$$
\log\Gamma(z) \approx \left(z - \tfrac12\right)\log z - z + \tfrac12\log 2\pi + \sum_{k=1}^{K}\frac{B_{2k}}{2k(2k-1)\,z^{2k-1}},
$$

which, like every series in this chapter built from Bernoulli numbers, diverges for each fixed $z$ but is extremely accurate when truncated near its smallest term. With $z = 10$ and $K = 3$ it gives $\log  \Gamma (10) = \log  9!$ correct to about ten digits. This is how values of $\Gamma$ were computed by hand, and how the Riemann–Siegel theta function of Chapter 22 is computed today.

## 12.7 Exercises

12.1 ◦ Verify the integral computed in the proof of Corollary 12.3: the integral of $(x - n)/x^{2}$ over $[n, n + 1]$ equals $\log ((n + 1)/n) - 1/(n + 1)$.

12.2 • Show that $\zeta '(s)$ has the expansion $-1/(s - 1)^{2}  + O(1)$ near $s = 1$, and that $-\zeta '(s)/\zeta (s) = 1/(s - 1) - \gamma  + O(|s - 1|)$.

12.3 • Use Theorem 12.1 to show that for $0 < \sigma  < 1$,

$$
\frac{\sigma}{\sigma - 1} - 1 \;<\; \zeta(\sigma) \;<\; \frac{\sigma}{\sigma - 1}.
$$

(Bound the integral of {$x$} times $x$ to the power $-\sigma  - 1$ by the integral of $x$ to the power $-\sigma  - 1$.) Check the inequalities numerically at $\sigma  = 1/2$.

12.4 ◦ Show that $2\pi /\log  2 \approx  9.0647$, the spacing of the phantom points $s_{k}$.

12.5 • (Averaging partial sums.) For an alternating series with terms of slowly decreasing size, show that the average of two consecutive partial sums has error much smaller than either. Use this to compute $\eta (1/2)$ to six decimal places from 1,000 terms, and deduce $\zeta (1/2)$ from Theorem 12.5.

12.6 • Show that $\eta (s)$ extends to an entire function, using Theorem 12.8 and Theorem 12.5. What are the zeros of $\eta$ on the line $\sigma  = 1$?

12.7 ◦ Compute $B_{2}$, $B_{4}$ and $B_{6}$ from the series for $t/(e^{t}  - 1)$, and the polynomials $B_{3} (x)$ and $B_{4} (x)$ from the recursion.

12.8 • Carry out the proof of Theorem 12.7, starting with the identity that the integral of $f'(x)P_{1} (x)$ over $[n, n + 1]$ equals $(f(n) + f(n + 1))/2$ minus the integral of $f$ over the interval.

12.9 • Use Euler–Maclaurin to show that $1^{k}  + 2^{k}  + \cdots  + m^{k}$ is a polynomial in $m$ of degree $k + 1$, with leading term $m^{k+1} /(k + 1)$. Find the formulas for $k = 2$ and $k = 3$. (This is Faulhaber's problem, which led Bernoulli to his numbers.)

12.10 • Prove Theorem 12.9 in general: show that the finite sum obtained from Theorem 12.8 at $s = -m$ equals the value stated there, by comparing with the polynomial in Exercise 12.9, or by using the generating function of the Bernoulli numbers.

12.11 ◦ Using Theorem 12.9, compute $\zeta (-9)$ and $\zeta (-11)$. Is there a pattern in the signs?

12.12 • Use Theorem 12.8 with $N = 1$ to find all real zeros of $\zeta$ in the interval (−3, 1), and determine the sign of $\zeta$ on each subinterval between them.

12.13 • Show that the Euler–Maclaurin remainder in Theorem 12.8 is at most a constant times $|s(s + 1)\cdots (s + 2K - 1)| N$ to the power $1 - \sigma  - 2K$ divided by $\sigma  + 2K - 1$. Use this to choose $N$ and $K$ to compute $\zeta (2)$ to twenty decimals, as Euler did, and estimate the number of terms needed.

12.14 • Prove the representation in the proof of Theorem 12.10, valid for $\sigma  > 0$ and integer $N \ge  1$.

12.15 • Show that for fixed $\sigma$ in (0, 1) and $|t| \ge  2$, $|\zeta (\sigma  +$ it$)| = O(|t|$ to the power $1 - \sigma$). (Use the formula of Theorem 12.10 with $N = \lfloor |t|\rfloor$.) Chapter 21 improves this using the functional equation.

12.16 \symstar{} Implement Theorem 12.8 with $N = 20$ and $K = 6$, and use it to compute $\zeta (1/2 +$ it) for $t$ from 0 to 30. Locate the first zero of $\zeta$ on the critical line to four decimal places.

12.17 \symstar{} Plot $|\zeta (1 +$ it)| for $t$ up to $10^{4}$. How large does it get, and how does that compare with $\log  t$ and with $\log  \log  t$?

12.18 \symstar{} (History.) Read about Euler's 1732–1736 work on summation, in which he discovered the Euler–Maclaurin formula, and his 1735 computation of $\zeta (2)$ to twenty decimal places. What did the numerical evidence allow him to conjecture before he could prove it?

## 12.8 Notes and further reading

**Continuation of $\zeta$.** Titchmarsh, *The Theory of the Riemann Zeta-Function*, Chapters II and III, gives the integral formula, Euler–Maclaurin continuation and the classical bounds on $\sigma  = 1$. H. M. Edwards, *Riemann's Zeta Function* (1974), Chapter 6, is a careful account of Euler–Maclaurin as a computational method for $\zeta$, with worked examples.

**Euler–Maclaurin summation.** T. M. Apostol, "An elementary view of Euler's summation formula," *American Mathematical Monthly* 106 (1999), is a short and clear derivation. For the history, see the chapter on summation in E. Sandifer, *How Euler Did It* (2007), and the treatment of Euler's computation of $\zeta (2)$ in Dunham's *Euler: The Master of Us All*.

**Bernoulli numbers.** K. Ireland and M. Rosen, *$A$ Classical Introduction to Modern Number Theory* ($2nd$ ed., 1990), Chapter 15, connects Bernoulli numbers with the values of $\zeta$ and with Kummer's work on Fermat's Last Theorem: Kummer's "regular primes" (Appendix $B$) are those that do not divide the numerators of $B_{2}$, $B_{4}$, …, up to the Bernoulli number with index $p - 3$, a remarkable link between the values $\zeta (-1)$, $\zeta (-3)$, … and the failure of unique factorization discussed in §1.2.

**Bounds on the line $\sigma  = 1$.** The bound $O((\log  |t|)$ to the power 2/3) is due to I. M. Vinogradov and N. M. Korobov (1958); see Titchmarsh, Chapter VI. The lower bound of order $\log  \log  |t|$ goes back to Bohr and Landau.

**Looking ahead.** Part $V$ proves the Prime Number Theorem. Chapter 13 gives Chebyshev's elementary bounds for $\theta (x)$ and $\psi (x)$, which show they are of order $x$; Chapter 14 proves that $\zeta$ has no zeros on the line $\sigma  = 1$; and Chapter 15 combines these with Corollary 12.2 in Newman's short proof.

## Computational projects

**$P12.1$ Tuning Euler–Maclaurin.** For $s = 1/2$, $1/2 + 10i$ and $1/2 + 100i$, find the choice of $N$ and $K$ in `zeta` that gives 12 correct digits with the least work. How does the best $N$ grow with $|t|$?

**$P12.2$ The phantom zeros.** Use `eta` with double averaging to evaluate $\eta$ at $1 + 2\pi ik/\log  2$ for $k = 1$, 2, 3, confirming that it vanishes there.



```{=latex}
\part[The Prime Number Theorem]{The Prime Number Theorem\\[2.5em]\parbox{0.8\textwidth}{\normalfont\normalsize\itshape\raggedright Part V proves Gauss's guess. The proof needs exactly three ingredients, one per chapter: an elementary upper bound for the primes (Chapter 13, Chebyshev), the absence of zeros of $\zeta$ on the line $\sigma=1$ (Chapter 14, Hadamard, de la Vallée Poussin and Mertens), and a single contour integral that turns these analytic facts into the asymptotic $\theta(x)\sim x$ (Chapter 15, Newman). The part ends by saying clearly what the theorem leaves open: how large the error is.}}
```


# Chapter 13. Chebyshev's Theorem

Part $V$ proves the Prime Number Theorem. Its three chapters follow the plan of Newman's proof: this chapter shows by elementary means that $\theta (x)$, the sum of $\log  p$ over primes $p \le  x$, is of exact order $x$; Chapter 14 shows that $\zeta$ has no zeros on the line $\sigma  = 1$; and Chapter 15 combines the two with Corollary 12.2 to prove $\theta (x) \sim  x$.

Pafnuty Chebyshev obtained the elementary bounds of this chapter in two memoirs of 1848 and 1852, the first real progress on Gauss's guess. He proved that $\pi (x)$ lies between 0.92 and 1.11 times $x/\log  x$ for large $x$, and that if $\pi (x) \log  x/x$ has a limit, that limit is 1. He also proved Bertrand's postulate. The tools are binomial coefficients and the factorization of factorials, refined here into proofs that fit on a page. The upper bound is the one ingredient of the Prime Number Theorem's proof that the analysis of Chapters 14 and 15 does not supply.

The chapter ends with a survey of explicit inequalities for $\pi (x)$ and the $n$-th prime, the kind of statement that is used whenever a computation needs a guaranteed bound rather than an asymptotic one.

## 13.1 Three counting functions

The primes can be counted plainly, by $\pi (x)$, or with the weight $\log  p$, by $\theta (x)$, or with the weight $\log  p$ on every prime power, by $\psi (x)$. The weighted versions are the natural ones for analysis, and the three are so close that any asymptotic statement about one is a statement about all of them.

Recall the definitions:

$$
\pi(x) = \sum_{p \le x} 1, \qquad \theta(x) = \sum_{p \le x} \log p, \qquad \psi(x) = \sum_{p^k \le x} \log p = \sum_{n \le x} \Lambda(n).
$$

If the density of primes near $t$ is $1/\log  t$, then $\theta (x)$ should be about the integral of $(\log  t)(1/\log  t)$, which is $x$. The weight $\log  p$ exactly cancels the thinning of the primes, which is why $\theta$ and $\psi$ are expected to be asymptotic to $x$ itself.

### $\psi$ and $\theta$

**Proposition 13.1.** For $x \ge  2$,

$$
\psi(x) = \theta(x) + \theta\!\left(x^{1/2}\right) + \theta\!\left(x^{1/3}\right) + \cdots, \qquad 0 \le \psi(x) - \theta(x) = O\!\left(\sqrt{x}\,\log x\right).
$$

*Proof.* $A$ prime power $p^{k}$ is at most $x$ exactly when $p$ is at most the $k$-th root of $x$, so the terms of $\psi$ with exponent $k$ sum to $\theta$ of that root. The sum stops once the root is below 2, after at most $\log _{2}  x$ terms. By Lemma 5.8, $\theta (y) < y \log  4$, so the terms with $k \ge  2$ total at most $\log _{2}  x$ times $\sqrt{x} \log  4$. $\blacksquare$

### $\theta$ and $\pi$

**Proposition 13.2.** For $x \ge  2$ and every $0 < \varepsilon  < 1$,

$$
(1 - \varepsilon)\log x\,\Big(\pi(x) - x^{1-\varepsilon}\Big) \;\le\; \theta(x) \;\le\; \pi(x)\log x.
$$

*Proof.* The upper bound holds because each of the $\pi (x)$ terms $\log  p$ is at most $\log  x$. For the lower bound, keep only the primes $p > x$ to the power $1 - \varepsilon$, each of which has $\log  p \ge  (1 - \varepsilon ) \log  x$; there are at least $\pi (x) - x$ to the power $1 - \varepsilon$ of them. $\blacksquare$

**Theorem 13.3.** The three ratios

$$
\frac{\pi(x)\log x}{x}, \qquad \frac{\theta(x)}{x}, \qquad \frac{\psi(x)}{x}
$$

have the same $\lim  \sup$ and the same $\lim  \inf$ as $x \to  \infty$. In particular the Prime Number Theorem, $\pi (x) \sim  x/\log  x$, is equivalent to $\theta (x) \sim  x$ and to $\psi (x) \sim  x$.

*Proof.* By Proposition 13.1, $\theta (x)/x$ and $\psi (x)/x$ differ by $O((\log  x)/\sqrt{x})$, which tends to 0. By Proposition 13.2, $\theta (x)/x$ is at most $\pi (x) \log  x/x$, and at least $(1 - \varepsilon )$ times that ratio minus $(1 - \varepsilon ) x$ to the power $-\varepsilon  \log  x$, which tends to 0. Since $\varepsilon$ is arbitrary, the $\lim  \sup$ and $\lim  \inf$ agree. $\blacksquare$

From now on we can work with whichever function is most convenient. Chapter 15 proves $\theta (x) \sim  x$; Chapter 19's explicit formula is stated for $\psi$; and the tables of Chapter 3 compare $\pi$ with $\operatorname{li}$.

## 13.2 Chebyshev's identity and the bounds for $\psi$

The logarithm of a factorial is a sum of values of $\psi$. Since $\log  n!$ is known very precisely by Stirling's formula, combinations of factorials, that is, binomial coefficients, give upper and lower bounds for $\psi$ of the right order.

### The identity

**Lemma 13.4 (Chebyshev's identity).** For $x \ge  1$,

$$
\log\lfloor x \rfloor ! = \sum_{n \le x} \log n = \sum_{m \le x} \psi\!\left(\frac{x}{m}\right).
$$

*Proof.* Since $\log  n$ is the sum of $\Lambda (d)$ over the divisors $d$ of $n$ (§11.4),

$$
\sum_{n \le x}\log n = \sum_{n \le x}\sum_{d \mid n}\Lambda(d) = \sum_{d \le x}\Lambda(d)\left\lfloor\frac{x}{d}\right\rfloor = \sum_{d \le x}\Lambda(d)\sum_{m \le x/d} 1 = \sum_{m \le x}\psi\!\left(\frac{x}{m}\right). \qquad \blacksquare
$$

The identity is Legendre's formula for the exponents of primes in $n!$ (Exercise 3.9), with every exponent multiplied by $\log  p$ and summed.

### The alternating combination

Let $T(x)$ denote the sum of $\log  n$ over $n \le  x$. By the weak Stirling formula of §5.5, $T(x) = x \log  x - x + O(\log  x)$. In the combination $T(x) - 2T(x/2)$, the main terms nearly cancel:

$$
T(x) - 2T\!\left(\tfrac{x}{2}\right) = x\log x - x - 2\cdot\tfrac{x}{2}\log\tfrac{x}{2} + x + O(\log x) = x\log 2 + O(\log x).
$$

On the other hand, by Lemma 13.4 applied at $x$ and at $x/2$,

$$
T(x) - 2T\!\left(\tfrac{x}{2}\right) = \psi(x) - \psi\!\left(\tfrac{x}{2}\right) + \psi\!\left(\tfrac{x}{3}\right) - \psi\!\left(\tfrac{x}{4}\right) + \cdots,
$$

because the terms $\psi (x/m)$ with $m$ even appear once with coefficient 1 and once with coefficient −2. This is an alternating sum of decreasing non-negative terms, so it lies between its first partial sum and its second (as in Leibniz's test, Theorem 4.15):

$$
\psi(x) - \psi\!\left(\tfrac{x}{2}\right) \;\le\; x\log 2 + O(\log x) \;\le\; \psi(x).
$$

(In terms of factorials, $T(x) - 2T(x/2)$ is essentially the logarithm of the middle binomial coefficient $C(2n, n)$ with $n = x/2$, which is how Lemma 5.8 and Exercise 5.13 approached the same bounds.)

### The bounds

**Theorem 13.5.** For $x \ge  2$,

$$
x\log 2 - O(\log x) \;\le\; \psi(x) \;\le\; 2x\log 2 + O\!\left((\log x)^2\right).
$$

*Proof.* The lower bound is the right half of the previous display. For the upper bound, apply the left half at $x$, $x/2$, $x/4$, …, down to 2, and add: the left sides telescope to $\psi (x)$, and the right sides sum to at most $x \log  2 (1 + 1/2 + 1/4 + \cdots )$ plus $\log _{2}  x$ error terms of size $O(\log  x)$. $\blacksquare$

Numerically, $\log  2 \approx  0.693$ and $2 \log  2 \approx  1.386$, so Theorem 13.5 confines $\psi (x)/x$ to the interval \[0.69, 1.39\] for large $x$. The truth, by the Prime Number Theorem, is that the ratio tends to 1. The upper bound is the part of this theorem that Chapter 15 needs: Newman's analytic theorem requires that $\theta (x)/x$ be bounded, and analysis alone does not provide that.

## 13.3 Chebyshev's theorem

Combining the bounds for $\psi$ with Theorem 13.3 gives the first proof that $\pi (x)$ has exact order $x/\log  x$. A cleverer combination of factorials, Chebyshev's own, narrows the constants to within 11% of the truth.

**Theorem 13.6 (Chebyshev, 1852).** For every $\varepsilon  > 0$ and all sufficiently large $x$,

$$
(\log 2 - \varepsilon)\,\frac{x}{\log x} \;\le\; \pi(x) \;\le\; (2\log 2 + \varepsilon)\,\frac{x}{\log x}.
$$

*Proof.* By Theorem 13.5, the $\lim  \inf$ of $\psi (x)/x$ is at least $\log  2$ and its $\lim  \sup$ at most $2 \log  2$. By Theorem 13.3, the same holds for $\pi (x) \log  x/x$. $\blacksquare$

This was the state of knowledge for almost half a century: the primes up to $x$ number between about 0.69 and 1.39 times $x/\log  x$. It already rules out many conceivable behaviors, such as $\pi (x) \sim  x/(\log  x)^{2}$ or $\pi (x) \sim  x/\sqrt{\log  x}$, and it is enough for many applications, including Bertrand's postulate (§13.4) and the bound needed in Chapter 15.

### Chebyshev's sharper constants

Chebyshev did better by using a combination of factorials with more terms. Consider

$$
T(x) - T\!\left(\tfrac{x}{2}\right) - T\!\left(\tfrac{x}{3}\right) - T\!\left(\tfrac{x}{5}\right) + T\!\left(\tfrac{x}{30}\right).
$$

By Stirling's formula its main term is A $x$, where

$$
A = \frac{\log 2}{2} + \frac{\log 3}{3} + \frac{\log 5}{5} - \frac{\log 30}{30} = 0.92129\ldots
$$

By Lemma 13.4 it also equals the sum of $c(m)\psi (x/m)$ over $m \ge  1$, where $c(m) = 1 - [2 | m] - [3 | m] - [5 | m] + [30 | m]$ depends only on $m \mathbin{\mathrm{mod}}  30$ and takes only the values 1, 0 and −1, arranged so that the partial sums of $c(m)$ are always 0 or 1. Arguing as in §13.2, the combination lies between $\psi (x) - \psi (x/6)$ and $\psi (x)$. This gives

$$
A\,x - O(\log x) \;\le\; \psi(x) \;\le\; \tfrac65 A\,x + O\!\left((\log x)^2\right), \qquad A = 0.92129, \quad \tfrac65 A = 1.10555.
$$

These are Chebyshev's famous constants. They were improved by Sylvester in 1881, using more elaborate combinations, to 0.95695 and 1.04423, but no combination of this kind can reach 1 on both sides. Proving the limit required a new idea, and that idea was Riemann's.

### Against the data

The ratio $\pi (x) \log  x/x$ is 1.151 at $x = 10^{2}$, 1.132 at $10^{4}$, 1.084 at $10^{6}$ and 1.061 at $10^{8}$ (§3.1). It lies within Chebyshev's interval \[0.921, 1.106\] from $10^{6}$ on, and approaches 1 from above, but so slowly that the data alone could never settle the limit.

![Computed for this book $\cdot  \psi (x)$ by sieving to $10^{6}$, sampled at logarithmically spaced $x$](fig13.pdf){width=95%}

## 13.4 Bertrand's postulate

There is always a prime between $n$ and $2n$. Bertrand conjectured it in 1845 and Chebyshev proved it in 1852 with his sharp constants. In 1932 the nineteen-year-old Paul Erdős found a proof using only the middle binomial coefficient, which is given here in full.

**Theorem 13.7 (Bertrand's postulate).** For every integer $n \ge  1$, there is a prime $p$ with $n < p \le  2n$.

The proof rests on three facts about $C(2n, n)$, the middle binomial coefficient.

**Lemma 13.8.**

1. $C(2n, n) \ge  4^{n} /(2n + 1)$.
2. If $p^{e}$ is the exact power of a prime $p$ dividing $C(2n, n)$, then $p^{e}  \le  2n$. In particular $e \le  1$ if $p > \sqrt{2n}$.
3. If $n \ge  3$ and $2n/3 < p \le  n$, then $p$ does not divide $C(2n, n)$.

*Proof.* $(1) C(2n, n)$ is the largest of the $2n + 1$ terms in the expansion of $(1 + 1)^{2n}  = 4^{n}$. (2) By Legendre's formula, $e$ is the sum over $k \ge  1$ of $\lfloor 2n/p^{k} \rfloor  - 2\lfloor n/p^{k} \rfloor$. Each term is 0 or 1 (since $\lfloor 2y\rfloor  - 2\lfloor y\rfloor$ is always 0 or 1), and the terms vanish once $p^{k}  > 2n$; so $e$ is at most the number of $k$ with $p^{k}  \le  2n$, which gives $p^{e}  \le  2n$. (3) For such $p$, $p^{2}  > 2n$ when $n \ge  3$, so only $k = 1$ contributes, and $\lfloor 2n/p\rfloor  - 2\lfloor n/p\rfloor  = 2 - 2 = 0$. $\blacksquare$

*Proof of Theorem 13.7.* Suppose that for some $n$ there is no prime in $(n, 2n]$. Then every prime dividing $C(2n, n)$ is at most $2n/3$, by part 3 of the lemma. Split the primes $p \le  2n/3$ into those up to $\sqrt{2n}$, each contributing a factor at most $2n$ by part 2, and those above $\sqrt{2n}$, each contributing at most $p$. Using Lemma 5.8 for the product of the latter,

$$
\frac{4^n}{2n + 1} \;\le\; \binom{2n}{n} \;\le\; (2n)^{\sqrt{2n}} \prod_{p \le 2n/3} p \;<\; (2n)^{\sqrt{2n}}\; 4^{2n/3}.
$$

Taking logarithms, this says $n \log  4/3$ is less than $\sqrt{2n} \log (2n) + \log (2n + 1)$, which is false for all $n \ge  468$ (Exercise 13.9; a direct computation confirms 467 as the last failure). So the theorem holds for $n \ge  468$.

For $n < 468$, use Landau's trick: each prime in the list

$$
2,\ 3,\ 5,\ 7,\ 13,\ 23,\ 43,\ 83,\ 163,\ 317,\ 631
$$

is less than twice the one before it. For any $n < 631$, the smallest prime in the list exceeding $n$ is at most $2n$. $\blacksquare$

The combination of a general argument for large $n$ with a finite check for small $n$ is typical of explicit number theory, and the finite check here is small enough to do by hand.

### Beyond Bertrand

The postulate is a statement about gaps: consecutive primes satisfy $p_{n+1}  < 2p_{n}$. Much more is known.

- Ramanujan (1919), in a two-page paper simplifying Chebyshev's argument, showed that $\pi (2x) - \pi (x)$ tends to infinity; there are at least $k$ primes in $(x, 2x]$ once $x$ is beyond a computable bound. The least such bounds are now called Ramanujan primes.
- Nagura (1952) proved that there is a prime between $n$ and $6n/5$ for every $n \ge  25$.
- By the Prime Number Theorem, for every $\varepsilon  > 0$ there is a prime between $n$ and $(1 + \varepsilon )n$ for all large $n$ (Exercise 3.12).
- Whether there is always a prime between $n^{2}$ and $(n + 1)^{2}$ is **Legendre's conjecture**, still open. Even the Riemann Hypothesis does not quite imply it: the gap bound $O(\sqrt{p} \log  p)$ that RH gives (Chapter 20) is just too weak to guarantee a prime in an interval of length about $2\sqrt{x}$.

The mathematician Nathan Fine summed up the 1932 proof in a rhyme that Erdős liked to quote: *Chebyshev said it, and I say it again: there is always a prime between $n$ and $2n$.*

## 13.5 If the limit exists, it is 1

Chebyshev proved in 1850 that $\psi (x)/x$ cannot stay above $1 + \varepsilon$, or below $1 - \varepsilon$, for all large $x$. So if the ratio has a limit at all, the limit is 1. The Prime Number Theorem is therefore exactly the statement that the limit exists, and the remaining two chapters of Part $V$ are devoted to that.

**Theorem 13.9 (Chebyshev, 1850).**

$$
\liminf_{x \to \infty} \frac{\psi(x)}{x} \;\le\; 1 \;\le\; \limsup_{x \to \infty} \frac{\psi(x)}{x}.
$$

The same holds for $\theta (x)/x$ and $\pi (x) \log  x/x$, by Theorem 13.3.

*Proof.* By Mertens' first theorem (Theorem 5.9) together with Exercise 5.15,

$$
\sum_{n \le x}\frac{\Lambda(n)}{n} = \log x + O(1).
$$

By partial summation (Theorem 5.7) with $A(t) = \psi (t)$ and $f(t) = 1/t$,

$$
\sum_{n \le x}\frac{\Lambda(n)}{n} = \frac{\psi(x)}{x} + \int_1^x \frac{\psi(t)}{t^2}\,dt.
$$

The first term on the right is bounded, by Theorem 13.5. Suppose $\psi (t) \ge  (1 + \varepsilon )t$ for all $t \ge  t_{0}$. Then the integral is at least $(1 + \varepsilon ) \log  x$ minus a constant, and the left side would be at least $(1 + \varepsilon ) \log  x - C$, contradicting the estimate $\log  x + O(1)$. So $\psi (t) < (1 + \varepsilon )t$ for arbitrarily large $t$, which gives $\lim  \inf  \le  1$. The argument for $\lim  \sup  \ge  1$ is the same with the inequalities reversed. $\blacksquare$

**Corollary 13.10.** If $\pi (x) \log  x/x$ tends to a limit, that limit is 1. In particular, the best constant $B$ in Legendre's approximation $x/(\log  x - B)$ is $B = 1$, if any constant works.

The second statement is Exercise 13.12; it disposes of Legendre's 1.08366 from Chapter 3. Chebyshev could prove everything about the limit except that it exists, and he could not close that gap with elementary methods. Riemann's paper appeared seven years after Chebyshev's second memoir, and another 37 years passed before Hadamard and de la Vallée Poussin, building on it, showed that the limit does exist.

## 13.6 Explicit bounds

Asymptotic statements such as $\pi (x) \sim  x/\log  x$ say nothing about any particular $x$. Many applications, from Bertrand-type theorems to computer algorithms that need a prime of a given size, require inequalities valid for every $x$ beyond an explicit point. Such bounds combine the analytic theory of later chapters with large computations, and they descend directly from Chebyshev's inequalities.

### Rosser and Schoenfeld

J. Barkley Rosser and Lowell Schoenfeld's 1962 paper "Approximate formulas for some functions of prime numbers" set the standard. Among its results:

$$
\frac{x}{\log x} < \pi(x) \ \ (x \ge 17), \qquad \pi(x) < 1.25506\,\frac{x}{\log x} \ \ (x > 1), \qquad n\log n < p_n \ \ (n \ge 1).
$$

The last inequality, due to Rosser (1939), says the $n$-th prime is always larger than its first-order approximation. Their proofs used the explicit formula of Chapter 19, a zero-free region for $\zeta$, and the numerical verification, available at the time, that the first few thousand zeros of $\zeta$ lie on the critical line.

### Dusart and the modern bounds

Pierre Dusart's work in 1998–2018, using far more extensive verification of the zeros, gave bounds with second-order terms:

$$
\frac{x}{\log x}\left(1 + \frac{1}{\log x}\right) \le \pi(x) \ \ (x \ge 599), \qquad \pi(x) \le \frac{x}{\log x}\left(1 + \frac{1}{\log x} + \frac{2.51}{(\log x)^2}\right) \ \ (x \ge 355{,}991).
$$

The two sides agree to two terms of the asymptotic expansion of $\operatorname{li} (x)$ from Theorem 3.1. Dusart also proved a much stronger Bertrand-type statement: for every $x \ge  396{,}738$ there is a prime between $x$ and $x(1 + 1/(25 \log ^{2} x))$.

| Bound | Valid for | Who |
| --- | --- | --- |
| $\pi (x) \ge  0.92 x/\log  x$ and $\pi (x) \le  1.11 x/\log  x$ | large $x$ | Chebyshev (1852) |
| prime in $(n, 2n]$ | $n \ge  1$ | Chebyshev (1852); Erdős (1932) |
| $\pi (x) > x/\log  x$ | $x \ge  17$ | Rosser and Schoenfeld (1962) |
| $\pi (x) < 1.25506 x/\log  x$ | $x > 1$ | Rosser and Schoenfeld (1962) |
| $p_{n}  > n \log  n$ | $n \ge  1$ | Rosser (1939) |
| prime in $(n, 6n/5]$ | $n \ge  25$ | Nagura (1952) |
| prime in $(x, x(1 + 1/(25 \log ^{2} x))]$ | $x \ge  396{,}738$ | Dusart (2010) |

### Bounds that the data violate eventually

Some inequalities hold for every $x$ ever checked and are nonetheless false. The prime example is $\theta (x) < x$. It holds for all $x$ up to at least $10^{19}$, yet Littlewood's 1914 theorem, proved in Chapter 20, implies that $\theta (x) - x$ changes sign infinitely often, so $\theta (x) > x$ for some enormous $x$. Explicit bounds must therefore be stated with an error term, not as one-sided inequalities extrapolated from data: the lesson of §1.7 and §3.6 once again.

## 13.7 Exercises

13.1 ◦ Compute $\theta (30)$, $\psi (30)$ and $\pi (30) \log  30$, and compare each with 30.

13.2 ◦ Verify Chebyshev's identity (Lemma 13.4) directly for $x = 10$ by computing both sides.

13.3 • Show that $\psi (x)$ is the logarithm of the least common multiple of 1, 2, …, $\lfloor x\rfloor$. Deduce from Theorem 13.5 that $\operatorname{lcm} (1, 2, \ldots , n)$ is at least $2^{n}$ for all large $n$, and from the Prime Number Theorem that its $n$-th root tends to $e$.

13.4 • Prove that $\lfloor 2y\rfloor  - 2\lfloor y\rfloor$ is always 0 or 1, as used in Lemma 13.8.

13.5 • Show that every prime in $(n, 2n]$ divides $C(2n, n)$ exactly once, and deduce $\theta (2n) - \theta (n) \le  2n \log  2$, giving another proof of the upper bound in Theorem 13.5.

13.6 • Compute the coefficients $c(m)$ of §13.3 for $m = 1$, …, 30, and check that their partial sums are always 0 or 1.

13.7 ◦ Verify that the constant A of §13.3 is 0.92129… and that $6A/5 = 1.10555\ldots$.

13.8 • Using Theorem 13.6, show that the $n$-th prime satisfies $c_{1}  n \log  n \le  p_{n}  \le  c_{2}  n \log  n$ for constants $0 < c_{1}  < c_{2}$.

13.9 • Show that $n \log  4/3 > \sqrt{2n} \log (2n) + \log (2n + 1)$ for all $n \ge  468$, completing the proof of Bertrand's postulate. (Check $n = 468$ numerically, then show the difference of the two sides is increasing.)

13.10 ◦ Verify Landau's list in §13.4: each entry is prime and less than twice its predecessor.

13.11 • Use Lemma 13.8 to show that $\pi (2n) - \pi (n) \ge  (n \log  4/3 - \sqrt{2n} \log (2n) - \log (2n + 1))/\log (2n)$. Deduce that the number of primes in $(n, 2n]$ tends to infinity.

13.12 • Prove Corollary 13.10: if $\pi (x) \sim  x/(\log  x - B)$ for some constant $B$, and if the error is small enough that $\pi (x) \log  x/x - 1$ is about $B/\log  x$, show $B = 1$. (Use Theorem 13.9 and the expansion of $\operatorname{li} (x)$.)

13.13 • Show that Theorem 13.9 also follows from Mertens' second theorem (Theorem 5.10), by assuming $\pi (t) \ge  (1 + \varepsilon )t/\log  t$ for all large $t$ and estimating the sum of $1/p$ by partial summation.

13.14 • (Erdős.) Show that for $n \ge  7$, there is a prime between $n$ and $2n$ that is congruent to $1 \mathbin{\mathrm{mod}}  4$, and one congruent to $3 \mathbin{\mathrm{mod}}  4$. (Hint: this is hard by the methods of this chapter; try the statement numerically to $n = 10^{6}$ and read about it in the Notes.)

13.15 ◦ Using Rosser and Schoenfeld's bounds, show that $\pi (1{,}000{,}000)$ lies between 72,382 and 90,844, and compare with the true value 78,498.

13.16 \symstar{} Compute $\psi (x)/x$ and $\theta (x)/x$ for $x$ up to $10^{8}$ and plot both. How often is $\theta (x) < x$ violated in your range? (Never; explain why that proves nothing.)

13.17 \symstar{} Implement Sylvester's improvement of Chebyshev's constants, or find in the literature the combination of factorials he used, and verify his constants 0.95695 and 1.04423.

13.18 \symstar{} (History.) Read about Chebyshev's 1852 memoir "Mémoire sur les nombres premiers" and the reception of his work in Paris. What did Chebyshev conjecture about the sign of $\pi (x) - \operatorname{li} (x)$ and about prime races, and which of those conjectures were later proved or disproved?

## 13.8 Notes and further reading

**Chebyshev.** P. L. Chebyshev, "Sur la fonction qui détermine la totalité des nombres premiers inférieurs à une limite donnée" (1848, published 1852) and "Mémoire sur les nombres premiers" (1852), both in *Journal de Mathématiques Pures et Appliquées* 17. An accessible modern account of both, and of Sylvester's refinements, is in W. Narkiewicz, *The Development of Prime Number Theory* (2000), Chapter 3.

**Erdős and Bertrand's postulate.** P. Erdős, "Beweis eines Satzes von Tschebyschef," *Acta Scientiarum Mathematicarum (Szeged)* 5 (1932). The proof of §13.4 is the version in Aigner and Ziegler's *Proofs from THE BOOK*, Chapter 2. S. Ramanujan, "A proof of Bertrand's postulate," *Journal of the Indian Mathematical Society* 11 (1919), is two pages long and introduced the Ramanujan primes. Results on primes in $(n, 2n]$ in prescribed residue classes, such as Exercise 13.14, go back to Erdős (1935) and Ricci; a modern treatment is M. A. Bennett, G. Martin, K. O'Bryant and A. Rechnitzer, "Explicit bounds for primes in arithmetic progressions," *Illinois Journal of Mathematics* 62 (2018).

**Explicit bounds.** J. B. Rosser and L. Schoenfeld, "Approximate formulas for some functions of prime numbers," *Illinois Journal of Mathematics* 6 (1962), is the classic. P. Dusart, "Explicit estimates of some functions over primes," *Ramanujan Journal* 45 (2018), contains the modern bounds of §13.6.

**Looking ahead.** Chapter 14 proves the deepest single ingredient of the Prime Number Theorem: the zeta function has no zeros on the line $\sigma  = 1$. The proof is a short and surprising argument from the Euler product, built on the inequality $3 + 4 \cos  \varphi  + \cos  2\varphi  \ge  0$.

## Computational projects

**$P13.1$ Chebyshev's identity.** Verify Lemma 13.4 numerically for $x$ up to $10^{5}$, using exact integer logarithms where possible.

**$P13.2$ Ramanujan primes.** The $k$-th Ramanujan prime $R_{k}$ is the least integer with $\pi (x) - \pi (x/2) \ge  k$ for all $x \ge  R_{k}$. Compute $R_{1}$, …, $R_{50}$ and compare $R_{k}$ with the $k$-th prime.


# Chapter 14. The Line $\sigma  = 1$

This chapter proves the deepest single ingredient of the Prime Number Theorem: the zeta function has no zeros on the line $\sigma  = 1$. The proof, due in this form to Mertens (1898), takes half a page and rests on an inequality from high-school trigonometry, applied to the logarithm of the Euler product. It is one of the most elegant arguments in the subject, and also one of the most mysterious: nobody knows how to push it even slightly further into the critical strip.

We first explain why zeros on $\sigma  = 1$ would be fatal for Gauss's guess, then prove that there are none, and then package the result in the form Chapter 15 uses. The chapter ends with zero-free regions, the quantitative refinements that turn the Prime Number Theorem into a theorem with an error term, and with what remains unknown.

## 14.1 Why the line $\sigma  = 1$ matters

A zero of $\zeta$ on the line $\sigma  = 1$ would put a wave of the same size as $x$ into $\psi (x)$, and $\psi (x)/x$ would oscillate forever instead of tending to 1. The absence of such zeros is not just a step in one proof of the Prime Number Theorem; it is equivalent to the theorem.

### The heuristic

The explicit formula sketched in §11.6, proved in Chapter 19, expresses $\psi (x)$ as $x$ minus a sum over the zeros $\rho$ of $\zeta$ of $x$ to the power $\rho$ divided by $\rho$. Write $\rho  = \beta  + i\gamma$. The size of the term for $\rho$ is $x$ to the power $\beta$ divided by $|\rho |$, and it oscillates like $\cos (\gamma  \log  x)$.

If there were a zero $\rho  = 1 + i\gamma$ on the line $\sigma  = 1$, its term would be $x$ to the power $1 + i\gamma$ divided by $\rho$, of size $x/|\rho |$. Together with its conjugate it would contribute an oscillation

$$
-\frac{2x}{|\rho|}\cos(\gamma\log x - \arg\rho)
$$

to $\psi (x)$. Dividing by $x$, $\psi (x)/x$ would contain a term of fixed amplitude $2/|\rho |$ that never dies away, and the ratio could not tend to 1. Zeros with $\beta  < 1$ contribute terms of relative size $x$ to the power $\beta  - 1$, which do tend to zero. So the line $\sigma  = 1$ is precisely the boundary between zeros that the Prime Number Theorem can tolerate and zeros that would destroy it.

### The equivalence

The converse also holds: if $\theta (x) \sim  x$, then $\zeta$ has no zeros on $\sigma  = 1$ (Exercise 14.3). And the implication from "no zeros on $\sigma  = 1$" to "$\theta (x) \sim  x$" is exactly Newman's proof in Chapter 15. So:

> **The Prime Number Theorem is equivalent to the statement that $\zeta (1 +$ it$) \ne  0$ for all real $t$.**

This is the first instance of the principle that drives the second half of this book: statements about the distribution of primes are statements about the location of the zeros of $\zeta$. The Riemann Hypothesis is the far stronger statement that there are no zeros with $\sigma  > 1/2$, and it corresponds to the far stronger error term of §3.6.

## 14.2 Mertens' inequality

The logarithm of the Euler product is a sum of cosines with positive coefficients. A fixed combination of three such sums is therefore non-negative, by an inequality that any student of trigonometry can check. That positivity is the whole engine of the proof.

**Lemma 14.1.** For every real $\varphi$,

$$
3 + 4\cos\varphi + \cos 2\varphi = 2\left(1 + \cos\varphi\right)^2 \;\ge\; 0.
$$

*Proof.* Use $\cos  2\varphi  = 2\cos ^{2} \varphi  - 1$. $\blacksquare$

**Lemma 14.2.** For $\sigma  > 1$ and real $t$,

$$
\left|\zeta(\sigma)^3\,\zeta(\sigma + it)^4\,\zeta(\sigma + 2it)\right| \;\ge\; 1.
$$

*Proof.* By Theorem 11.9, $\log  \zeta (s)$ is the sum of $\Lambda (n)n^{-s} /\log  n$ over $n \ge  2$, with non-negative coefficients $c(n) = \Lambda (n)/\log  n$. The real part of $\log  \zeta (s)$ is $\log  |\zeta (s)|$, and the real part of $n^{-s}$ is $n$ to the power $-\sigma$ times $\cos (t \log  n)$, by §7.1. So

$$
\log\left|\zeta(\sigma)^3\zeta(\sigma+it)^4\zeta(\sigma+2it)\right| = \sum_{n \ge 2} \frac{c(n)}{n^{\sigma}}\Big(3 + 4\cos(t\log n) + \cos(2t\log n)\Big) \;\ge\; 0,
$$

by Lemma 14.1 with $\varphi  = t \log  n$. $\blacksquare$

The numbers 3, 4, 1 are not special. Any non-negative trigonometric polynomial $a_{0}  + a_{1} \cos  \varphi  + a_{2} \cos  2\varphi  + \cdots$ with $a_{1}  > a_{0}$ would serve (Exercise 14.5). What matters is that the coefficient of $\cos  \varphi$ exceeds the constant term, for a reason that becomes clear in the proof.

**Numerically**, the product in Lemma 14.2 is far above 1 near the line $\sigma  = 1$: at $t = 14.1347$ (the height of the first zero of $\zeta$, on the line $\sigma  = 1/2$) it is about 44 at $\sigma  = 1.1$, about $2.4 \times  10^{4}$ at $\sigma  = 1.01$, and about $2.2 \times  10^{7}$ at $\sigma  = 1.001$. The pole of $\zeta (\sigma )^{3}$ dominates.

## 14.3 No zeros on the line $\sigma  = 1$

**Theorem 14.3 (Hadamard; de la Vallée Poussin, 1896).** $\zeta (1 +$ it$) \ne  0$ for every real $t$.

*Proof.* At $t = 0$, $\zeta$ has a pole, so the claim concerns $t \ne  0$. Suppose $\zeta (1 +$ it$) = 0$ for some real $t \ne  0$, a zero of order $m \ge  1$. As $\sigma$ decreases to 1, consider the three factors of Lemma 14.2:

- $\zeta (\sigma )^{3}$ grows like $(\sigma  - 1)^{-3}$, because of the simple pole at $s = 1$ (Corollary 12.2);
- $\zeta (\sigma  +$ it$)^{4}$ shrinks at least like $(\sigma  - 1)^{4m}$, because of the zero of order $m$ at 1 + it;
- $\zeta (\sigma  + 2$it) stays bounded, because $\zeta$ is holomorphic at 1 + 2it, as $2t \ne  0$ and the only pole of $\zeta$ is at $s = 1$.

So the product is $O((\sigma  - 1)^{4m-3} )$, which tends to 0 since $4m \ge  4 > 3$. This contradicts Lemma 14.2, which says the product is at least 1. $\blacksquare$

The proof reveals why $a_{1}  > a_{0}$ is needed. The pole contributes its order, 1, times the constant term 3; the hypothetical zero contributes its order, at least 1, times the coefficient 4 of $\cos  \varphi$. The zero wins precisely because $4 > 3$.

### What the proof does not show

The same argument fails to exclude zeros with $\sigma  < 1$, however close to 1. It uses the limit $\sigma  \to  1$ along the real direction, where the factor $\zeta (\sigma )^{3}$ blows up; at a hypothetical zero $\beta  + i\gamma$ with $\beta  < 1$, the factor $\zeta (\beta )^{3}$ is finite, and no contradiction arises. Section 14.5 shows how a quantitative version of the argument excludes zeros in a thin region shrinking toward $\sigma  = 1$ as $|t|$ grows, but no one has ever shown that $\zeta$ is zero-free on any strip $1 - \delta  < \sigma  < 1$ with $\delta  > 0$.

### The numbers

Theorem 14.3 says $|\zeta (1 +$ it$)| > 0$, but not by how much. For $1 \le  t \le  1{,}000$ the smallest value of $|\zeta (1 +$ it)| on a grid of spacing 0.1 is about 0.313, near $t = 947$. It is known that $|\zeta (1 +$ it)| can be as small as a constant divided by $\log  \log  t$ for infinitely many $t$, so these minima creep toward zero, but extremely slowly, and the reciprocal $1/\zeta (1 +$ it) is $O(\log  t)$ for large $t$ (Exercise 14.8).

### History

Hadamard and de la Vallée Poussin proved Theorem 14.3 independently in 1896 and used it to prove the Prime Number Theorem. Their proofs of the non-vanishing were longer; de la Vallée Poussin's used an inequality of the same kind with different coefficients. Mertens found the 3-4-1 inequality two years later, and it has been the standard proof ever since. Every subsequent improvement in the error term of the Prime Number Theorem has come from making this argument quantitative.

## 14.4 The function $\Phi (s)$

Newman's proof works with a Dirichlet series over primes rather than prime powers, whose partial sums are $\theta (x)$. This section relates it to $\zeta$ and records, in one theorem, everything about it that Chapter 15 needs.

**Definition 14.4.** For $\sigma  > 1$, let

$$
\Phi(s) = \sum_p \frac{\log p}{p^s}.
$$

It is the Dirichlet series of the function that equals $\log  p$ at primes $p$ and 0 elsewhere, so by Theorem 11.11 its Mellin transform form is

$$
\Phi(s) = s\int_1^{\infty} \theta(x)\,x^{-s-1}\,dx \qquad (\sigma > 1).
$$

**Theorem 14.5.** $\Phi (s) - 1/(s - 1)$ extends to a holomorphic function on an open set containing the closed half-plane $\sigma  \ge  1$.

*Proof.* Differentiating the logarithm of the Euler product term by term,

$$
-\frac{\zeta'(s)}{\zeta(s)} = \sum_p \frac{\log p}{p^s - 1} = \Phi(s) + \sum_p \frac{\log p}{p^s\,(p^s - 1)}.
$$

The last sum converges absolutely and locally uniformly for $\sigma  > 1/2$, since its terms are bounded by a constant times $(\log  p)$ times $p$ to the power $-2\sigma$. So it is holomorphic there, and $\Phi (s) = -\zeta '(s)/\zeta (s) -$ (that sum) continues $\Phi$ meromorphically to $\sigma  > 1/2$. Its poles there are the poles of $-\zeta '/\zeta$: a simple pole with residue 1 at $s = 1$ (§11.4), and a pole at each zero of $\zeta$. By Theorem 7.2 and Theorem 14.3, $\zeta$ has no zeros with $\sigma  \ge  1$. The zeros of $\zeta$ are isolated (Theorem 8.13), so every point of the line $\sigma  = 1$ has a neighborhood free of zeros, and the union of these neighborhoods with the half-plane $\sigma  > 1$ is an open set containing $\sigma  \ge  1$ on which $\Phi (s) - 1/(s - 1)$ is holomorphic. $\blacksquare$

### The three inputs to Chapter 15

Newman's proof of the Prime Number Theorem uses exactly three facts, now all proved:

1. **$\theta (x) = O(x)$**, from Chebyshev's bounds (Theorem 13.5 together with Proposition 13.1, or directly from Lemma 5.8).
2. **$\Phi (s) = s \times$ (integral of $\theta (x)x^{-s-1}$)** for $\sigma  > 1$, the Mellin transform above.
3. **$\Phi (s) - 1/(s - 1)$ is holomorphic on a neighborhood of $\sigma  \ge  1$**, Theorem 14.5, which combines the pole of $\zeta$ at $s = 1$ (Chapter 12) with the absence of zeros on $\sigma  = 1$ (this chapter).

The first is arithmetic, the second is bookkeeping, and the third is analysis. Chapter 15 supplies a single theorem from complex analysis that turns these three facts into $\theta (x) \sim  x$.

## 14.5 Zero-free regions

Theorem 14.3 excludes zeros on the line $\sigma  = 1$ but gives no room to spare. A quantitative version of the same argument excludes zeros in a thin region to the left of the line, whose width shrinks as $|t|$ grows. Each improvement in that width improves the error term in the Prime Number Theorem.

**Theorem $14.6 (de$ la Vallée Poussin, 1899).** There is an absolute constant $c > 0$ such that $\zeta (\sigma  +$ it$) \ne  0$ whenever $|t| \ge  2$ and

$$
\sigma \;>\; 1 - \frac{c}{\log|t|}.
$$

*Sketch of proof.* Work with the real part of $-\zeta '/\zeta$ instead of $\log  |\zeta |$. Mertens' inequality, applied to the Dirichlet series of $\Lambda$, gives for $\sigma  > 1$

$$
3\left(-\frac{\zeta'}{\zeta}(\sigma)\right) + 4\operatorname{Re}\left(-\frac{\zeta'}{\zeta}(\sigma + it)\right) + \operatorname{Re}\left(-\frac{\zeta'}{\zeta}(\sigma + 2it)\right) \;\ge\; 0.
$$

The first term is at most $3/(\sigma  - 1) + O(1)$ by the pole at $s = 1$. Using the bounds of Theorem 12.10 and an expansion of $\zeta '/\zeta$ near a zero $\rho  = \beta  + i\gamma$ (which comes from Hadamard's product, Chapter 17), the second term is at most $-4/(\sigma  - \beta ) + O(\log  |t|)$ when $t = \gamma$, and the third is at most $O(\log  |t|)$. Choosing $\sigma  = 1 + \delta /\log  |t|$ with a suitable $\delta$, the inequality forces $1 - \beta$ to be at least $c/\log  |t|$. $\blacksquare$

**What it buys.** De la Vallée Poussin deduced the Prime Number Theorem with an error term:

$$
\pi(x) = \operatorname{li}(x) + O\!\left(x\,e^{-a\sqrt{\log x}}\right) \qquad\text{for some } a > 0.
$$

The error is smaller than $x/(\log  x)^{A}$ for every $A$, but larger than $x$ to the power $1 - \varepsilon$ for every $\varepsilon  > 0$. The width of the zero-free region translates directly into the exponent in the error.

### The state of the art

![Schematic: the region $1 - c/\log  t$ drawn with $c = 0.25$; the true constant is smaller](fig14.pdf){width=95%}

Writing $T$ for $|t|$, the main results are:

| Zero-free region | Error term in $\pi (x) - \operatorname{li} (x)$ | Who |
| --- | --- | --- |
| the line $\sigma  = 1$ | $o(x/\log  x)$ | Hadamard, de la Vallée Poussin (1896) |
| $\sigma  > 1 - c/\log  T$ | $x \exp (-a \sqrt{\log  x})$ | de la Vallée Poussin (1899) |
| $\sigma  > 1 - c (\log  T)^{-2/3}  (\log  \log  T)^{-1/3}$ | $x \exp (-a (\log  x)^{3/5}  (\log  \log  x)^{-1/5} )$ | Vinogradov, Korobov (1958) |
| $\sigma  > 1/2$, the Riemann Hypothesis | $\sqrt{x} \log  x$ | von Koch (1901), conditional |

The Vinogradov–Korobov region, now almost seventy years old, has been improved only in its constants. The gap between it and the Riemann Hypothesis is enormous: no one can prove that $\zeta$ has no zeros with $\sigma  > 0.999$, or with $\sigma  > 1 - \delta$ for any fixed $\delta  > 0$. On the other hand, every zero ever computed, more than twelve trillion of them, has $\sigma$ exactly 1/2.

## 14.6 Exercises

14.1 ◦ Verify Lemma 14.1, and find the values of $\varphi$ for which equality holds.

14.2 ◦ Show that the coefficients $c(n) = \Lambda (n)/\log  n$ in the series for $\log  \zeta (s)$ are non-negative, and compute them for $n \le  12$.

14.3 • (The converse.) Assuming $\theta (x) \sim  x$, show that $\zeta (1 +$ it$) \ne  0$ for $t \ne  0$. (Hint: if $\zeta (1 +$ it$) = 0$, then $\Phi (s)$ has a pole at 1 + it with residue $-m$. Use the Mellin form of $\Phi$ with $\theta (x) = x + o(x)$ to show that ($s - 1 -$ it$)\Phi (s) \to  0$ as $s \to  1 +$ it along $\sigma  > 1$.)

14.4 • Show that the product in Lemma 14.2 can be written as $\exp$ of a sum with non-negative terms, and deduce the stronger statement that it is at least 1 for every $\sigma  > 1$ and every $t$, not just near $\sigma  = 1$.

14.5 • Find a non-negative trigonometric polynomial $a_{0}  + a_{1} \cos  \varphi  + a_{2} \cos  2\varphi  + a_{3} \cos  3\varphi  + a_{4} \cos  4\varphi$ with $a_{1}  > a_{0}$, different from $3 + 4\cos  \varphi  + \cos  2\varphi$, and use it to reprove Theorem 14.3. Which ratio $a_{1} /a_{0}$ is largest possible for polynomials of degree 2? Of degree 4? (Larger ratios give better constants in Theorem 14.6.)

14.6 • Zagier's version of Newman's proof uses $(2\cos (\varphi /2))^{4}  = 6 + 8\cos  \varphi  + 2\cos  2\varphi$. Using it, show that if $\zeta$ had a zero of order $\mu$ at $1 + i\alpha$ and a zero of order $\nu$ at $1 + 2i\alpha$, then $6 - 8\mu  - 2\nu  \ge  0$, so $\mu  = 0$.

14.7 • Why does the proof of Theorem 14.3 fail to show that $\zeta (\beta  +$ it$) \ne  0$ for $\beta$ slightly less than 1? Identify exactly which factor in Lemma 14.2 no longer helps.

14.8 • Show from Lemma 14.2 and Theorem 12.10 that for $\sigma  \ge  1$ and $|t| \ge  2$, $|\zeta (\sigma  +$ it)| is at least a constant times $(\log  |t|)$ to the power −7. (Hint: when $\sigma$ is close to 1, compare $\zeta (\sigma  +$ it) with $\zeta (\sigma ' +$ it) for a slightly larger $\sigma '$, using the bound on $\zeta '$.) This bound, improved to $1/\log  |t|$, is what de la Vallée Poussin's error term needs.

14.9 • Show that the sum over $p$ of $(\log  p)/(p^{s} (p^{s}  - 1))$ converges absolutely and locally uniformly on $\sigma  > 1/2$, as used in Theorem 14.5.

14.10 • Prove the Mellin form of $\Phi$ in §14.4 directly from partial summation.

14.11 • Show that the zeros of $\zeta$ in the half-plane $\sigma  > 1/2$, if any exist off the critical line, cannot accumulate at any point of that half-plane. Why does this not give a zero-free strip?

14.12 \symstar{} Compute the product in Lemma 14.2 at $\sigma  = 1.01$ for $t$ from 0.5 to 100 and plot it on a logarithmic scale. Where is it smallest, and how does that relate to the values of $\zeta (1.01 +$ it) and $\zeta (1.01 + 2$it)?

14.13 \symstar{} Compute the minimum of $|\zeta (1 +$ it)| over $1 \le  t \le  10^{4}$ and compare with $1/\log  \log  t$.

14.14 \symstar{} (History.) Compare Hadamard's and de la Vallée Poussin's 1896 proofs of the non-vanishing of $\zeta$ on $\sigma  = 1$ with Mertens' 1898 proof. Which tools did each use, and why did Mertens' version supplant them?

## 14.7 Notes and further reading

**The 1896 proofs.** J. Hadamard, "Sur la distribution des zéros de la fonction $\zeta (s) et$ ses conséquences arithmétiques," *Bulletin de la Société Mathématique de France* 24 (1896); $C$.-$J$. de la Vallée Poussin, "Recherches analytiques sur la théorie des nombres premiers," *Annales de la Société Scientifique de Bruxelles* 20 (1896). F. Mertens, "Über eine Eigenschaft der Riemannschen $\zeta$-Function," *Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften Wien* 107 (1898), gave the 3-4-1 argument.

**Zero-free regions.** Titchmarsh's *Theory of the Riemann Zeta-Function*, Chapters III and VI, proves de la Vallée Poussin's region and states the Vinogradov–Korobov region with references. Explicit versions, with numerical constants, are used in all explicit bounds of §13.6; see for instance M. J. Mossinghoff and T. S. Trudgian, "Nonnegative trigonometric polynomials and a zero-free region for the Riemann zeta-function," *Journal of Number Theory* 157 (2015), which also connects Exercise 14.5 to modern research.

**Equivalences.** That the Prime Number Theorem is equivalent to non-vanishing on $\sigma  = 1$ is discussed in Ingham's classic *The Distribution of Prime Numbers* (1932), Chapter II, still one of the best short books on the subject.

**Looking ahead.** Chapter 15 proves the Prime Number Theorem. Its new ingredient is a Tauberian theorem: a single contour integral, due to Newman, that converts the analytic statement of Theorem 14.5 into the convergence of an integral involving $\theta (x) - x$, and from that into $\theta (x) \sim  x$.

## Computational projects

**$P14.1$ The 3-4-1 product.** Compute $\log$ of $|\zeta (\sigma )^{3} \zeta (\sigma  +$ it$)^{4} \zeta (\sigma  + 2$it)| on a grid with $1 < \sigma  \le  1.2$ and $1 \le  t \le  50$ and display it as a heat map. Where is it smallest?

**$P14.2 \zeta$ on the line $\sigma  = 1$.** Compute the minimum and maximum of $|\zeta (1 +$ it)| for $1 \le  t \le  10^{4}$, and compare with $1/\log  \log  t$ and $\log  \log  t$.


# Chapter 15. The Prime Number Theorem

This chapter proves Gauss's guess. All the ingredients are in place: Chebyshev's bound $\theta (x) = O(x)$ from Chapter 13, the Mellin form of $\Phi (s)$ from Chapter 14, and the theorem that $\Phi (s) - 1/(s - 1)$ is holomorphic on a neighborhood of the closed half-plane $\sigma  \ge  1$, which combines the pole of $\zeta$ (Chapter 12) with the absence of zeros on $\sigma  = 1$ (Chapter 14). What remains is a bridge from that analytic statement back to $\theta (x)$ itself, and Donald Newman found in 1980 a bridge that consists of one contour integral.

The argument below follows Don Zagier's exposition, "Newman's short proof of the Prime Number Theorem" (1997), which reduced the proof to a few pages using only Cauchy's integral formula. After the proof we draw the first consequences, sketch how the same method gives Dirichlet's theorem in its quantitative form, and say clearly what the theorem leaves open. The theorem gives no rate of convergence, and the size of the error is the subject of Part VI.

## 15.1 Tauberian theorems

If the terms of a series are known, its generating function is known. The converse direction, from analytic information about the generating function back to the behavior of the terms, is harder and needs an extra hypothesis. Theorems of this kind are called **Tauberian**, after Alfred Tauber, who proved the first one in 1897.

The naive hope fails. Abel's theorem says that if $\sum  a_{n}$ converges to $A$, then the power series $\sum  a_{n} x^{n}$ tends to A as $x \to  1^{-}$. The converse is false: for $a_{n}  = (-1)^{n}$, the power series is $1/(1 + x)$, which tends to 1/2, but the series $1 - 1 + 1 - \cdots$ diverges. Tauber showed that the converse holds under the extra hypothesis that $n a_{n}  \to  0$. Later Tauberian theorems, by Hardy, Littlewood, Wiener and Ikehara, weakened the hypothesis and strengthened the conclusion.

### The integral version

Newman's theorem is about integrals. For a function $f$ on \[0, ∞), its **Laplace transform** is

$$
g(z) = \int_0^{\infty} f(t)\,e^{-zt}\,dt,
$$

which converges for $\operatorname{Re}  z > 0$ if $f$ is bounded. If the integral of $f$ over \[0, ∞) converges, then $g(z)$ tends to that integral as $z \to  0^{+}$ (Exercise 15.1). The Tauberian question is the reverse.

**$A$ counterexample shows what is needed.** Take $f(t) = \sin  t$, which is bounded. Its Laplace transform is $g(z) = 1/(1 + z^{2} )$ for $\operatorname{Re}  z > 0$, and $g(0) = 1$. Yet the integral of $\sin  t$ over $[0, T]$ is $1 - \cos  T$, which oscillates and has no limit. The obstruction is visible in $g$: it has poles at $z = \pm i$, on the boundary line $\operatorname{Re}  z = 0$. A function whose Laplace transform extends holomorphically across the whole line $\operatorname{Re}  z = 0$ cannot oscillate in this way.

This is precisely the situation for primes. A zero of $\zeta$ at $1 + i\gamma$ would make the corresponding function have a pole at $z = i\gamma$ on the boundary line, and $\theta (x)/x$ would oscillate like the sine. Theorem 14.5 says there are no such poles, and Newman's theorem says that in their absence the integral converges.

## 15.2 Newman's analytic theorem

**Theorem 15.1 (Newman, 1980).** Let $f$ be bounded and locally integrable on \[0, ∞), and suppose that its Laplace transform

$$
g(z) = \int_0^{\infty} f(t)\,e^{-zt}\,dt \qquad (\operatorname{Re} z > 0)
$$

extends to a holomorphic function on an open set containing the closed half-plane $\operatorname{Re}  z \ge  0$. Then the integral of $f$ over \[0, ∞) converges, and equals $g(0)$.

*Proof.* Let $B$ be a bound for $|f|$. For $T > 0$, let

$$
g_T(z) = \int_0^{T} f(t)\,e^{-zt}\,dt,
$$

an entire function of $z$ (Theorem 8.12). We must show that $g_{T} (0)$, the integral of $f$ over $[0, T]$, tends to $g(0)$ as $T \to  \infty$.

Fix a large R. Since $g$ is holomorphic on a neighborhood of the closed half-plane, and the segment of the imaginary axis between −iR and iR is compact, there is $\delta  = \delta (R) > 0$ such that $g$ is holomorphic on a neighborhood of the region

$$
D = \{\, z : |z| \le R,\ \operatorname{Re} z \ge -\delta \,\}.
$$

![Schematic of the region $D$ and the three pieces of the estimate in Theorem 15.1](fig15.pdf){width=95%}

Let $C$ be the boundary of $D$, traversed counterclockwise. Newman's idea is to apply Cauchy's integral formula at $z = 0$ not to $g - g_{T}$ alone, but to it multiplied by a cleverly chosen kernel:

$$
g(0) - g_T(0) = \frac{1}{2\pi i}\oint_C \big(g(z) - g_T(z)\big)\, e^{zT}\left(1 + \frac{z^2}{R^2}\right)\frac{dz}{z}.
$$

This holds because the factor $\exp$(zT$)(1 + z^{2} /R^{2}$) equals 1 at $z = 0$, and the only singularity of the integrand inside $C$ is the simple pole from $1/z$.

**The right half of the contour.** Let $C_{+}$ be the part of $C$ in $\operatorname{Re}  z > 0$, the semicircle $|z| =$ R. There, with $x = \operatorname{Re}  z > 0$,

$$
\big|g(z) - g_T(z)\big| = \left|\int_T^{\infty} f(t)\,e^{-zt}\,dt\right| \le B\int_T^{\infty} e^{-xt}\,dt = \frac{B\,e^{-xT}}{x}.
$$

On the circle $|z| = R$ we have $\bar{z}  = R^{2} /z$, so

$$
\left|e^{zT}\left(1 + \frac{z^2}{R^2}\right)\frac{1}{z}\right| = e^{xT}\left|\frac{1}{z} + \frac{z}{R^2}\right| = e^{xT}\,\frac{|\bar z + z|}{R^2} = e^{xT}\,\frac{2x}{R^2}.
$$

The factors $\exp$(xT) and $x$ cancel exactly, and the integrand on $C_{+}$ is at most $2B/R^{2}$. Since $C_{+}$ has length $\pi R$, its contribution is at most $(1/2\pi ) \cdot  \pi R \cdot  2B/R^{2}  = B/R$.

**The left half: the part with $g_{T}$.** Let $C_{-}$ be the part of $C$ in $\operatorname{Re}  z < 0$. Since $g_{T}$ is entire, its integral over $C_{-}$ may be replaced by the integral over the left semicircle $C_{-} ' =$ {$|z| = R$, $\operatorname{Re}  z < 0$}. There, with $x = \operatorname{Re}  z < 0$,

$$
|g_T(z)| = \left|\int_0^{T} f(t)\,e^{-zt}\,dt\right| \le B\int_{-\infty}^{T} e^{-xt}\,dt = \frac{B\,e^{-xT}}{|x|},
$$

and the same kernel computation shows this piece also contributes at most $B/R$.

**The left half: the part with $g$.** The remaining piece is the integral over $C_{-}$ of $g(z)\exp$(zT$)(1 + z^{2} /R^{2} )/z$. Here $g$ and the kernel without $\exp$(zT) are bounded on $C_{-}$ independently of $T$, and $\exp$(zT$) \to  0$ as $T \to  \infty$ at every point with $\operatorname{Re}  z < 0$, while staying bounded by 1. By dominated convergence, this piece tends to 0 as $T \to  \infty$.

**Conclusion.** Combining the three pieces,

$$
\limsup_{T \to \infty}\big|g(0) - g_T(0)\big| \le \frac{2B}{R}.
$$

Since $R$ was arbitrary, $g_{T} (0) \to  g(0)$. $\blacksquare$

### Why the kernel works

Without the factor $1 + z^{2} /R^{2}$, the estimate on $C_{+}$ would involve $\exp$(xT$) \cdot  |g - g_{T} |/|z|$, which near the imaginary axis $(x \to  0)$ is of size $B/$(xR), unbounded as $x \to  0$. The factor $1 + z^{2} /R^{2}$ vanishes at $z = \pm$iR, the two points where $C_{+}$ meets the imaginary axis, and on the whole circle it supplies exactly the factor $2x/R$ that cancels the $1/x$. It is a small piece of complex-analytic engineering that replaced pages of estimates in the earlier proofs.

## 15.3 The proof of the Prime Number Theorem

**Theorem 15.2 (Prime Number Theorem).**

$$
\theta(x) \sim x, \qquad \psi(x) \sim x, \qquad \pi(x) \sim \frac{x}{\log x} \sim \operatorname{li}(x).
$$

The proof has three steps.

### Step 1: an integral converges

**Lemma 15.3.** The improper integral

$$
\int_1^{\infty} \frac{\theta(x) - x}{x^2}\,dx
$$

converges.

*Proof.* Substitute $x = e^{t}$ and apply Theorem 15.1 to

$$
f(t) = \theta(e^t)\,e^{-t} - 1, \qquad t \ge 0.
$$

This $f$ is locally integrable, and bounded because $\theta (x) = O(x)$ (Theorem 13.5 and Proposition 13.1). Its Laplace transform, for $\operatorname{Re}  z > 0$, is computed from the Mellin form of $\Phi$ in §14.4, rewritten with $x = e^{t}$ as $\Phi (s) = s$ times the integral of $e^{-st} \theta (e^{t} )$ over $t \ge  0$:

$$
g(z) = \int_0^{\infty}\left(\theta(e^t)e^{-t} - 1\right)e^{-zt}\,dt = \frac{\Phi(z+1)}{z+1} - \frac{1}{z}.
$$

By Theorem 14.5, $\Phi (z + 1) = 1/z + h(z)$ with $h$ holomorphic on a neighborhood of $\operatorname{Re}  z \ge  0$. Then

$$
g(z) = \frac{1/z + h(z)}{z + 1} - \frac1z = \frac{h(z) - 1}{z + 1},
$$

which is holomorphic on a neighborhood of $\operatorname{Re}  z \ge  0$, since $z + 1 \ne  0$ there. By Theorem 15.1, the integral of $f$ over \[0, ∞) converges. Changing variables back with $x = e^{t}$, $dt = dx/x$, that integral is exactly the one in the lemma. $\blacksquare$

### Step 2: $\theta (x) \sim  x$

**Lemma 15.4.** $\theta (x)/x \to  1$.

*Proof.* Suppose, for some $\lambda  > 1$, that $\theta (x) \ge  \lambda x$ for arbitrarily large $x$. Since $\theta$ is increasing, for such $x$ and all $t$ in $[x, \lambda x]$ we have $\theta (t) \ge  \theta (x) \ge  \lambda x$, so

$$
\int_x^{\lambda x}\frac{\theta(t) - t}{t^2}\,dt \;\ge\; \int_x^{\lambda x}\frac{\lambda x - t}{t^2}\,dt = \int_1^{\lambda}\frac{\lambda - u}{u^2}\,du,
$$

after substituting $t = xu$. The right side is a positive number independent of $x$. But by Lemma 15.3 the integrals of $(\theta (t) - t)/t^{2}$ over $[x, \lambda x]$ must tend to 0 as $x \to  \infty$, by the Cauchy criterion. This contradiction shows $\theta (x) < \lambda x$ for all large $x$.

Similarly, if $\theta (x) \le  \lambda x$ for some $\lambda  < 1$ and arbitrarily large $x$, then for $t$ in $[\lambda x, x]$,

$$
\int_{\lambda x}^{x}\frac{\theta(t) - t}{t^2}\,dt \;\le\; \int_{\lambda x}^{x}\frac{\lambda x - t}{t^2}\,dt = \int_{\lambda}^{1}\frac{\lambda - u}{u^2}\,du < 0,
$$

again a fixed nonzero number, and the same contradiction follows. Since $\lambda  > 1$ and $\lambda  < 1$ were arbitrary, $\theta (x)/x \to  1$. $\blacksquare$

The monotonicity of $\theta$ is essential here. It is the Tauberian condition of this proof: an increasing function cannot oscillate on short scales, so convergence of the averaged integral forces convergence of $\theta (x)/x$ itself.

### Step 3: the other forms

By Theorem 13.3, $\theta (x) \sim  x$ implies $\psi (x) \sim  x$ and $\pi (x) \sim  x/\log  x$. By Theorem 3.1, $\operatorname{li} (x) \sim  x/\log  x$. This completes the proof of Theorem 15.2. $\blacksquare$

### Looking back

The proof used, in order: unique factorization (through the Euler product), Chebyshev's elementary bound, the continuation of $\zeta$ across $\sigma  = 1$ by the integral formula, the inequality $3 + 4 \cos  \varphi  + \cos  2\varphi  \ge  0$, Cauchy's integral formula, and the monotonicity of $\theta$. A conjecture made by a fifteen-year-old in 1792, resisted by Legendre, Dirichlet and Chebyshev, and opened up by Riemann's eight pages in 1859, was proved by Hadamard and de la Vallée Poussin in 1896. In Newman's form it fits in this chapter.

## 15.4 Consequences

The Prime Number Theorem settles several statements that earlier chapters could only conjecture or reduce to it.

**The $n$-th prime.** $p_{n}  \sim  n \log  n$ (Exercise 3.11). For instance, the billionth prime is 22,801,763,489, and $n \log  n \approx  2.07 \times  10^{10}$; the ratio is 1.10, approaching 1 slowly.

**Bertrand-type statements.** For every $\varepsilon  > 0$, there is a prime between $x$ and $(1 + \varepsilon )x$ for all sufficiently large $x$, because $\pi ((1 + \varepsilon )x) - \pi (x)$ is asymptotic to $\varepsilon x/\log  x$, which tends to infinity (Exercise 3.12).

**Mertens' first theorem, with a limit.** Partial summation from $\theta (x) = x + o(x)$ shows that the sum of $(\log  p)/p$ over $p \le  x$ minus $\log  x$ tends to a limit, namely

$$
\lim_{x \to \infty}\left(\sum_{p \le x}\frac{\log p}{p} - \log x\right) = -\gamma - \sum_p \frac{\log p}{p(p-1)} = -1.33258\ldots,
$$

confirming the value seen in the table of §5.6 (Exercise 15.6).

**The density of primes is exactly $1/\log  x$.** Combined with Chapter 2, the Prime Number Theorem shows that the naive sieve heuristic overestimates the primes by the factor $2e^{-\gamma }  \approx  1.123$, as claimed in §2.5 and §6.2, and that the Buchstab function satisfies $\omega (u) = 1/u$ on \[1, 2\] (Theorem 6.2).

**Probabilistic statements.** $A$ random integer up to $x$ is prime with probability asymptotic to $1/\log  x$. A random integer up to $x$ has a prime factor larger than $\sqrt{x}$ with probability tending to $\log  2 \approx  0.69$ (Exercise 5.16, now with the Prime Number Theorem replacing Mertens).

**What it does not give.** The proof provides no rate of convergence. It says that $\pi (x)/\operatorname{li} (x) \to  1$ but not how fast, and it says nothing about the sign of $\pi (x) - \operatorname{li} (x)$, nor about primes in intervals $[x, x + h]$ with $h$ much smaller than $x$.

## 15.5 After the proof

### Other proofs

The Prime Number Theorem has been proved in several genuinely different ways, each illuminating a different aspect.

- **Contour integration (Hadamard, de la Vallée Poussin, 1896).** Apply Perron's formula (§11.6) to $-\zeta '/\zeta$, shift the contour to the left of $\sigma  = 1$ into a zero-free region, and estimate the integrals along the new contour using bounds like Theorem 12.10. This route is longer but gives an error term (§14.5), and it is the route Chapter 19 follows to the explicit formula.
- **Wiener and Ikehara (1931).** Norbert Wiener's Tauberian theory, developed for harmonic analysis, gives a theorem in which the hypothesis is only that $-\zeta '/\zeta  - 1/(s - 1)$ extends *continuously* to $\sigma  \ge  1$. Shikao Ikehara, Wiener's student, specialized it to the Prime Number Theorem. Newman's theorem is a holomorphic simplification of the same idea.
- **The elementary proof (Selberg and Erdős, 1948–49).** Atle Selberg found the identity

  $$
\sum_{p \le x}(\log p)^2 + \sum_{pq \le x}\log p\,\log q = 2x\log x + O(x),
$$

  proved with sieve-like elementary methods, and with it, together with Erdős, a proof using no complex analysis at all. Hardy had said in 1921 that he doubted such a proof could exist. The episode ended in a bitter priority dispute between the two (see the Notes), and Selberg received the Fields Medal in 1950. The elementary proof is longer and gives no insight into the zeros, which is why this book takes the analytic road. Appendix I outlines it.

### Primes in arithmetic progressions

Chapter 1 promised a sketch, given here (Appendix $C$ has the complete proof), of how the methods of this book give Dirichlet's theorem in quantitative form: for coprime a and $q$, the number of primes $p \le  x$ with $p \equiv  a \pmod{q}$ is asymptotic to $(1/\varphi (q)) \cdot  x/\log  x$.

1. **Characters.** $A$ *Dirichlet character* $\mathbin{\mathrm{mod}}  q$ is a completely multiplicative function $\chi$, periodic with period $q$ and zero on integers sharing a factor with $q$. There are exactly $\varphi (q)$ of them, and they satisfy an orthogonality relation: the average of $\bar{\chi} (a)\chi (n)$ over all characters $\chi$ is $1/\varphi (q)$ times the indicator that $n \equiv  a \pmod{q}$, for $n$ coprime to $q$. The character $\chi _{4}$ of §11.1 is the nontrivial character $\mathbin{\mathrm{mod}}  4$.
2. **$L$-functions.** Each $\chi$ has an $L$-function, the sum of $\chi (n)n^{-s}$, with an Euler product. By orthogonality, the sum of $\log  p$ over primes $p \equiv  a \pmod{q}$ has Dirichlet series equal to $(1/\varphi (q))$ times a combination of the functions $-L'/L(s, \chi )$.
3. **Poles and zeros.** For the trivial character, $L(s, \chi _{0} )$ is $\zeta (s)$ times finitely many Euler factors, with a pole at $s = 1$. For every other character, $L(s, \chi )$ is entire. The key fact is that **$L(1 +$ it, $\chi ) \ne  0$ for every nontrivial $\chi$ and every real $t$**. For $t \ne  0$, or for complex-valued $\chi$, a version of the 3-4-1 argument works. For real $\chi$ and $t = 0$, the statement $L(1, \chi ) \ne  0$ is genuinely harder, and Dirichlet's proof of it, through the class number formula for quadratic forms, was the deepest part of his 1837 memoir.
4. **Newman's theorem.** With these facts, the Dirichlet series in step 2 has a single pole on $\sigma  \ge  1$, at $s = 1$ with residue $1/\varphi (q)$, and the argument of §15.3 goes through word for word.

The proof of $L(1, \chi ) \ne  0$ for real characters is given in every text on analytic number theory; Apostol's *Introduction*, Chapter 6, gives an elementary version.

### What is still missing

The Prime Number Theorem answers the first-order question of Chapter 3. It does not answer the question that §3.6 identified as the real one: **how large is $\pi (x) - \operatorname{li} (x)$?** Answering it requires knowing where the zeros of $\zeta$ are, not merely that none lie on $\sigma  = 1$. Part VI turns to that question. Chapter 16 develops Poisson summation and Jacobi's theta function; Chapter 17 uses them to prove Riemann's functional equation, which locates the trivial zeros and confines the others to the critical strip; and Chapters 18 to 20 state the Riemann Hypothesis and explain its meaning for primes.

## 15.6 Exercises

15.1 ◦ (Abel's direction.) Show that if $f$ is bounded and the integral of $f$ over \[0, ∞) converges to $I$, then its Laplace transform $g(z)$ tends to I as $z \to  0$ through positive reals.

15.2 ◦ Compute the Laplace transforms of $f(t) = 1$, $f(t) = e^{-t}$, $f(t) = \cos  t$ and $f(t) = \sin  t$. For which does Theorem 15.1 apply, and is its conclusion true?

15.3 • Show that the hypothesis "$f$ bounded" in Theorem 15.1 cannot simply be dropped: find an unbounded $f$ whose Laplace transform is entire but whose integral over \[0, ∞) diverges. (Try $f(t) = e^{t}  \sin (e^{t} )$.)

15.4 • Verify the computation of $g(z)$ in the proof of Lemma 15.3, starting from the Mellin form of $\Phi$.

15.5 • Show that Lemma 15.3, without Step 2, already implies that $\theta (x)/x$ cannot stay above $1 + \varepsilon$ or below $1 - \varepsilon$ on any long interval $[x, \lambda x]$ with $x$ large. Compare with Theorem 13.9.

15.6 • Use $\theta (x) \sim  x$ and partial summation to show that the sum of $(\log  p)/p$ over $p \le  x$, minus $\log  x$, tends to the limit stated in §15.4.

15.7 • Deduce from the Prime Number Theorem that the sum of $1/p$ over $p \le  x$ is $\log  \log  x + M + o(1)$, and that this is consistent with Theorem 5.10. Which result is stronger?

15.8 • Show that the Prime Number Theorem implies $M(x)/x \to  0$, where $M(x)$ is the sum of $\mu (n)$ over $n \le  x$. (The converse also holds; both are equivalent to the absence of zeros on $\sigma  = 1$, applied to $1/\zeta$.) Sketch a proof of $M(x) = o(x)$ by applying Theorem 15.1 to the function $M(e^{t} )e^{-t}$.

15.9 • Use the Prime Number Theorem to show that the number of integers up to $x$ with exactly two prime factors, counted with multiplicity, is asymptotic to $x \log  \log  x/\log  x$.

15.10 • Show that for every $\varepsilon  > 0$, every sufficiently large $x$ has a prime in $(x, x + \varepsilon x]$, and deduce that the ratio of consecutive primes $p_{n+1} /p_{n}$ tends to 1.

15.11 • Show that the set of ratios $p/q$ of primes is dense in the positive reals.

15.12 • Let $\chi _{4}$ be the character $\mathbin{\mathrm{mod}}  4$, and note that $\chi _{4} ^{2}$ is the principal character $\mathbin{\mathrm{mod}}  4$, whose $L$-function is $(1 - 2^{-s} )\zeta (s)$. Adapt Lemma 14.2 to show that the product of $\zeta (\sigma )^{3}$, $L(\sigma  +$ it, $\chi _{4} )^{4}$ and $L(\sigma  + 2$it, $\chi _{4} ^{2}$) has modulus at least 1 for $\sigma  > 1$, and deduce that $L(1 +$ it, $\chi _{4} ) \ne  0$ for $t \ne  0$. Together with $L(1, \chi _{4} ) = \pi /4$ (Exercise 11.3), deduce that the primes are asymptotically equally split between the classes 1 and $3 \mathbin{\mathrm{mod}}  4$.

15.13 \symstar{} Compute $\theta (x)/x$ for $x$ up to $10^{9}$ and plot it. Estimate, from the plot, how large $x$ must be for $|\theta (x)/x - 1| < 10^{-3}$. Compare with the error bound of de la Vallée Poussin.

15.14 \symstar{} (History.) Read J. Korevaar, "On Newman's quick way to the prime number theorem," *Mathematical Intelligencer* 4 (1982), and D. Zagier's 1997 *Monthly* article. Summarize what Newman's simplification removed from the classical proofs.

15.15 \symstar{} (History.) Read an account of the Erdős–Selberg dispute of 1948–49 (for instance in D. Goldfeld's "The elementary proof of the prime number theorem: an historical perspective"). What did each mathematician contribute, and why did the episode become so bitter?

## 15.7 Notes and further reading

**Newman's proof.** D. J. Newman, "Simple analytic proof of the prime number theorem," *American Mathematical Monthly* 87 (1980). D. Zagier, "Newman's short proof of the prime number theorem," *American Mathematical Monthly* 104 (1997), is the version followed here and is four pages long. J. Korevaar, *Tauberian Theory: A Century of Developments* (2004), places Newman's theorem in the history of Tauberian theorems.

**Classical proofs.** A. E. Ingham, *The Distribution of Prime Numbers* (1932), proves the Prime Number Theorem by the Wiener–Ikehara method and gives the classical error terms. H. Davenport, *Multiplicative Number Theory* ($3rd$ ed., revised by H. L. Montgomery, 2000), proves both the Prime Number Theorem and its version for arithmetic progressions by contour integration, with the Siegel–Walfisz theorem for uniformity in $q$.

**The elementary proof.** A. Selberg, "An elementary proof of the prime-number theorem," *Annals of Mathematics* 50 (1949); P. Erdős, "On a new method in elementary number theory which leads to an elementary proof of the prime number theorem," *Proceedings of the National Academy of Sciences* 35 (1949). The history of the dispute is told in D. Goldfeld's essay cited in Exercise 15.15.

**Primes in progressions.** H. Davenport's book, Chapters 1–4 and 20–22, and T. M. Apostol's *Introduction to Analytic Number Theory*, Chapter 7, prove Dirichlet's theorem at two levels of sophistication.

**Looking ahead.** Part VI begins with Chapter 16, which develops the Fourier analysis needed for Riemann's functional equation: the Poisson summation formula, and Jacobi's identity for the theta function, which expresses a hidden symmetry of the integers under $x \mapsto  1/x$.

## Computational projects

**$P15.1$ Watching Lemma 15.3.** Compute the integral of $(\theta (t) - t)/t^{2}$ from 1 to $X$ for $X$ up to $10^{8}$, and plot it against $\log$ X. It converges, slowly; estimate the limit.

**$P15.2 \theta (x)/x$.** Plot $\theta (x)/x$ for $x$ up to $10^{8}$, and find the largest $x$ in this range with $|\theta (x)/x - 1| > 10^{-3}$.



```{=latex}
\part[The Riemann Hypothesis]{The Riemann Hypothesis\\[2.5em]\parbox{0.8\textwidth}{\normalfont\normalsize\itshape\raggedright The size of the error in the Prime Number Theorem is controlled by the location of the zeros of $\zeta$, and Part VI explains how. Chapters 16 and 17 prove Riemann's functional equation, which confines the interesting zeros to the critical strip. Chapter 18 states the Riemann Hypothesis and surveys the evidence. Chapters 19 and 20 show, through the explicit formula, exactly what the zeros say about the primes. Chapters 21 and 22 count the zeros, compute them, and use them to rebuild the primes, returning the book to the question it began with.}}
```


# Chapter 16. Poisson Summation and the Theta Function

Riemann's first proof of the functional equation rests on a fact about the integers that has nothing obvious to do with primes: summing a function over all integers gives the same result as summing its Fourier transform over all integers. Applied to the Gaussian, this Poisson summation formula yields Jacobi's identity for the theta function, a symmetry under $x \mapsto  1/x$ that Chapter 17 transfers to $\zeta$ as the symmetry $s \mapsto  1 - s$.

This chapter develops just enough Fourier analysis for that purpose. Along the way it gives the cleanest proof of Euler's formula for $\zeta (2k)$, promised since Chapter 5, and it ends by explaining why the theta function is the first example of a modular form, the objects at the center of modern number theory.

## 16.1 Fourier series

A periodic function can be written as a sum of complex exponentials, with coefficients computed by integration. Applied to the periodic Bernoulli functions of Chapter 12, this gives every value $\zeta (2k)$ at once.

### Coefficients and convergence

Let $f$ be integrable on \[0, 1\] and extended to have period 1. Its **Fourier coefficients** are

$$
c_m = \int_0^1 f(x)\,e^{-2\pi i m x}\,dx, \qquad m \in \mathbb{Z}.
$$

**Theorem 16.1.** If $f$ is continuous and periodic and the sum of $|c_{m} |$ over all $m$ converges, then for every $x$,

$$
f(x) = \sum_{m=-\infty}^{\infty} c_m\,e^{2\pi i m x}.
$$

The condition holds, for example, when $f$ is continuously differentiable, or when $f$ is continuous and piecewise continuously differentiable.

The proof (in any text on Fourier analysis; see the Notes) shows that the averages of the partial sums converge to $f$, and absolute convergence then forces the partial sums themselves to converge. Fourier series converge less obligingly than power series: Kolmogorov found in 1926 an integrable function whose Fourier series diverges everywhere, and du Bois-Reymond in 1873 a continuous function whose Fourier series diverges at a point. Smoothness is what makes them behave.

### The Bernoulli functions and $\zeta (2k)$

Recall the periodic Bernoulli functions $P_{k} (x) = B_{k}$({$x$}) of §12.3. For $k \ge  2$ they are continuous and piecewise smooth, and their coefficients are computed by integrating by parts $k$ times, using $B_{k} ' =$ kB$_{k-1}$ and the fact that each $B_{k}$ has integral 0 over \[0, 1\]:

$$
\int_0^1 P_k(x)\,e^{-2\pi i m x}\,dx = -\frac{k!}{(2\pi i m)^k} \quad (m \ne 0), \qquad \int_0^1 P_k(x)\,dx = 0.
$$

By Theorem 16.1, for $k \ge  2$,

$$
P_k(x) = -\frac{k!}{(2\pi i)^k}\sum_{m \ne 0}\frac{e^{2\pi i m x}}{m^k}.
$$

Set $x = 0$ and $k = 2j$. Then $P_{2j} (0) = B_{2j}$, and the terms for $m$ and $-m$ are equal, so the sum is $2\zeta (2j)$. Rearranging:

**Theorem 16.2 (Euler, 1735).** For every integer $j \ge  1$,

$$
\zeta(2j) = \frac{(-1)^{j+1}\,B_{2j}\,(2\pi)^{2j}}{2\,(2j)!}.
$$

For $j = 1$ this is $\zeta (2) = \pi ^{2} /6$, our third proof; for $j = 2$, $\zeta (4) = \pi ^{4} /90$; for $j = 3$, $\zeta (6) = \pi ^{6} /945$. For odd $k$ the same computation gives a sum of sines, which vanishes at $x = 0$ and yields nothing about $\zeta (3)$. The difference between even and odd arguments, already striking in §5.1, appears here as the difference between cosines and sines.

## 16.2 The Fourier transform and the Gaussian

For functions on the whole real line, the Fourier series becomes an integral. The Gaussian $\exp (-\pi x^{2} )$ is its own Fourier transform, and that single fact drives the rest of the chapter.

**Definition 16.3.** For an integrable function $f$ on $\mathbb{R}$, its **Fourier transform** is

$$
\hat f(\xi) = \int_{-\infty}^{\infty} f(x)\,e^{-2\pi i x\xi}\,dx.
$$

Three properties follow from changes of variable (Exercise 16.3). For $a > 0$ and real $b$:

| Function | Fourier transform |
| --- | --- |
| $f(ax)$ | $(1/a) \hat{f} (\xi /a)$ |
| $f(x + b)$ | $\exp (2\pi ib\xi ) \hat{f} (\xi )$ |
| $f'(x)$, if $f$ and $f'$ are integrable | $2\pi i\xi  \hat{f} (\xi )$ |

The scaling rule expresses the **uncertainty principle**: compressing $f$ by a factor a stretches $\hat{f}$ by the same factor. A function and its transform cannot both be sharply concentrated.

**Theorem 16.4.** The function $g(x) = \exp (-\pi x^{2} )$ satisfies $\hat{g}  = g$.

*Proof.* Let $G(\xi ) = \hat{g} (\xi )$. Differentiating under the integral sign, which is justified by the rapid decay of $g$, and integrating by parts with $g'(x) = -2\pi x g(x)$,

$$
G'(\xi) = \int_{-\infty}^{\infty} (-2\pi i x)\,e^{-\pi x^2}e^{-2\pi i x\xi}\,dx = i\int_{-\infty}^{\infty} g'(x)\,e^{-2\pi i x\xi}\,dx = -2\pi\xi\,G(\xi).
$$

So $G$ satisfies the same first-order differential equation as $g$, and $G(0)$ is the integral of $\exp (-\pi x^{2} )$, which equals 1 by §10.3. By uniqueness of solutions, $G = g$. $\blacksquare$

Combined with the scaling rule, Theorem 16.4 gives, for $t > 0$,

$$
\widehat{e^{-\pi t x^2}}(\xi) = \frac{1}{\sqrt{t}}\,e^{-\pi\xi^2/t}.
$$

A narrow Gaussian (large $t$) has a wide transform, and conversely. This is the identity that Poisson summation turns into Jacobi's theorem.

For well-behaved $f$ the transform can be inverted: $f(x)$ is the integral of $\hat{f} (\xi )\exp (2\pi ix\xi )$ over $\xi$. This **Fourier inversion theorem** is the continuous analogue of Theorem 16.1; we will not need it.

## 16.3 The Poisson summation formula

Summing a function over the integers equals summing its Fourier transform over the integers. The proof is a single idea: wrap the function around a circle, and compute the Fourier coefficients of the result.

**Theorem 16.5 (Poisson summation, 1823).** Let $f$ be continuous on $\mathbb{R}$, and suppose that both $f$ and $\hat{f}$ decay at least like a constant times $(1 + |x|)^{-2}$. Then

$$
\sum_{n=-\infty}^{\infty} f(n) = \sum_{m=-\infty}^{\infty} \hat f(m).
$$

*Proof.* Define the **periodization** $F(x)$ as the sum of $f(x + n)$ over all integers $n$. The decay of $f$ makes the series converge absolutely and uniformly on \[0, 1\], so $F$ is continuous and has period 1. Its Fourier coefficients are

$$
c_m = \int_0^1 \sum_{n} f(x + n)\,e^{-2\pi i m x}\,dx = \sum_n \int_n^{n+1} f(y)\,e^{-2\pi i m y}\,dy = \int_{-\infty}^{\infty} f(y)\,e^{-2\pi i m y}\,dy = \hat f(m),
$$

where we substituted $y = x + n$ and used $\exp (-2\pi$imn$) = 1$. The decay of $\hat{f}$ makes the sum of $|c_{m} |$ converge, so Theorem 16.1 applies: $F(x)$ is the sum of $\hat{f} (m)\exp (2\pi$imx). Setting $x = 0$ gives the formula. $\blacksquare$

The proof gives slightly more, which is sometimes useful: for every $x$, the sum of $f(x + n)$ over $n$ equals the sum of $\hat{f} (m)\exp (2\pi$imx) over $m$.

### An example, and a fourth proof that $\zeta (2) = \pi ^{2} /6$

For $a > 0$ let $f(x) = 1/(x^{2}  + a^{2} )$. A residue computation like Example 1 of §8.6 gives $\hat{f} (\xi ) = (\pi /a)\exp (-2\pi a|\xi |)$. Both decay fast enough, and Poisson summation gives

$$
\sum_{n=-\infty}^{\infty} \frac{1}{n^2 + a^2} = \frac{\pi}{a}\sum_{m=-\infty}^{\infty} e^{-2\pi a|m|} = \frac{\pi}{a}\coth(\pi a),
$$

the last step being a geometric series. At $a = 1$ both sides equal 3.15335…. Now separate the term $n = 0$, which is $1/a^{2}$, and let $a \to  0$. Using the expansion coth $u = 1/u + u/3 + O(u^{3} )$,

$$
\sum_{n \ne 0}\frac{1}{n^2 + a^2} = \frac{\pi}{a}\coth(\pi a) - \frac{1}{a^2} \longrightarrow \frac{\pi^2}{3},
$$

so $2\zeta (2) = \pi ^{2} /3$. Each proof of Euler's formula in this book uses a different structure: a trigonometric identity in §5.1, residues in §8.6, Fourier series in §16.1, and now summation over a lattice.

### When Poisson summation fails

The decay conditions matter. For the function that is 1 on \[−1/2, 1/2\] and 0 elsewhere, the transform is $\sin (\pi \xi )/(\pi \xi )$, which decays only like $1/|\xi |$, and the right side of the formula converges only conditionally. The formula still holds if the values of $f$ at its jump points are replaced by the averages of the one-sided limits, but more irregular functions can make it fail entirely. For the Gaussians of the next section, which decay faster than any power, no difficulties arise.

## 16.4 Jacobi's theta function

**Definition 16.6.** For $x > 0$, the **theta function** is

$$
\vartheta(x) = \sum_{n=-\infty}^{\infty} e^{-\pi n^2 x} = 1 + 2e^{-\pi x} + 2e^{-4\pi x} + 2e^{-9\pi x} + \cdots
$$

For large $x$ it is very close to 1. As $x \to  0^{+}$ it grows without bound, because more and more terms contribute.

**Theorem 16.7 (Jacobi, 1828).** For every $x > 0$,

$$
\vartheta\!\left(\frac1x\right) = \sqrt{x}\;\vartheta(x).
$$

*Proof.* Apply Poisson summation to $f(t) = \exp (-\pi t^{2} x)$, whose transform by §16.2 is $\hat{f} (\xi ) = x$ to the power −1/2 times $\exp (-\pi \xi ^{2} /x)$. Both decay faster than any power. The left side of the Poisson formula is $\vartheta (x)$ and the right side is $\vartheta (1/x)/\sqrt{x}$. $\blacksquare$

### How surprising this is

At $x = 1/100$, the series for $\vartheta (x)$ converges slowly: its terms are $2\exp (-\pi n^{2} /100)$, and about 39 of them are needed to reach twenty decimal places. At $x = 100$, the series is essentially its first term. Jacobi's identity says

$$
\vartheta\!\left(\tfrac{1}{100}\right) = 10\,\vartheta(100) = 10\left(1 + 2e^{-100\pi} + 2e^{-400\pi} + \cdots\right),
$$

and since $\exp (-100\pi )$ is about $4 \times  10^{-137}$, the slowly converging sum of dozens of terms equals 10 to 136 decimal places. The value at the symmetric point $x = 1$ is $\vartheta (1) = 1.0864348112\ldots$.

### The form Chapter 17 uses

Chapter 17 works with the sum over positive $n$ only, $\omega (x) = (\vartheta (x) - 1)/2$, which is the sum of $\exp (-\pi n^{2} x)$ over $n \ge  1$. In terms of $\omega$, Jacobi's identity reads

$$
\omega\!\left(\frac1x\right) = \sqrt{x}\;\omega(x) + \frac{\sqrt{x} - 1}{2}.
$$

As $x \to  \infty$, $\omega (x)$ decays like $\exp (-\pi x)$, and in fact $\omega (x) \le  2\exp (-\pi x)$ for $x \ge  1$ (Exercise 16.9). As $x \to  0^{+}$, the identity shows $\omega (x)$ is about $1/(2\sqrt{x})$. These two estimates, at the two ends, are all that the proof of the functional equation needs.

## 16.5 What the identity means

Jacobi's identity appears in at least three different guises, and each explains part of why it is fundamental.

**Heat.** Joseph Fourier invented Fourier series around 1807 to solve the heat equation. On a circle of circumference 1, a unit of heat placed at one point spreads out, and after time proportional to $t$ its temperature profile is a periodized Gaussian. Computed directly, the profile is a sum of Gaussians of width $\sqrt{t}$ centered at the integers; computed by Fourier series, it is a sum of decaying exponentials $\exp (-4\pi ^{2} m^{2} t)$. Poisson summation says the two computations agree. For small $t$ the first sum is efficient; for large $t$ the second is. The theta function is the heat kernel of the circle.

**Uncertainty.** $A$ narrow Gaussian has a wide Fourier transform. The identity $\vartheta (1/x) = \sqrt{x} \vartheta (x)$ is the statement that the lattice of integers looks the same, up to the factor $\sqrt{x}$, whether it is probed with a narrow Gaussian or a wide one.

**Modular forms.** Allow $x$ to be complex: set $x = -i\tau$ for $\tau$ in the upper half-plane, so that $\theta (\tau )$, the sum of $\exp (\pi$in$^{2} \tau$), converges. Jacobi's identity becomes

$$
\theta\!\left(-\frac{1}{\tau}\right) = \sqrt{\frac{\tau}{i}}\;\theta(\tau), \qquad \theta(\tau + 2) = \theta(\tau).
$$

The second identity is obvious, since $n^{2}$ is an integer. Functions on the upper half-plane with transformation laws of this kind under the maps $\tau  \mapsto  -1/\tau$ and $\tau  \mapsto  \tau  + 1$ (or $\tau  + 2$) are called **modular forms**, and $\theta$ is the first example, of "weight 1/2." Jacobi used $\theta ^{4}$ to prove his formula of 1829 for the number of ways to write $n$ as a sum of four squares: eight times the sum of the divisors of $n$ not divisible by 4.

In 1936 Erich Hecke proved a converse theorem: a Dirichlet series satisfies a functional equation of Riemann's type exactly when it comes from a modular form. The functional equation of $\zeta$, proved in the next chapter from Jacobi's identity, is the simplest case of this correspondence. Its far-reaching generalizations, the Langlands program and the modularity theorem used in Wiles's proof of Fermat's Last Theorem, connect the analytic theory of $L$-functions with arithmetic geometry. From the point of view of this book, the essential fact is the modest one: Jacobi's identity is a hidden symmetry of the integers, and Riemann saw how to pass it to $\zeta$.

## 16.6 Exercises

16.1 ◦ Compute the Fourier coefficients of the sawtooth $P_{1} (x) =$ {$x$} − 1/2 and show that its Fourier series is $-(1/\pi )$ times the sum of $\sin (2\pi mx)/m$ over $m \ge  1$. At which points does it fail to converge to $P_{1}$?

16.2 • Use Theorem 16.2 and the values $B_{8}  = -1/30$, $B_{10}  = 5/66$ to compute $\zeta (8)$ and $\zeta (10)$.

16.3 ◦ Prove the three rules in the table of §16.2 by changes of variable and integration by parts.

16.4 • Compute the Fourier transform of $\exp (-2\pi a|x|)$ directly, and deduce by Fourier inversion the transform of $1/(x^{2}  + a^{2} )$ used in §16.3.

16.5 • Use Poisson summation with $f(x) = \exp (-2\pi a|x|)$ to evaluate the sum of $1/(n^{2}  + a^{2} )$ over $n \ge  1$ independently of residues, and check the limit $a \to  0$.

16.6 • Apply the generalized Poisson formula (with a shift $x$) to $f(t) = \exp (-\pi t^{2} s)$ to prove that the sum over $n$ of $\exp (-\pi (n + x)^{2} s)$ equals $s$ to the power −1/2 times the sum over $m$ of $\exp (-\pi m^{2} /s + 2\pi$imx).

16.7 ◦ Compute $\vartheta (1)$, $\vartheta (2)$ and $\vartheta (1/2)$ numerically from the series, and verify Jacobi's identity in the form $\vartheta (1/2) = \sqrt{2} \vartheta (2)$.

16.8 • Show that $\vartheta (x)$ is decreasing on (0, ∞), and that $x$ to the power 1/4 times $\vartheta (x)$ is minimized at $x = 1$.

16.9 • Show that $\omega (x) \le  2\exp (-\pi x)$ for $x \ge  1$, and that $\omega (x) = 1/(2\sqrt{x}) - 1/2 + O(\exp (-\pi /x))$ as $x \to  0^{+}$.

16.10 • Derive the identity for $\omega (1/x)$ in §16.4 from Theorem 16.7.

16.11 • (Heat kernel.) Show that $u(x, t) =$ the sum of $\exp (-\pi (x - n)^{2} /t)/\sqrt{t}$ over $n$ satisfies the heat equation $u_{t}  = (1/4\pi )u_{x} x$, and use Poisson summation to write it as a Fourier series in $x$.

16.12 • Show that $\theta (\tau  + 2) = \theta (\tau )$ for $\tau$ in the upper half-plane, and deduce from Jacobi's identity that $\theta (\tau )^{4}$ transforms under $\tau  \mapsto  -1/\tau$ with the factor $-\tau ^{2}$.

16.13 \symstar{} Verify numerically, for $n \le  50$, Jacobi's four-square formula: the number of ways to write $n$ as an ordered sum of four squares of integers (signs and order counted) equals 8 times the sum of the divisors of $n$ that are not divisible by 4.

16.14 \symstar{} Compute $\vartheta (1/100)$ by summing its series directly in high-precision arithmetic, and compare with $10\vartheta (100)$. How many decimal places agree?

16.15 \symstar{} (History.) Read about Poisson's 1823 memoir and Jacobi's *Fundamenta Nova Theoriae Functionum Ellipticarum* (1829). How did the theta function arise in the theory of elliptic functions?

## 16.7 Notes and further reading

**Fourier analysis.** E. M. Stein and R. Shakarchi, *Fourier Analysis: An Introduction* (2003), covers Fourier series, the Fourier transform, Poisson summation and the theta function in exactly the generality needed here, and its last chapters apply them to Dirichlet's theorem. T. W. Körner, *Fourier Analysis* (1988), is a delightful collection of short chapters on the subject's history and applications, including heat flow and Kolmogorov's divergent series.

**Theta functions and modular forms.** D. Mumford, *Tata Lectures on Theta $I$* (1983), begins with the heat-equation viewpoint of §16.5. $J$.-P. Serre, *$A$ Course in Arithmetic* (1973), Part II, is a beautifully concise introduction to modular forms, including theta series and the four-square theorem.

**Hecke's converse theorem.** E. Hecke, "Über die Bestimmung Dirichletscher Reihen durch ihre Funktionalgleichung," *Mathematische Annalen* 112 (1936). For the modern context, see H. Iwaniec and E. Kowalski, *Analytic Number Theory* (2004), Chapter 5.

**Looking ahead.** Chapter 17 multiplies Jacobi's identity by a power of $x$ and integrates, the Mellin transform of §11.6 applied to $\omega$. The result is Riemann's functional equation for $\zeta$, together with the continuation of $\zeta$ to the whole plane, the trivial zeros, and the confinement of all other zeros to the critical strip.

## Computational projects

**$P16.1$ Jacobi's identity.** Verify $\vartheta (1/x) = \sqrt{x} \vartheta (x)$ to 30 digits for several $x$, using mpmath, and count how many terms each side needs.

**$P16.2$ Sums of four squares.** Count the representations of $n$ as a sum of four squares for $n \le  1000$ by brute force and check Jacobi's formula of §16.5.


# Chapter 17. The Functional Equation

In November 1859, newly elected a corresponding member of the Berlin Academy, Bernhard Riemann submitted his only paper on number theory, "Über die Anzahl der Primzahlen unter einer gegebenen Grösse" (On the number of primes less than a given magnitude). In eight pages it continued $\zeta$ to the whole complex plane, proved the functional equation in two ways, introduced the function $\xi$, described the zeros and estimated their number, wrote down an explicit formula for $\pi (x)$ in terms of the zeros, and remarked that it is "very probable" that all the nontrivial zeros have real part 1/2. Riemann added that he had put aside the search for a proof after some fleeting attempts.

This chapter proves the functional equation by Riemann's second method, from Jacobi's identity, and draws its consequences: the continuation of $\zeta$ to all of $\mathbb{C}$, the values at the negative integers, the trivial zeros, and the confinement of all other zeros to the critical strip, symmetrically placed around the line $\sigma  = 1/2$. It ends with the entire function $\xi$ and Hadamard's factorization of it, which completed several of Riemann's claims.

## 17.1 From theta to zeta

The Gamma integral, with a change of variable, produces $n^{-s}$. Summing over $n$ produces $\zeta (s)$, multiplied by a Gamma factor, as an integral of the theta function.

For $\sigma  > 0$ and $n \ge  1$, substitute $t = \pi n^{2} x$ in the definition of $\Gamma (s/2)$:

$$
\Gamma\!\left(\tfrac{s}{2}\right) = \int_0^{\infty} t^{s/2 - 1}e^{-t}\,dt = \pi^{s/2}\,n^{s}\int_0^{\infty} x^{s/2 - 1}e^{-\pi n^2 x}\,dx.
$$

So $\pi$ to the power $-s/2$ times $\Gamma (s/2)$ times $n^{-s}$ equals the integral of $x$ to the power $s/2 - 1$ times $\exp (-\pi n^{2} x)$. Sum over $n \ge  1$. For $\sigma  > 1$ the sum and integral may be exchanged, because all terms are positive when $s$ is real and the complex case is dominated by the real one (§4.6). Recall $\omega (x)$, the sum of $\exp (-\pi n^{2} x)$ over $n \ge  1$, from §16.4.

**Definition 17.1.** The **completed zeta function** is

$$
\Lambda(s) = \pi^{-s/2}\,\Gamma\!\left(\tfrac{s}{2}\right)\zeta(s).
$$

**Lemma 17.2.** For $\sigma  > 1$,

$$
\Lambda(s) = \int_0^{\infty} \omega(x)\,x^{s/2 - 1}\,dx.
$$

This is $a$ **Mellin transform**: the integral of a function against a power of $x$, the continuous analogue of a Dirichlet series. Mellin transforms turn the multiplicative structure of the positive reals into the additive structure of the variable $s$, and Theorem 11.11 was another instance. The factor $\pi$ to the power $-s/2 \Gamma (s/2)$ is the price of turning the sum over $n$ into an integral; it is called the **gamma factor** or the factor "at infinity" of $\zeta$, since in the modern view it is the Euler factor at an extra, archimedean, prime.

## 17.2 The functional equation

Splitting the integral of Lemma 17.2 at $x = 1$ and folding the piece from 0 to 1 onto the piece from 1 to ∞ by Jacobi's identity produces a formula that converges for every $s$ and is visibly symmetric under $s \mapsto  1 - s$.

**Theorem 17.3 (Riemann, 1859).** The function $\Lambda (s)$ extends to a meromorphic function on $\mathbb{C}$, holomorphic except for simple poles at $s = 0$ and $s = 1$, with residues −1 and 1. For all $s$,

$$
\Lambda(s) = \frac{1}{s(s-1)} + \int_1^{\infty}\omega(x)\left(x^{s/2} + x^{(1-s)/2}\right)\frac{dx}{x},
$$

and consequently

$$
\Lambda(s) = \Lambda(1 - s), \qquad\text{that is,}\qquad \pi^{-s/2}\,\Gamma\!\left(\tfrac{s}{2}\right)\zeta(s) = \pi^{-(1-s)/2}\,\Gamma\!\left(\tfrac{1-s}{2}\right)\zeta(1-s).
$$

*Proof.* For $\sigma  > 1$, split the integral of Lemma 17.2 at 1. In the piece over (0, 1\], substitute $x \mapsto  1/x$ and use Jacobi's identity in the form $\omega (1/x) = \sqrt{x} \omega (x) + (\sqrt{x} - 1)/2$ from §16.4:

$$
\int_0^1 \omega(x)\,x^{s/2}\,\frac{dx}{x} = \int_1^{\infty}\omega\!\left(\tfrac1x\right)x^{-s/2}\,\frac{dx}{x} = \int_1^{\infty}\omega(x)\,x^{(1-s)/2}\,\frac{dx}{x} + \frac12\int_1^{\infty}\left(x^{(1-s)/2} - x^{-s/2}\right)\frac{dx}{x}.
$$

For $\sigma  > 1$ the last integral is elementary, and equals $2/(s - 1) - 2/s$; half of it is $1/(s - 1) - 1/s = 1/(s(s - 1))$. Adding the piece over \[1, ∞) gives the stated formula for $\sigma  > 1$.

Now observe that $\omega (x) \le  2\exp (-\pi x)$ for $x \ge  1$ (Exercise 16.9), so the integral in the formula converges absolutely for every complex $s$, uniformly on compact sets, and defines an entire function (Theorem 8.12). The formula therefore continues $\Lambda$ to $\mathbb{C}$, with poles only where $1/(s(s - 1))$ has them. Finally, the right side is unchanged when $s$ is replaced by $1 - s$: the term $1/(s(s - 1))$ is symmetric, and the two powers in the integral swap. By uniqueness of continuation, $\Lambda (s) = \Lambda (1 - s)$ everywhere. $\blacksquare$

### Continuation of $\zeta$, for the third time

Since $1/\Gamma$ is entire (Theorem 10.7),

$$
\zeta(s) = \frac{\pi^{s/2}\,\Lambda(s)}{\Gamma(s/2)}
$$

is meromorphic on $\mathbb{C}$. At $s = 0$ the pole of $\Lambda$ is cancelled by the pole of $\Gamma (s/2)$, and since $\Lambda (s) \approx  -1/s$ and $\Gamma (s/2) \approx  2/s$ there, $\zeta (0) = -1/2$. At $s = 1$ the pole of $\Lambda$ survives, with $\Gamma (1/2) = \sqrt{\pi }$ and $\pi$ to the power 1/2 cancelling, to give $\zeta$ residue 1. So **$\zeta$ is meromorphic on $\mathbb{C}$, with a single simple pole at $s = 1$**. This agrees with Chapter 12, as uniqueness requires, and gives $\zeta (0) = -1/2$ by a different route.

### What the symmetry means

The functional equation relates $\zeta$ on the half-plane $\sigma  > 1$, where the series and the Euler product describe it completely, to $\zeta$ on the half-plane $\sigma  < 0$, which is therefore also understood completely. Everything unknown about $\zeta$ is confined to the strip $0 \le  \sigma  \le  1$ between the two, where neither description applies directly. And the symmetry is a reflection in the line $\sigma  = 1/2$, which is how that line first enters the story.

## 17.3 The asymmetric form

The symmetric form of the functional equation is elegant; an equivalent asymmetric form, obtained with the reflection and duplication formulas for $\Gamma$, is better for computation. It gives the values of $\zeta$ at the negative integers directly from Euler's values at the positive even integers.

**Theorem 17.4.** For all $s$ other than the poles,

$$
\zeta(s) = 2^s\,\pi^{s-1}\,\sin\!\left(\frac{\pi s}{2}\right)\Gamma(1 - s)\,\zeta(1 - s).
$$

*Proof.* Theorem 17.3 gives $\zeta (s) = \pi$ to the power $s - 1/2$ times $\Gamma ((1 - s)/2)/\Gamma (s/2)$ times $\zeta (1 - s)$. By the reflection formula (Theorem 10.9), $1/\Gamma (s/2) = \Gamma (1 - s/2) \sin (\pi s/2)/\pi$. By the duplication formula (Theorem 10.10) with $z = (1 - s)/2$, $\Gamma ((1 - s)/2)\Gamma (1 - s/2) = 2^{s} \sqrt{\pi } \Gamma (1 - s)$. Combining,

$$
\frac{\Gamma\!\left(\frac{1-s}{2}\right)}{\Gamma\!\left(\frac{s}{2}\right)} = \frac{2^s\sqrt{\pi}\,\Gamma(1-s)\,\sin(\pi s/2)}{\pi},
$$

and substituting gives the theorem. $\blacksquare$

### Values at the negative integers, again

Set $s = 1 - 2k$ with $k \ge  1$. Then $\sin (\pi (1 - 2k)/2) = (-1)^{k}$, $\Gamma (2k) = (2k - 1)!$, and $\zeta (2k)$ is given by Euler's formula (Theorem 16.2). Substituting and simplifying (Exercise 17.4):

$$
\zeta(1 - 2k) = -\frac{B_{2k}}{2k}, \qquad\text{for example}\qquad \zeta(-1) = 2^{-1}\pi^{-2}\sin\!\left(-\tfrac{\pi}{2}\right)\Gamma(2)\,\zeta(2) = -\frac{1}{2\pi^2}\cdot\frac{\pi^2}{6} = -\frac{1}{12}.
$$

This agrees with Theorem 12.9, obtained from Euler–Maclaurin summation. Uniqueness of continuation guaranteed that it would; seeing two completely different computations agree is still satisfying. And at $s = -2k$, the factor $\sin (-\pi k) = 0$ makes $\zeta (-2k) = 0$, the trivial zeros again.

### Euler's discovery

In a paper read to the Berlin Academy in 1749 and published in 1768, *Remarques sur un beau rapport entre les séries des puissances tant directes que réciproques*, Euler observed exactly this relation, in the form of an identity between $\eta (s)$ and $\eta (1 - s)$. He verified it at all integers, using his divergent-series values at negative integers, and at $s = 1/2$, and he conjectured it in general. A century before the continuation of $\zeta$ was defined, Euler had found its functional equation by calculation.

## 17.4 The landscape of zeros

The functional equation, together with what is known on the half-plane $\sigma  \ge  1$, determines all the zeros of $\zeta$ outside the strip $0 < \sigma  < 1$ and constrains those inside it.

**Theorem 17.5.**

1. **Trivial zeros.** $\zeta (s) = 0$ at $s = -2$, −4, −6, …, and each of these zeros is simple.
2. **No other zeros outside the strip.** Apart from the trivial zeros, $\zeta$ has no zeros with $\sigma  \le  0$ or $\sigma  \ge  1$.
3. **Symmetry.** If $\rho$ is a zero with $0 < \operatorname{Re}  \rho  < 1$, then so are $\bar{\rho}$, $1 - \rho$ and $1 - \bar{\rho}$.

*Proof.* (1) At $s = -2k$, $\Lambda (s) = \Lambda (1 + 2k)$ is finite and nonzero, since $\zeta (1 + 2k) \ne  0$ and $\Gamma$ has no zeros, while $\Gamma (s/2)$ has a simple pole. So $\zeta (s) = \pi$ to the power $s/2$ times $\Lambda (s)/\Gamma (s/2)$ has a simple zero.

(2) For $\sigma  \ge  1$ this is Theorem 7.2 and Theorem 14.3. If $\sigma  < 0$, then $1 - s$ has real part greater than 1, so $\Lambda (1 - s) \ne  0$ (by the Euler product and since $\Gamma$ is never zero), hence $\Lambda (s) \ne  0$; and $\zeta (s)$ vanishes only where $1/\Gamma (s/2)$ does, at the trivial zeros. If $\sigma  = 0$ and $s =$ it with $t \ne  0$, then $\Lambda$(it$) = \Lambda (1 -$ it$) \ne  0$ by Theorem 14.3, so $\zeta$(it$) \ne  0$; and $\zeta (0) = -1/2$.

$(3) \zeta$ has real coefficients, so $\zeta (\bar{s} )$ is the conjugate of $\zeta (s)$ (Exercise 7.15 and the identity theorem); this gives $\bar{\rho}$. In the strip, $\Gamma (s/2)$ is finite and nonzero, so the zeros of $\zeta$ there are the zeros of $\Lambda$, and $\Lambda (1 - \rho ) = \Lambda (\rho ) = 0$. $\blacksquare$

The zeros in the strip $0 < \sigma  < 1$ are the **nontrivial zeros**, traditionally written $\rho  = \beta  + i\gamma$. The strip is the **critical strip** and its central line $\sigma  = 1/2$ is the **critical line**.

### Quartets and pairs

By part 3, a nontrivial zero $\rho  = \beta  + i\gamma$ off the critical line brings three companions, forming $a$ **quartet** placed symmetrically about both the real axis and the critical line:

$$
\beta + i\gamma, \qquad \beta - i\gamma, \qquad (1 - \beta) + i\gamma, \qquad (1 - \beta) - i\gamma.
$$

A zero on the critical line satisfies $1 - \bar{\rho}  = \rho$, so it comes only with its conjugate, as $a$ **pair**. The Riemann Hypothesis is the assertion that every quartet collapses to a pair.

![Schematic, not to scale: the first four pairs of nontrivial zeros at their true heights; the hollow quartet is hypothetical](fig17.pdf){width=95%}

Two further facts already proved restrict the picture. There are no real zeros in (0, 1), since $\zeta (\sigma ) < 0$ there (§12.1). And there are no zeros in the strip with small imaginary part: the first nontrivial zero lies at height 14.1347, on the critical line (Chapter 22).

### Where we stand

| Region | What is known about the zeros of $\zeta$ |
| --- | --- |
| $\sigma  > 1$ | none (Euler product, Theorem 7.2) |
| $\sigma  = 1$ | none (Theorem 14.3) |
| $0 < \sigma  < 1$ | infinitely many (§17.5), symmetric about $\sigma  = 1/2$; all computed ones have $\sigma  = 1/2$ |
| $\sigma  = 0$ | none (functional equation and Theorem 14.3) |
| $\sigma  < 0$ | exactly −2, −4, −6, …, all simple (Theorem 17.5) |

## 17.5 Riemann's $\xi$ function and Hadamard's product

Multiplying $\Lambda$ by $s(s - 1)$ removes its two poles and leaves an entire function whose zeros are exactly the nontrivial zeros of $\zeta$. Hadamard's theorem on entire functions then gives a product over those zeros, the rigorous version of Euler's product for $\sin  x$, and from it the partial-fraction expansion of $\zeta '/\zeta$ that the explicit formula needs.

**Definition 17.6.** **Riemann's $\xi$ function** is

$$
\xi(s) = \tfrac12\,s(s-1)\,\Lambda(s) = \tfrac12\,s(s-1)\,\pi^{-s/2}\,\Gamma\!\left(\tfrac{s}{2}\right)\zeta(s).
$$

**Theorem 17.7.**

1. $\xi$ is entire, with $\xi (0) = \xi (1) = 1/2$.
2. $\xi (s) = \xi (1 - s)$, and $\xi (\bar{s} )$ is the conjugate of $\xi (s)$.
3. The zeros of $\xi$ are exactly the nontrivial zeros of $\zeta$, with the same multiplicities.
4. **$\xi (1/2 +$ it) is real for every real $t$.**

*Proof.* (1) The factor $s(s - 1)$ cancels the simple poles of $\Lambda$ at 0 and 1, and the residues −1 and 1 give the values. (2) Both properties of $\Lambda$ pass to $\xi$, since $s(s - 1)$ is symmetric under $s \mapsto  1 - s$ and has real coefficients. (3) The factor $(1/2)s(s - 1)\pi$ to the power $-s/2 \Gamma (s/2)$ has no zeros except at $s = 0$ and 1, where it cancels the poles, and its poles at $s = -2$, −4, … cancel the trivial zeros. (4) For $s = 1/2 +$ it, we have $1 - s = \bar{s}$, so $\xi (s) = \xi (1 - s) = \xi (\bar{s} )$, the conjugate of $\xi (s)$. $\blacksquare$

Part 4 is the reason zeros on the critical line can be found with certainty: on that line $\xi$ is a real function, and a sign change proves a zero (Chapter 22). Its value at the center is $\xi (1/2) \approx  0.4971$.

### Growth and order

Using Stirling's formula for $\Gamma$ and the bounds of Chapter 12 for $\zeta$, one shows (Exercise 17.10) that

$$
|\xi(s)| \le e^{C|s|\log|s|} \qquad (|s| \ge 2),
$$

while along the positive real axis $\xi (s)$ grows like $\Gamma (s/2)$, which is at least $\exp (c s \log  s)$. An entire function obeying the upper bound, with exponent $|s|$ to the power $1 + \varepsilon$ for every $\varepsilon$ but not $|s|$ to the power $1 - \varepsilon$, is said to have **order 1**.

### Hadamard's factorization

**Theorem 17.8 (Hadamard, 1893).** There are constants A and $B$ such that

$$
\xi(s) = e^{A + Bs}\prod_{\rho}\left(1 - \frac{s}{\rho}\right)e^{s/\rho},
$$

the product taken over the nontrivial zeros $\rho$ of $\zeta$, with multiplicity. The sum of $1/|\rho |$ to the power $1 + \varepsilon$ converges for every $\varepsilon  > 0$, but the sum of $1/|\rho |$ diverges. In particular **$\zeta$ has infinitely many nontrivial zeros.**

Hadamard developed his theory of entire functions of finite order precisely to prove this, which Riemann had asserted. The proof belongs to the general theory of entire functions; see the Notes. The divergence of the sum of $1/|\rho |$ shows that there are infinitely many zeros: with finitely many, $\xi$ would be a polynomial times $\exp (A +$ Bs), which grows at most exponentially along the real axis, not like $\exp (c s \log  s)$.

### The partial fraction expansion of $\zeta '/\zeta$

Taking logarithmic derivatives in Hadamard's product and in the definition of $\xi$ gives

$$
\frac{\zeta'(s)}{\zeta(s)} = B + \sum_{\rho}\left(\frac{1}{s - \rho} + \frac{1}{\rho}\right) - \frac{1}{s-1} + \frac12\log\pi - \frac12\,\frac{\Gamma'}{\Gamma}\!\left(\frac{s}{2} + 1\right).
$$

Each nontrivial zero contributes a simple pole with residue 1 (its multiplicity), the pole of $\zeta$ contributes $-1/(s - 1)$, and the Gamma term carries the trivial zeros. This formula is the tool for estimating $\zeta '/\zeta$ near the critical strip: it was used in the sketch of the zero-free region (§14.5), and it is the key input in the proofs of the explicit formula (Chapter 19) and the zero-counting formula (Chapter 21).

### Riemann's claims, and who proved them

| Riemann's 1859 statement | Proved by |
| --- | --- |
| $\zeta$ continues to $\mathbb{C}$, with the functional equation | Riemann (1859), in the paper itself |
| $\xi$ has a product over its zeros | Hadamard (1893) |
| The number of zeros up to height $T$ is about $(T/2\pi ) \log (T/2\pi ) - T/2\pi$ | von Mangoldt (1905) |
| An explicit formula expresses $\pi (x)$ through the zeros | von Mangoldt (1895), for $\psi (x)$ |
| All nontrivial zeros have real part 1/2 | open |

## 17.6 Exercises

17.1 ◦ Verify the substitution in §17.1: the integral of $x$ to the power $s/2 - 1$ times $\exp (-\pi n^{2} x)$ over $x > 0$ equals $\pi$ to the power $-s/2$ times $\Gamma (s/2)$ times $n^{-s}$.

17.2 ◦ Check that the two elementary integrals in the proof of Theorem 17.3 give $1/(s(s - 1))$.

17.3 • Show that the residues of $\Lambda$ at $s = 0$ and $s = 1$ are −1 and 1, and deduce $\zeta (0) = -1/2$ and the residue 1 of $\zeta$ at $s = 1$ from the formula $\zeta (s) = \pi$ to the power $s/2$ times $\Lambda (s)/\Gamma (s/2)$.

17.4 • Carry out the computation of $\zeta (1 - 2k)$ in §17.3, and check it against Theorem 12.9 for $k = 1$, 2, 3.

17.5 • Use the asymmetric functional equation to show that $\zeta '(-2k)$ is nonzero for every $k \ge  1$, and compute $\zeta '(-2)$ in terms of $\zeta (3)$. (The answer is $-\zeta (3)/(4\pi ^{2} )$.)

17.6 • Show that $|\zeta (1 - \sigma  -$ it)| and $|\zeta (\sigma  +$ it)| differ by a factor asymptotic to $(|t|/2\pi )$ to the power $\sigma  - 1/2$ as $|t| \to  \infty$, using Theorem 17.4 and Stirling's formula. Compare with §10.6.

17.7 • Write $\eta (s) = (1 - 2^{1-s} )\zeta (s)$ and derive the functional equation for $\eta$ that Euler conjectured in 1749, relating $\eta (1 - s)$ to $\eta (s)$.

17.8 ◦ Using Theorem 17.5, show that $\zeta (s)$ is real and nonzero for real $s < 0$ except at the even negative integers, and determine its sign on each interval $(-2k - 2, -2k)$.

17.9 • Show that $\xi (s)$ is real for real $s$, and positive for real $s$ in \[0, 1\]. Show also that $\xi$ is even about 1/2: the function $\xi (1/2 + z)$ is an even function of $z$.

17.10 • Prove the growth bound for $\xi$ in §17.5. Use Stirling's formula for $\Gamma (s/2)$, the bound $|\zeta (s)| = O(|s|)$ for $\sigma  \ge  1/2$ from §12.1, and the functional equation for $\sigma  < 1/2$.

17.11 • Assume Hadamard's theorem. Show that if $\xi$ had only finitely many zeros, then $\xi (s)/P(s) = \exp (A +$ Bs) for a polynomial $P$, and derive a contradiction from the growth of $\xi$ along the real axis.

17.12 • Use the partial-fraction formula for $\zeta '/\zeta$ to show that for $s = \sigma  +$ it with $1 \le  \sigma  \le  2$ and $|t| \ge  2$, the number of zeros $\rho$ with $|\gamma  - t| \le  1$ is $O(\log  |t|)$. (Take real parts of the formula at $\sigma  = 2$ and at $s$, and use that $\operatorname{Re} (1/(s - \rho ))$ is positive.)

17.13 \symstar{} Compute $\xi (1/2 +$ it) for $0 \le  t \le  50$ and plot it. How many sign changes do you find, and where? Compare with the zeros listed in Chapter 22.

17.14 \symstar{} (History.) Read H. M. Edwards's translation of Riemann's 1859 paper (in *Riemann's Zeta Function*, Appendix). Identify each of the statements in the final table of §17.5, and Riemann's two proofs of the functional equation.

## 17.7 Notes and further reading

**Riemann's paper.** B. Riemann, "Über die Anzahl der Primzahlen unter einer gegebenen Grösse," *Monatsberichte der Berliner Akademie* (1859). English translations appear in H. M. Edwards, *Riemann's Zeta Function* (1974), which also explains each of Riemann's steps in detail, and in the volume of Riemann's collected papers translated by Baker, Christenson and Orde (2004). D. Laugwitz, *Bernhard Riemann 1826–1866* (1999), places the paper in Riemann's life and work.

**Proofs of the functional equation.** Titchmarsh's *Theory of the Riemann Zeta-Function*, Chapter II, gives seven different proofs, including Riemann's two. The proof by Poisson summation is the one that generalizes, through Tate's thesis (1950), to the zeta functions of number fields and to Dirichlet $L$-functions; see J. Tate, "Fourier analysis in number fields and Hecke's zeta-functions," in *Algebraic Number Theory*, eds. Cassels and Fröhlich (1967).

**Entire functions and Hadamard's theorem.** Stein and Shakarchi, *Complex Analysis*, Chapter 5, proves Hadamard's factorization theorem in the generality needed here. J. Hadamard, "Étude sur les propriétés des fonctions entières et en particulier d'une fonction considérée par Riemann," *Journal de Mathématiques Pures et Appliquées* (1893), is the original.

**Looking ahead.** Chapter 18 states the Riemann Hypothesis precisely, lists its equivalent forms and the common misstatements, and surveys the evidence: what has been proved about zeros on the critical line, and what has been computed.

## Computational projects

**$P17.1$ Testing the functional equation.** For 100 random complex $s$, compare `zeta$(s)$` with the right side of Theorem 17.4 (use mpmath's `gamma`). What is the largest discrepancy, and where does it occur?

**$P17.2 \xi$ on the critical line.** Compute $\xi (1/2 +$ it) for $0 \le  t \le  60$, plot it on a logarithmic scale of $|\xi |$ with sign, and count its sign changes.


# Chapter 18. The Riemann Hypothesis

Everything is now in place to state the Riemann Hypothesis precisely. This chapter gives the statement and several equivalent forms, corrects the most common misstatements, and surveys the evidence: what has been proved about the zeros, what has been computed, and why the analogous statement for curves over finite fields, which is a theorem, makes the hypothesis so plausible. Chapters 19 and 20 then explain what the hypothesis means for the primes, and Chapters 21 and 22 count and compute the zeros themselves.

## 18.1 The statement

> **The Riemann Hypothesis.** Every zero of the Riemann zeta function $\zeta (s)$ with $0 < \operatorname{Re}  s < 1$ has real part exactly 1/2.

Here $\zeta$ means the meromorphic continuation of the series of $n^{-s}$ to $\mathbb{C}  \setminus$ {1}, constructed in Chapters 12 and 17. By Theorem 17.5, the zeros with $0 < \operatorname{Re}  s < 1$ are exactly the nontrivial zeros, so the hypothesis can be restated in several equivalent ways.

1. **With the nontrivial zeros.** Every zero of $\zeta$ other than −2, −4, −6, … has real part 1/2.
2. **With $\xi$.** Every zero of the entire function $\xi (s)$ of §17.5 lies on the line $\operatorname{Re}  s = 1/2$. Equivalently, all zeros of the entire function $\xi (1/2 + iz)$ are real.
3. **With a half-plane.** $\zeta (s) \ne  0$ for $\operatorname{Re}  s > 1/2$. This implies the full statement because the zeros are symmetric under $\rho  \mapsto  1 - \bar{\rho}$ (Theorem 17.5), so none can lie to the left of the line either.
4. **With a convergent series.** Every zero of $\eta (s) = 1 - 2^{-s}  + 3^{-s}  - \cdots$ in the strip $0 < \operatorname{Re}  s < 1$ has real part 1/2 (§12.2). This form needs nothing beyond Chapters 7 and 12.
5. **With a real function.** Since $\xi (1/2 +$ it) is real (Theorem 17.7), the hypothesis says that every zero of $\xi$ in the strip is a zero of this real function of $t$; that is, the number of zeros of the real function $\xi (1/2 +$ it) with $0 < t \le  T$, counted with multiplicity, equals the number of zeros of $\zeta$ in the strip up to height $T$, for every T. Chapter 22 uses exactly this form to verify the hypothesis numerically.

Forms 1–4 are about the location of zeros. Chapter 20 gives equivalent forms of a completely different kind, about the primes and about arithmetic functions, which do not mention $\zeta$ at all.

## 18.2 Common misstatements

Each of the following appears regularly in popular accounts, and each is wrong or misleading.

- **"All the zeros of $\zeta$ have real part 1/2."** False: $\zeta (-2) = 0$. The trivial zeros must be excluded.
- **"All solutions of $1 + 2^{-s}  + 3^{-s}  + \cdots  = 0$ have real part 1/2."** Vacuous: the series converges only for $\operatorname{Re}  s > 1$, where it is never zero (Theorem 7.2). The hypothesis is about the continuation, not the series.
- **"The zeros of $\zeta$ lie on the critical line."** True for infinitely many zeros (Hardy, 1914, §18.3), so this says nothing unless it says *all* nontrivial zeros.
- **"The nontrivial zeros are simple and lie on the line."** Simplicity is a separate conjecture. Every zero ever computed is simple, but the Riemann Hypothesis does not assert it, and neither implies the other.
- **"The Riemann Hypothesis says the primes are random."** It says that the error in the Prime Number Theorem is as small as a random model predicts (Chapter 20). The primes are not random, and the hypothesis is a precise statement about a precise function.
- **"A proof of the Riemann Hypothesis would break internet encryption."** RSA and related systems rely on the difficulty of factoring large numbers, which is unrelated to the location of the zeros of $\zeta$. A proof would change no cryptographic practice.

One harmless variant: stating the hypothesis for the closed strip $0 \le  \operatorname{Re}  s \le  1$ is equivalent, because $\zeta$ has no zeros on the lines $\operatorname{Re}  s = 0$ and $\operatorname{Re}  s = 1$ (Theorem 17.5).

## 18.3 What is proved

Nobody has proved that even one nontrivial zero is off the line, or that all are on it. But a century of work has established that the line carries a large proportion of the zeros, and that almost all zeros, in a precise sense, lie very close to it.

### Zeros on the critical line

Let $N(T)$ be the number of nontrivial zeros with $0 < \gamma  \le  T$, counted with multiplicity, and $N_{0} (T)$ the number of those with $\beta  = 1/2$. By the Riemann–von Mangoldt formula (Chapter 21), $N(T)$ is asymptotic to $(T/2\pi ) \log  T$.

| Year | Result | Who |
| --- | --- | --- |
| 1914 | $N_{0} (T) \to  \infty$: infinitely many zeros on the line | G. H. Hardy |
| 1921 | $N_{0} (T) \ge$ cT for some $c > 0$ | Hardy and Littlewood |
| 1942 | $N_{0} (T) \ge  c N(T)$: a positive proportion | A. Selberg |
| 1974 | more than 1/3 of the zeros | N. Levinson |
| 1989 | more than 2/5 | J. B. Conrey |
| 2011 | more than 41.05% | Bui, Conrey and Young |
| 2020 | more than $5/12 \approx  41.7\%$ | Pratt, Robles, Zaharescu and Zeindler |

Hardy's proof, sketched in Exercise 18.6, shows that the real function $Z(t)$ of Chapter 22 changes sign infinitely often. Conrey's method also shows that at least 40% of the zeros are simple and on the line. No method is known that could reach 50%, let alone 100%.

### Almost all zeros are near the line

**Theorem 18.1 (Bohr and Landau, 1914).** For every $\sigma  > 1/2$, the number of zeros with $\beta  > \sigma$ and $0 < \gamma  \le  T$ is $O(T)$. Since $N(T)$ grows like $T \log  T$, the proportion of zeros with $\beta  > \sigma$ tends to 0.

So for any $\varepsilon  > 0$, all but a vanishing proportion of the zeros lie in the strip $|\beta  - 1/2| < \varepsilon$. Stronger **zero-density estimates**, beginning with Ingham (1940), bound the number of zeros with $\beta  > \sigma$ by $T$ raised to a power less than 1 that shrinks as $\sigma$ approaches 1. These estimates are strong enough to give many of the consequences of the Riemann Hypothesis "on average", for example about primes in almost all short intervals.

### Zero-free regions

At the other edge of the strip, §14.5 described what is known: no zeros in a region that touches $\sigma  = 1$ and becomes thinner as $|t|$ grows. There is a strange asymmetry. Near the critical line, almost all zeros are known to cluster; near $\sigma  = 1$, there are known to be none; and in between, for any fixed $\sigma$ with $1/2 < \sigma  < 1$, it is not known whether there are any zeros at all.

## 18.4 What is computed

The Riemann Hypothesis has been verified for the first 12,363,153,437,138 nontrivial zeros, all those with $0 < \gamma  \le  3{,}000{,}175{,}332{,}800$. Every one lies on the critical line, and every one is simple.

### How verification works

Verifying the hypothesis up to height $T$ requires two counts that must agree.

1. **Zeros on the line.** On the critical line, $\xi (1/2 +$ it) is real (Theorem 17.7), so each sign change of it, or of the related real function $Z(t)$ of Chapter 22, proves a zero on the line. Sign changes can be detected with rigorous error bounds using the Riemann–Siegel formula.
2. **All zeros in the strip.** The argument principle (§8.6), applied to a rectangle around the strip up to height $T$, counts all zeros there. Alan Turing found a practical way to do this in 1953, using only values of $Z(t)$ near the top of the rectangle.

If the number of sign changes equals the total count, every zero up to height $T$ is on the line. A zero off the line would belong to a quartet and would produce no sign change, so it would show up as a discrepancy.

### The history of the computations

| Year | Zeros verified | Who |
| --- | --- | --- |
| 1903 | 15 | J. Gram |
| 1914 | 79 | R. Backlund |
| 1925 | 138 | J. Hutchinson |
| 1936 | 1,041 | E. C. Titchmarsh and L. J. Comrie |
| 1953 | 1,104 | A. Turing, on the Manchester Mark 1 |
| 1956 | 25,000 | D. H. Lehmer |
| 1986 | $1.5 \times  10^{9}$ | van de Lune, te Riele and Winter |
| 2021 | $1.236 \times  10^{13}$ | Platt and Trudgian |

Titchmarsh and Comrie's 1936 computation used punched-card machines at the Admiralty's Nautical Almanac Office, adapted from tide prediction. Turing's run in 1950, published in 1953, was one of the first uses of an electronic computer for pure mathematics; he had hoped to find a counterexample. Andrew Odlyzko has also computed large batches of zeros near heights $10^{20}$ to $10^{23}$, far beyond the range of complete verification, to study their statistics (§18.5).

## 18.5 The wider family

$\zeta$ is one member of a large family of functions with Euler products and functional equations, and each has its own Riemann Hypothesis. For one branch of the family, the hypothesis is a theorem.

### Dirichlet $L$-functions and number fields

The $L$-functions of Dirichlet characters (§15.5) and the Dedekind zeta functions of number fields (Appendix A) continue to $\mathbb{C}$, satisfy functional equations relating $s$ and $1 - s$, and have nontrivial zeros in the strip $0 < \sigma  < 1$. The **Generalized Riemann Hypothesis** (GRH) asserts that all of these zeros lie on the line $\sigma  = 1/2$. It would give, for example, the deterministic version of the Miller–Rabin primality test (§1.9), a bound on the least quadratic non-residue $\mathbin{\mathrm{mod}}  p$ of order $(\log  p)^{2}$, and sharp error terms in the Prime Number Theorem for arithmetic progressions.

### Curves over finite fields: a proven analogue

For a prime $p$, consider the elliptic curve $y^{2}  = x^{3}  + x + 1$ over the field of $p$ elements, and let $N(p)$ be the number of its points, including one point at infinity. A random guess would be about $p + 1$ points, and the error $a(p) = p + 1 - N(p)$ is the analogue of $\pi (x) - \operatorname{li} (x)$.

**Theorem 18.2 (Hasse, 1933).** $|a(p)| \le  2\sqrt{p}$ for every prime $p$.

| $p$ | $N(p)$ | $a(p)$ | $2\sqrt{p}$ |
| --- | --- | --- | --- |
| 5 | 9 | −3 | 4.47 |
| 7 | 5 | 3 | 5.29 |
| 101 | 105 | −3 | 20.10 |
| 1,009 | 1,034 | −24 | 63.53 |
| 10,007 | 10,065 | −57 | 200.07 |

The curve has a zeta function, built from the counts over the fields of $p$, $p^{2}$, $p^{3}$, … elements, and it satisfies a functional equation. Hasse's bound is *exactly* the statement that the zeros of that zeta function lie on its critical line. André Weil proved the analogue for all curves over finite fields in 1948, and Pierre Deligne for all smooth projective varieties in 1974, completing the Weil conjectures. Appendix $D$ works out one case completely by hand. The square root in $2\sqrt{p}$ corresponds to the $\sqrt{x}$ in the error term for $\pi (x)$ under the Riemann Hypothesis (Chapter 20).

![Computed for this book by counting points directly, one prime in twelve below $10^{4}$](fig18.pdf){width=95%}

The proofs use geometry, specifically the action of the Frobenius map on cohomology, for which no analogue over the integers is known. Finding one, a geometry for which $\zeta$ would play the role of the curve's zeta function, is one of the most-discussed approaches to the original hypothesis.

### Random matrices

In 1972, Hugh Montgomery computed, assuming the Riemann Hypothesis, the statistics of the spacings between zeros on the critical line. Over tea at the Institute for Advanced Study, Freeman Dyson recognized the result as the pair correlation of the eigenvalues of large random Hermitian matrices, studied by physicists as models of heavy atomic nuclei. Odlyzko's computations in the 1980s confirmed the match with remarkable precision. The analogy suggests, without proving, that the zeros might be the eigenvalues of some self-adjoint operator, which would force them onto the line. This idea is attributed to Hilbert and Pólya and remains a guiding heuristic. Appendix $H$ checks the random-matrix statistics against 4,491 zeros, and Appendix $G$ surveys this and other approaches to the hypothesis.

## 18.6 Reasons to believe, and reasons for caution

**For.** Trillions of zeros have been checked and all are on the line. The analogous statement for curves over finite fields is a theorem. The statistics of the zeros match random-matrix predictions that presuppose the line. A positive proportion of zeros is proved to lie on it, and almost all lie near it. And the hypothesis is equivalent to the error in the Prime Number Theorem being as small as it could possibly be (Chapter 20), which is what a random model of the primes predicts (§3.4).

**Against.** The history of this subject is full of conjectures that held for every computed case and then failed: the sign of $\operatorname{li} (x) - \pi (x)$ (§3.6), Mertens' conjecture (Chapter 20), Pólya's conjecture (§1.7). Littlewood, who proved the first of these failures, was skeptical of the Riemann Hypothesis. The function $S(T)$ that measures irregularities in the zeros grows, on average, like $\sqrt{\log  \log  T}$, so phenomena that might produce a counterexample could first appear at heights where $\log  \log  T$ is large, far beyond any computation. Near some heights, consecutive zeros come extraordinarily close together (Lehmer's phenomenon, Chapter 22), and a pair of nearly coincident zeros on the line is what one would expect to see if a quartet were about to leave it.

**$A$ structural warning.** Davenport and Heilbronn (1936) constructed a function given by a Dirichlet series, satisfying a functional equation of exactly $\zeta$'s type, which has infinitely many zeros off its critical line, some even with real part greater than 1. Their function has no Euler product. So the symmetry of the functional equation cannot by itself force the zeros onto the line: any proof must use the primes, through the Euler product, in an essential way.

The hypothesis was listed by Hilbert in 1900 as the eighth of his twenty-three problems, and by the Clay Mathematics Institute in 2000 as one of seven Millennium Prize Problems, with a prize of one million dollars.

## 18.7 Exercises

18.1 ◦ Explain carefully why form 3 of §18.1 (no zeros with $\operatorname{Re}  s > 1/2$) implies the Riemann Hypothesis, using the symmetries of Theorem 17.5.

18.2 ◦ Show that if $\rho  = \beta  + i\gamma$ is a zero with $\beta  \ne  1/2$, then the four points of its quartet are distinct.

18.3 • Show that the zeros of $\xi (1/2 + iz)$, as a function of $z$, are symmetric under $z \mapsto  -z$ and $z \mapsto  \bar{z}$. State the Riemann Hypothesis as a statement about the zeros of this function.

18.4 • Show that $\zeta$ and $\eta$ have the same zeros in the strip $0 < \operatorname{Re}  s < 1$, and that $\eta$ has additional zeros on the line $\operatorname{Re}  s = 1$. Why does form 4 of the hypothesis refer only to the open strip?

18.5 • Use Theorem 18.1 to show that for every $\varepsilon  > 0$, the proportion of zeros with $0 < \gamma  \le  T$ lying in the strip $|\beta  - 1/2| < \varepsilon$ tends to 1 as $T \to  \infty$.

18.6 • (Sketch of Hardy's theorem.) Let $Z(t)$ be the real function with $|Z(t)| = |\zeta (1/2 +$ it)| of Chapter 22. Assume that the integral of $Z(t)$ over $[T, 2T]$ is $O(T$ to the power 3/4), while the integral of $|Z(t)|$ over $[T, 2T]$ is at least cT. Show that $Z$ changes sign in $[T, 2T]$ for all large $T$, and hence has infinitely many zeros.

18.7 ◦ For the curve $y^{2}  = x^{3}  + x + 1$, compute $N(p)$ for $p = 11$, 13, 17, 19 by hand or computer and verify Hasse's bound.

18.8 • For the curve $y^{2}  = x^{3}  - x$ over the field with $p$ elements, show that $N(p) = p + 1$ whenever $p \equiv  3 \pmod{4}$. (Hint: $x \mapsto  -x$ changes the sign of $x^{3}  - x$, and −1 is not a square $\mathbin{\mathrm{mod}}  p$.)

18.9 • The zeta function of the projective line over the field of $q$ elements is $1/((1 - q^{-s} )(1 - q^{1-s} ))$. Show that it has no zeros, and compute its poles. Why is the Riemann Hypothesis trivial in this case?

18.10 \symstar{} Using a table of the first 10,000 zeros of $\zeta$ (available from Odlyzko's website), compute the normalized spacings between consecutive zeros and plot their histogram. Compare it with the GUE spacing distribution of random matrix theory.

18.11 \symstar{} Read about the Davenport–Heilbronn function. Find its definition, and explain which property of $\zeta$ it lacks and why that matters.

18.12 \symstar{} (History.) Read A. M. Turing, "Some calculations of the Riemann zeta-function," *Proceedings of the London Mathematical Society* (1953). What did Turing compute, what went wrong with the machine, and what was his method for certifying that no zeros were missed?

## 18.8 Notes and further reading

**Surveys.** E. Bombieri, "The Riemann Hypothesis," the official problem description for the Clay Millennium Prize (2000), is a short, authoritative survey. J. B. Conrey, "The Riemann Hypothesis," *Notices of the American Mathematical Society* 50 (2003), discusses the evidence and the main approaches. P. Sarnak's companion Clay essay, "Problems of the Millennium: the Riemann Hypothesis" (2004), covers the wider family and the analogy with finite fields.

**Zeros on the line.** N. Levinson, "More than one third of zeros of Riemann's zeta-function are on $\sigma  = 1/2$," *Advances in Mathematics* 13 (1974); J. B. Conrey, "More than two fifths of the zeros of the Riemann zeta function are on the critical line," *Journal für die reine und angewandte Mathematik* 399 (1989); K. Pratt, N. Robles, A. Zaharescu and D. Zeindler, "More than five-twelfths of the zeros of $\zeta$ are on the critical line," *Research in the Mathematical Sciences* 7 (2020).

**Computations.** D. J. Platt and T. S. Trudgian, "The Riemann hypothesis is true up to $3 \cdot  10^{12}$," *Bulletin of the London Mathematical Society* 53 (2021). A. Odlyzko, "On the distribution of spacings between zeros of the zeta function," *Mathematics of Computation* 48 (1987), is the paper that confirmed the random-matrix connection numerically.

**The analogy with finite fields.** K. Ireland and M. Rosen, *$A$ Classical Introduction to Modern Number Theory*, Chapters 10–11, prove the Riemann Hypothesis for some curves by elementary means. For the full Weil conjectures, see N. Katz, "An overview of Deligne's proof of the Riemann hypothesis for varieties over finite fields," *Proceedings of Symposia in Pure Mathematics* 28 (1976).

**Popular accounts.** J. Derbyshire, *Prime Obsession* (2003), alternates chapters of history and mathematics and is the best introduction for a general reader. $M$. du Sautoy, *The Music of the Primes* (2003), emphasizes the people. B. Mazur and W. Stein, *Prime Numbers and the Riemann Hypothesis* (2016), is short, beautifully illustrated, and close in spirit to Chapters 19–22.

**Looking ahead.** Chapter 19 proves the explicit formula, which expresses $\psi (x)$ exactly in terms of the zeros of $\zeta$, and explains why the location of the zeros controls the primes.

## Computational projects

**$P18.1$ Verifying RH to height 1,000.** Use `zeros(10, 1000)` to find sign changes of $Z$, and compare their number with $N(1000) = 649$ from the Riemann–von Mangoldt formula. This is a non-rigorous version of the verification described in §18.4.

**$P18.2$ Sato–Tate.** For $y^{2}  = x^{3}  + x + 1$, compute $a(p)/(2\sqrt{p})$ for all $p < 10^{5}$ and plot a histogram. Compare with the semicircle density $(2/\pi )\sqrt{1 - x^{2} }$.


# Chapter 19. The Explicit Formula

The explicit formula expresses Chebyshev's function $\psi (x)$ exactly, for every $x$, as $x$ minus a sum over the zeros of $\zeta$. It is the precise form of the slogan that the zeros control the primes. Riemann wrote down a version for $\pi (x)$ in 1859; Hans von Mangoldt proved the version for $\psi (x)$ in 1895.

This chapter states the formula, proves it by shifting the contour in Perron's formula, and reads off its meaning: each pair of zeros contributes a wave, the primes are the sum of these waves, and the size of the largest wave is determined by the largest real part of a zero. That last observation is why the Riemann Hypothesis is the statement that the error in the Prime Number Theorem is as small as possible.

## 19.1 The formula

The function $\psi (x)$ jumps by $\log  p$ at each prime power $p^{k}$. The formula is cleanest for its normalized version $\psi _{0} (x)$, equal to $\psi (x)$ except at the jumps, where it takes the average of the left and right limits.

**Theorem 19.1 (von Mangoldt, 1895).** For $x > 1$,

$$
\psi_0(x) = x - \sum_{\rho}\frac{x^{\rho}}{\rho} - \log 2\pi - \tfrac12\log\!\left(1 - x^{-2}\right),
$$

where the sum runs over the nontrivial zeros $\rho$ of $\zeta$, with multiplicity, and is understood as the limit as $T \to  \infty$ of the sum over zeros with $|\operatorname{Im}  \rho | < T$.

Each term has a source in $\zeta$:

| Term | Source |
| --- | --- |
| $x$ | the pole of $\zeta$ at $s = 1$ |
| $-x$ to the power $\rho$, divided by $\rho$ | each nontrivial zero $\rho$ |
| $-\log  2\pi$ | the value of $\zeta '/\zeta$ at $s = 0$ |
| $-(1/2) \log (1 - x^{-2} )$ | the trivial zeros −2, −4, −6, … |

The sum over $\rho$ converges only conditionally, which is why its order matters: pairing each zero with its conjugate turns the terms into real waves of size $x$ to the power $\beta$ divided by $|\rho |$, and the sum of $1/|\rho |$ diverges (Theorem 17.8). The formula is nonetheless exact.

## 19.2 Proof by contour shifting

The proof applies Perron's formula to $-\zeta '/\zeta$ and moves the line of integration from $\sigma  = c > 1$ far to the left, collecting a residue at every pole crossed. The difficulty is to show that the integrals over the new contour are small, and Hadamard's partial-fraction expansion of $\zeta '/\zeta$ supplies the necessary bounds.

### The residues

By Theorem 11.13, for $c > 1$ and $x$ not a prime power,

$$
\psi(x) = \frac{1}{2\pi i}\int_{c - i\infty}^{c + i\infty}\left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^s}{s}\,ds.
$$

The integrand $F(s) = -(\zeta '/\zeta )(s) x^{s} /s$ is meromorphic on $\mathbb{C}$, with simple poles at:

- **$s = 1$**, where $-\zeta '/\zeta$ has residue 1: the residue of $F$ is $x$;
- **each nontrivial zero $\rho$**, where $-\zeta '/\zeta$ has residue $-m$ for a zero of order $m$ (§11.4): the residue of $F$ is $-m x$ to the power $\rho$, divided by $\rho$;
- **$s = 0$**, from the factor $1/s$: the residue is $-\zeta '(0)/\zeta (0)$, which equals $-\log  2\pi$ (Exercise 19.3);
- **each trivial zero $-2k$**: the residue is $-x^{-2k} /(-2k) = x^{-2k} /(2k)$, and these sum to $-(1/2) \log (1 - x^{-2} )$.

### The contour

Fix a large $T$, chosen so that no zero of $\zeta$ has imaginary part within distance about $1/\log  T$ of $\pm T$, and a large odd integer $U$, so that the left side avoids the trivial zeros at the even negative integers. Integrate $F$ around the rectangle with vertices $c -$ iT, $c +$ iT, $-U +$ iT, $-U -$ iT. By the residue theorem (Theorem 8.15), the integral equals $2\pi i$ times the sum of the residues inside. As $U \to  \infty$ the left side contributes nothing (Exercise 19.5), and the residues give

$$
\frac{1}{2\pi i}\int_{c - iT}^{c + iT} F(s)\,ds = x - \sum_{|\gamma| < T}\frac{x^{\rho}}{\rho} - \log 2\pi - \tfrac12\log\!\left(1 - x^{-2}\right) + (\text{horizontal integrals}).
$$

### The estimates

Two facts, both consequences of the partial-fraction formula of §17.5, control the remaining terms.

1. **Zeros are not too dense.** The number of zeros with $|\gamma  - t| \le  1$ is $O(\log  |t|)$ (Exercise 17.12). So $T$ can always be chosen within 1 of any given height with every zero at distance at least about $1/\log  T$ from it.
2. **$\zeta '/\zeta$ is moderate between zeros.** For such $T$ and $-1 \le  \sigma  \le  2$, $|\zeta '/\zeta (\sigma  \pm$ iT$)| = O((\log  T)^{2}$). For $\sigma  < -1$, the functional equation gives $|\zeta '/\zeta (s)| = O(\log  |s|)$.

With these, the horizontal integrals are $O(x (\log  T)^{2} /(T \log  x))$, and the difference between the integral from $c -$ iT to $c +$ iT and $\psi (x)$ is bounded by the truncated Perron formula (Exercise 11.16). The result is $a$ **truncated explicit formula**: for $x \ge  2$ and $T \ge  2$, with $x$ not a prime power,

$$
\psi(x) = x - \sum_{|\gamma| < T}\frac{x^{\rho}}{\rho} + O\!\left(\frac{x\,(\log xT)^2}{T} + \log x\right).
$$

Letting $T \to  \infty$ proves Theorem 19.1 for $x$ not a prime power, and the case of prime powers follows by taking averages of the two one-sided limits. The truncated formula is the version used in practice: Chapter 20 applies it with $T$ a suitable power of $x$.

## 19.3 Reading the formula

Pair each zero $\rho  = \beta  + i\gamma$ with its conjugate. Their two terms combine into a real wave:

$$
\frac{x^{\rho}}{\rho} + \frac{x^{\bar\rho}}{\bar\rho} = \frac{2\,x^{\beta}}{|\rho|}\cos\big(\gamma\log x - \arg\rho\big).
$$

In the variable $\log  x$, this is an oscillation with frequency $\gamma /2\pi$, amplitude $x$ to the power $\beta$ divided by $|\rho |$, and a phase fixed by $\rho$. So the explicit formula says:

$> \psi (x)$ is the smooth function $x$, plus an infinite sum of oscillations, one for each pair of zeros, plus a small correction from the trivial zeros.

The imaginary parts $\gamma$ are the frequencies and the real parts $\beta$ control the amplitudes. This is the sense in which the zeros of $\zeta$ are often called the "music of the primes": the staircase of prime powers is synthesized from pure tones, just as a sound wave is synthesized from its Fourier components.

### The waves at work

The table compares $\psi _{0} (x)$ with the right side of the explicit formula truncated after the first $K$ pairs of zeros, at four values of $x$:

| $x$ | $\psi _{0} (x)$ | $K = 0$ | $K = 10$ | $K = 50$ | $K = 200$ |
| --- | --- | --- | --- | --- | --- |
| 20.5 | 19.266 | 18.663 | 19.656 | 19.280 | 19.256 |
| 50.5 | 49.485 | 48.662 | 49.473 | 49.667 | 49.557 |
| 100.5 | 94.045 | 98.662 | 95.776 | 94.905 | 93.910 |
| 1000.5 | 996.681 | 998.662 | 997.770 | 994.733 | 996.048 |

With no zeros $(K = 0)$ the formula gives only the smooth trend, $x - \log  2\pi$, which misses by several units. Adding waves brings the value toward the truth, though not monotonically: the sum over zeros converges conditionally and slowly, oscillating around the target, and at a given $x$ it needs many terms to settle. Chapter 22 smooths the formula and shows the zeros reconstructing every jump of the prime-counting function.

![Computed with mpmath 1.3 from the first 50 zeros · truncated formula sampled every 0.5](fig19.pdf){width=95%}

### Why the primes look random

The frequencies $\gamma _{1}  = 14.13\ldots$, $\gamma _{2}  = 21.02\ldots$, $\gamma _{3}  = 25.01\ldots$, … are believed to be linearly independent over the rationals, as the logarithms of the primes are (§7.6). If they are, the waves in the explicit formula behave like independent random oscillations, and $\psi (x) - x$ behaves, on a logarithmic scale, like a sum of independent random variables. This is the origin of the random-looking fluctuations of the prime counts, and of the Rubinstein–Sarnak analysis of prime races (§1.5, §3.6).

## 19.4 Zeros control the error

Let $\Theta$ be the supremum of the real parts of the zeros of $\zeta$. By Theorems 7.2, 14.3 and 17.5, $1/2 \le  \Theta  \le  1$, and the Riemann Hypothesis is the statement $\Theta  = 1/2$.

**Theorem 19.2.** For every $\varepsilon  > 0$,

$$
\psi(x) = x + O\!\left(x^{\Theta + \varepsilon}\right),
$$

and this is sharp: for every $\varepsilon  > 0$, $|\psi (x) - x|$ exceeds $x$ to the power $\Theta  - \varepsilon$ for arbitrarily large $x$.

*Proof of the upper bound.* In the truncated explicit formula, each term with $|\gamma | < T$ has size at most $x$ to the power $\Theta$ divided by $|\rho |$. The sum of $1/|\rho |$ over $|\gamma | < T$ is $O((\log  T)^{2} )$, since there are $O(\log  t)$ zeros between heights $t$ and $t + 1$. Taking $T = x$, the error term is $O((\log  x)^{2} )$ and the sum over zeros is $O(x$ to the power $\Theta$ times $(\log  x)^{2}$). $\blacksquare$

*Proof of sharpness.* Suppose that $|\psi (x) - x| \le  x$ to the power $\Theta  - \varepsilon$ for all large $x$. By the Mellin form of $-\zeta '/\zeta$ (§11.6),

$$
-\frac{\zeta'(s)}{\zeta(s)} - \frac{s}{s-1} = s\int_1^{\infty}\big(\psi(x) - x\big)\,x^{-s-1}\,dx \qquad (\sigma > 1).
$$

Under the assumption, the integral on the right converges absolutely for $\sigma  > \Theta  - \varepsilon$ and defines a holomorphic function there. So $-\zeta '/\zeta$ would be holomorphic on $\sigma  > \Theta  - \varepsilon$, apart from $s = 1$, and $\zeta$ could have no zeros there. That contradicts the definition of $\Theta$. $\blacksquare$

**Corollary 19.3.** The Riemann Hypothesis is equivalent to

$$
\psi(x) = x + O\!\left(x^{1/2 + \varepsilon}\right) \quad\text{for every } \varepsilon > 0.
$$

More precisely, under the Riemann Hypothesis, $\psi (x) = x + O(\sqrt{x} (\log  x)^{2} )$, and $\pi (x) = \operatorname{li} (x) + O(\sqrt{x} \log  x)$ (von Koch, 1901; Chapter 20).

This is the theorem that §3.6 anticipated. The data of Chapter 3 suggested that $\operatorname{li} (x) - \pi (x)$ is roughly of size $\sqrt{x}/\log  x$. Theorem 19.2 says that the exponent in the error term is exactly the largest real part of a zero, so the Riemann Hypothesis is precisely the statement that the exponent is 1/2, the smallest the functional equation allows. The sharpness argument is a version of Landau's method from §11.5: a bound on the primes that holds for all large $x$ forces a zero-free region.

## 19.5 Riemann's formula for $\pi (x)$

Riemann's own explicit formula concerned $\pi (x)$ rather than $\psi (x)$. It is less convenient to prove, but it explains directly the shape of the data in §3.6, including the persistent bias $\operatorname{li} (x) > \pi (x)$.

Recall from §3.6 the function $J(x)$, which counts each prime power $p^{k}  \le  x$ with weight $1/k$. Its relation to $\log  \zeta$ is the same as that of $\psi$ to $-\zeta '/\zeta$, and the same contour argument gives, for $x > 1$ not a prime power,

$$
J(x) = \operatorname{li}(x) - \sum_{\rho}\operatorname{li}\!\left(x^{\rho}\right) - \log 2 + \int_x^{\infty}\frac{dt}{t\,(t^2 - 1)\log t},
$$

where $\operatorname{li} (x$ to the power $\rho$) is defined by continuing $\operatorname{li}$ along a suitable path, and the sum is taken over zeros in order of increasing $|\gamma |$. Inverting $J$ with the Möbius function (Exercise 3.14),

$$
\pi(x) = \sum_{n=1}^{\infty}\frac{\mu(n)}{n}\,J\!\left(x^{1/n}\right).
$$

The main terms combine into Riemann's function $R(x)$ of §3.6, and the leading correction is $-(1/2) \operatorname{li} (\sqrt{x})$, from the $n = 2$ term. That is the source of the bias: $\pi (x)$ lies below $\operatorname{li} (x)$ by about $(1/2) \operatorname{li} (\sqrt{x}) \approx  \sqrt{x}/\log  x$ on average, while the oscillating terms from the zeros, each of size about $\sqrt{x}/(|\rho | \log  x)$ under the Riemann Hypothesis, produce fluctuations around that offset. Littlewood's theorem (Chapter 20) shows that the fluctuations occasionally overwhelm the offset, so $\pi (x) > \operatorname{li} (x)$ for some $x$, but only for a vanishingly small logarithmic proportion of $x$.

## 19.6 Exercises

19.1 ◦ Verify that the residues of $x^{-2k} /(2k)$ at the trivial zeros sum to $-(1/2) \log (1 - x^{-2} )$ for $x > 1$.

19.2 ◦ Show that pairing $\rho$ with $\bar{\rho}$ turns their two terms in the explicit formula into the real wave of §19.3.

19.3 • Show that $\zeta '(0)/\zeta (0) = \log  2\pi$. (Take logarithmic derivatives in the asymmetric functional equation, Theorem 17.4, at $s = 0$, using $\zeta (0) = -1/2$, $\zeta (1 - s) = -1/s + \gamma  + O(s)$ near $s = 0$, and $\Gamma '(1) = -\gamma$.)

19.4 • Compute $\psi _{0} (10)$ directly, and compare with $x - \log  2\pi  - (1/2) \log (1 - x^{-2} )$ at $x = 10$. Which terms of the explicit formula must account for the difference?

19.5 • Show that in the proof of §19.2, the integral along the left side of the rectangle, at $\sigma  = -U$ with $U$ an odd integer, tends to 0 as $U \to  \infty$. (Use the functional equation to bound $\zeta '/\zeta$ there by $O(\log  U)$, and $|x^{s} | = x$ to the power $-U$.)

19.6 • Assume the Riemann Hypothesis. Use the truncated explicit formula with $T = \sqrt{x}$ to show $\psi (x) = x + O(\sqrt{x} (\log  x)^{2} )$.

19.7 • Show that if $\zeta$ had a zero $\beta  + i\gamma$ with $\beta  > 1/2$, then $\psi (x) - x$ would be larger than $x$ to the power $\beta  - \varepsilon$ in absolute value for arbitrarily large $x$. Why can't the contributions of different zeros cancel this?

19.8 • Show that the Riemann Hypothesis implies $\pi (x) = \operatorname{li} (x) + O(\sqrt{x} \log  x)$, by partial summation from Corollary 19.3, as in example 2 of §5.5.

19.9 • Derive the explicit formula for the sum of $\mu (n)$ over $n \le  x$, assuming all zeros of $\zeta$ are simple: its main terms are a sum over $\rho$ of $x$ to the power $\rho$ divided by $\rho \zeta '(\rho )$.

19.10 \symstar{} Reproduce the table of §19.3 for $x = 30.5$, 70.5 and 500.5, using the first 200 zeros of $\zeta$. Then replace the sharp sum over zeros by a smoothed one, multiplying the term of the zero at height $\gamma$ by $\exp (-\gamma ^{2} /T^{2} )$ for $T = 100$, and compare.

19.11 \symstar{} Plot the function $x - 2 \operatorname{Re} (x$ to the power $\rho _{1} /\rho _{1} ) - \log  2\pi$ for $2 \le  x \le  100$, where $\rho _{1}  = 1/2 + 14.1347i$, alongside $\psi (x)$. Describe what the first wave alone captures.

19.12 \symstar{} (History.) Read von Mangoldt's 1895 paper "Zu Riemanns Abhandlung 'Über die Anzahl der Primzahlen unter einer gegebenen Grösse'" in an account such as Edwards's book. Which of Riemann's assertions did it prove, and what did it leave open?

## 19.7 Notes and further reading

**The explicit formula.** H. Davenport, *Multiplicative Number Theory*, Chapter 17, proves the truncated explicit formula in exactly the form of §19.2, with all estimates. A. E. Ingham, *The Distribution of Prime Numbers*, Chapter IV, gives the formula for $\psi$ and its consequences. H. M. Edwards, *Riemann's Zeta Function*, Chapters 1 and 3, follows Riemann's formula for $\pi (x)$ and von Mangoldt's proof.

**Weil's explicit formula.** In 1952 André Weil recast the explicit formula as an identity between a sum over zeros and a sum over primes, valid for a wide class of test functions, and showed that the Riemann Hypothesis is equivalent to the positivity of a certain quadratic form built from it. See E. Bombieri, "Remarks on Weil's quadratic functional in the theory of prime numbers," *Rendiconti Lincei* (2000), and the survey by Iwaniec and Kowalski, *Analytic Number Theory*, Chapter 5.

**Music of the primes.** The image of zeros as frequencies is developed visually in B. Mazur and W. Stein, *Prime Numbers and the Riemann Hypothesis* (2016), which shows the waves of §19.3 adding up to the prime staircase.

**Looking ahead.** Chapter 20 develops the consequences of the explicit formula: von Koch's equivalence between the Riemann Hypothesis and the error term in the Prime Number Theorem, Littlewood's theorem that $\pi (x) - \operatorname{li} (x)$ changes sign infinitely often, Mertens' conjecture and its disproof, and the elementary equivalents of Robin and Lagarias.

## Computational projects

**$P19.1$ Building $\psi$ from zeros.** Using the first 1,000 zeros (mpmath's `zetazero`, or `zeros` from Appendix $K$ at larger heights), plot the truncated explicit formula against $\psi (x)$ for $2 \le  x \le  100$ with $K = 10$, 100, 1,000.

**$P19.2$ A smoothed formula.** Replace each zero's term by its value times $\exp (-(\gamma /T)^{2} )$ and repeat. How does smoothing change the convergence near the jumps?


# Chapter 20. Equivalents and Consequences

The Riemann Hypothesis can be stated in hundreds of equivalent ways, many of which never mention the zeta function. This chapter collects the most important of them and the most important consequences. The common thread is the explicit formula of Chapter 19: whenever an arithmetic quantity has a Dirichlet series built from $\zeta$, its fluctuations are governed by the zeros of $\zeta$, and square-root size of the fluctuations is equivalent to the zeros lying on the critical line.

The chapter also completes three stories told earlier in the book: Gauss's question of how good $\operatorname{li} (x)$ is (§3.6), the sign of $\pi (x) - \operatorname{li} (x)$ and Skewes' number (§3.6), and Mertens' conjecture (§1.7).

## 20.1 Von Koch's theorem

**Theorem 20.1 (von Koch, 1901).** The Riemann Hypothesis is equivalent to

$$
\pi(x) = \operatorname{li}(x) + O\!\left(\sqrt{x}\,\log x\right).
$$

*Proof.* If the Riemann Hypothesis holds, Corollary 19.3 gives $\psi (x) = x + O(\sqrt{x} (\log  x)^{2} )$. Then $\theta (x) = x + O(\sqrt{x} (\log  x)^{2} )$ by Proposition 13.1, and partial summation from $\theta$ to $\pi$, as in example 2 of §5.5, transfers the error, dividing it by $\log  x$: $\pi (x) = \operatorname{li} (x) + O(\sqrt{x} \log  x)$ (Exercise 19.8). Conversely, an error term $O(x$ to the power $1/2 + \varepsilon$) for $\pi (x) - \operatorname{li} (x)$ gives the same for $\psi (x) - x$ by partial summation in the other direction, and Theorem 19.2 then forces $\Theta  \le  1/2$. $\blacksquare$

The statement answers the question of §1.6 and §3.6 in the strongest possible form: if the Riemann Hypothesis is true, Gauss's approximation is accurate to within about $\sqrt{x} \log  x$, essentially the square root of the main term. The data of §3.6, where $\operatorname{li} (x) - \pi (x)$ stayed close to $\sqrt{x}/\log  x$ up to $10^{29}$, are consistent with this and slightly better, as the bias term $(1/2) \operatorname{li} (\sqrt{x})$ predicts.

**An explicit version.** Lowell Schoenfeld proved in 1976 that, if the Riemann Hypothesis is true,

$$
\left|\pi(x) - \operatorname{li}(x)\right| < \frac{\sqrt{x}\,\log x}{8\pi} \qquad\text{for all } x \ge 2657.
$$

Conversely, a single counterexample to this inequality would disprove the hypothesis. At $x = 10^{29}$ the bound is about $8.4 \times  10^{14}$, while the true difference is $4.6 \times  10^{12}$.

**Without the hypothesis.** The best unconditional error term is the one from the Vinogradov–Korobov zero-free region (§14.5), which is smaller than $x$ divided by any power of $\log  x$ but much larger than $x$ to the power $1 - \varepsilon$ for any $\varepsilon$. The distance between that and $\sqrt{x} \log  x$ measures how little is known about where the zeros are.

## 20.2 The Möbius function and Mertens' conjecture

The partial sums $M(x)$ of the Möbius function measure the balance between integers with an even and an odd number of distinct prime factors. Their size is equivalent to the Riemann Hypothesis, and a famous stronger conjecture about them turned out to be false.

**Theorem 20.2.** The Riemann Hypothesis is equivalent to the statement that, for every $\varepsilon  > 0$,

$$
M(x) = \sum_{n \le x}\mu(n) = O\!\left(x^{1/2 + \varepsilon}\right).
$$

*Proof.* By Theorem 11.11 applied to $1/\zeta (s)$, the Dirichlet series of $\mu$,

$$
\frac{1}{\zeta(s)} = s\int_1^{\infty} M(x)\,x^{-s-1}\,dx \qquad (\sigma > 1).
$$

If $M(x) = O(x$ to the power $1/2 + \varepsilon$) for every $\varepsilon$, the integral converges absolutely for $\sigma  > 1/2$, so $1/\zeta$ is holomorphic there and $\zeta$ has no zeros with $\sigma  > 1/2$. Conversely, under the Riemann Hypothesis, Perron's formula for $1/\zeta$, with the contour moved to $\sigma  = 1/2 + \varepsilon$ and bounds for $1/\zeta$ there (which require the Riemann Hypothesis and an argument similar to §19.2), gives the bound. $\blacksquare$

In the language of Chapter 11: the Riemann Hypothesis is the statement that the Dirichlet series of $\mu$ has abscissa of convergence 1/2 (§11.2).

### Mertens' conjecture

$M(x)$ stays remarkably small:

| $x$ | 10 | $10^{2}$ | $10^{3}$ | $10^{4}$ | $10^{5}$ | $10^{6}$ | $10^{7}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $M(x)$ | −1 | 1 | 2 | −23 | −48 | 212 | 1,037 |
| $\sqrt{x}$ | 3.2 | 10 | 31.6 | 100 | 316 | 1,000 | 3,162 |

Throughout this range, $|M(x)| < \sqrt{x}$; the largest value of $|M(x)|/\sqrt{x}$ for $2 \le  x \le  10^{7}$ is 0.894, at $x = 5$. In 1885 Thomas Stieltjes claimed in a letter to Hermite that he could prove $M(x) = O(\sqrt{x})$, which would imply the Riemann Hypothesis; he never published a proof. In 1897 Franz Mertens conjectured the stronger bound $|M(x)| < \sqrt{x}$ for all $x > 1$, which also implies the hypothesis.

![Computed for this book $\cdot  M(x)$ by a linear sieve to $10^{6}$, sampled at logarithmically spaced $x$](fig20.pdf){width=95%}

**Theorem 20.3 (Odlyzko and te Riele, 1985).** Mertens' conjecture is false: $|M(x)|/\sqrt{x}$ exceeds 1.06 for infinitely many $x$, and is less than −1.009 for infinitely many $x$.

The proof does not exhibit a counterexample. It computes the first 2,000 zeros of $\zeta$ to 100 decimal places and uses them, through the explicit formula for $M(x)$ and a lattice-reduction algorithm, to show that the waves can conspire to push $M(x)/\sqrt{x}$ beyond ±1. The first counterexample is known to exceed $10^{16}$ and to lie below an enormous bound, about $\exp (1.59 \times  10^{40} )$. Like the sign of $\operatorname{li} (x) - \pi (x)$, it is a pattern that holds for every $x$ anyone will ever compute and is nevertheless false. It is now believed that $M(x)/\sqrt{x}$ is unbounded in both directions, growing about as fast as $\sqrt{\log  \log  \log  x}$, a growth so slow that it is invisible to computation.

## 20.3 Littlewood's theorem

**Theorem 20.4 (Littlewood, 1914).** The differences $\psi (x) - x$ and $\pi (x) - \operatorname{li} (x)$ each change sign infinitely often. More precisely, there is a constant $c > 0$ such that

$$
\psi(x) - x > c\,\sqrt{x}\,\log\log\log x \quad\text{and}\quad \psi(x) - x < -c\,\sqrt{x}\,\log\log\log x
$$

for arbitrarily large $x$, and similarly for $\pi (x) - \operatorname{li} (x)$ with $\sqrt{x}$ replaced by $\sqrt{x}/\log  x$.

*Outline of the proof.* If the Riemann Hypothesis is false, a zero with $\beta  > 1/2$ produces oscillations of size $x$ to the power $\beta  - \varepsilon$ by Theorem 19.2, which is more than enough. If the hypothesis is true, the explicit formula writes $(\psi (x) - x)/\sqrt{x}$ as a sum of waves $\cos (\gamma  \log  x - \arg  \rho )/|\rho |$. By Dirichlet's theorem on simultaneous approximation, one can find arbitrarily large $x$ for which the first $N$ phases $\gamma  \log  x$ are all close to multiples of $2\pi$, so that the first $N$ waves add constructively. Since the sum of $1/|\rho |$ diverges, roughly like $(\log  T)^{2}$, this makes the sum as large as $\log  \log  \log  x$. The case of $\pi (x) - \operatorname{li} (x)$ needs extra care, because of the offset $(1/2) \operatorname{li} (\sqrt{x})$ of §19.5, which the waves must overcome. $\blacksquare$

The proof shows that the sign changes exist but gives no information about where the first one is. That gap is the story of Skewes' number, told in §3.6: Skewes's first bound (1933) assumed the Riemann Hypothesis and used the explicit formula quantitatively; later work using thousands of computed zeros brought the bound down to about $1.4 \times  10^{316}$.

### Chebyshev's bias, explained

Rubinstein and Sarnak (1994) assumed the Riemann Hypothesis and the linear independence of the $\gamma$ over the rationals, and showed that $(\pi (x) - \operatorname{li} (x)) \log  x/\sqrt{x}$ has a limiting distribution on a logarithmic scale. Its mean is −1, from the offset $-(1/2) \operatorname{li} (\sqrt{x})$, and its fluctuations come from the waves. The proportion of $x$ for which $\pi (x) > \operatorname{li} (x)$, measured logarithmically, is about $2.6 \times  10^{-7}$: positive, as Littlewood requires, but tiny, which is why no one has ever seen it happen. The same analysis explains the prime races of §1.5, with the zeros of the $L$-function of $\chi _{4}$ in place of those of $\zeta$.

## 20.4 Primes in short intervals and prime gaps

The explicit formula with a truncation at height $T$ controls primes in intervals much shorter than the Prime Number Theorem can see.

**Theorem 20.5 (Cramér, 1920).** Assume the Riemann Hypothesis. Then for all large $x$ the interval $[x, x + C\sqrt{x} \log  x]$ contains a prime, for a suitable constant C. Consequently,

$$
p_{n+1} - p_n = O\!\left(\sqrt{p_n}\,\log p_n\right).
$$

*Idea.* Apply the truncated explicit formula at $x$ and at $x + h$, and subtract. The main terms differ by $h$; the sums over zeros differ by at most $\sqrt{x} (\log  x)^{2}$ times a factor that can be made small by choosing $T$ and averaging over a short range. When $h$ is a large multiple of $\sqrt{x} \log  x$, the main term wins, and $\psi (x + h) - \psi (x) > 0$, so there is a prime (or prime power, which can be dealt with) in between. $\blacksquare$

Even this conditional result falls short of the conjectured truth. The largest gaps actually observed are of size about $(\log  p)^{2}$, as Cramér's random model predicts (§3.4), and Legendre's conjecture of a prime between consecutive squares, which needs gaps below $2\sqrt{x}$, is not implied by the Riemann Hypothesis. The best unconditional result guarantees a prime in \[$x, x + x$ to the power 0.525\] (Baker, Harman and Pintz, 2001), using zero-density estimates (§18.3) as a substitute for the hypothesis.

### Primes in almost all short intervals

If one asks only that almost all intervals of a given length contain the expected number of primes, much more is known. Selberg (1943) showed, assuming the Riemann Hypothesis, that almost all intervals $[x, x + h]$ with $h$ a little larger than $(\log  x)^{2}$ contain about $h/\log  x$ primes. Unconditionally, the zero-density estimates of §18.3 give the same for $h$ a small power of $x$. These results are the reason the Riemann Hypothesis is sometimes described as "almost known on average": many of its consequences have been established for most $x$, without its full strength.

## 20.5 Equivalents without zeta

Some equivalent forms of the Riemann Hypothesis are statements about integers alone. They make the hypothesis accessible to anyone, and they show how deeply the zeros are embedded in elementary arithmetic.

### Robin's inequality

Let $\sigma (n)$ be the sum of the divisors of $n$. Gronwall showed in 1913 that the $\lim  \sup$ of $\sigma (n)/(n \log  \log  n)$ is $e^{\gamma }  \approx  1.781$.

**Theorem 20.6 (Robin, 1984).** The Riemann Hypothesis is equivalent to

$$
\sigma(n) < e^{\gamma}\,n\log\log n \qquad\text{for every } n > 5040.
$$

The number $5040 = 7!$ is the last of 27 small exceptions: $\sigma (5040) = 19{,}344$, while $e^{\gamma }  \cdot  5040 \cdot  \log  \log  5040 \approx  19{,}237$. At $n = 5041$ the inequality holds comfortably (5,113 against 19,241), and at the highly composite numbers 10,080, 55,440 and 720,720 it holds with margins of about 1–3%. If the Riemann Hypothesis is false, Robin showed that the inequality fails for infinitely many $n$, all of them "colossally abundant" numbers with very many divisors.

**Theorem 20.7 (Lagarias, 2002).** With $H_{n}  = 1 + 1/2 + \cdots  + 1/n$, the Riemann Hypothesis is equivalent to

$$
\sigma(n) \le H_n + e^{H_n}\log H_n \qquad\text{for every } n \ge 1.
$$

This form has no exceptions at all, and it involves only the harmonic numbers of Chapter 4 and the divisor sums of Chapter 1.

### Farey fractions

The **Farey sequence** of order $N$ lists the fractions in \[0, 1\] with denominator at most $N$, in increasing order. If there are $m$ of them, a perfectly even spacing would put the $k$-th at $k/m$. Let $D(N)$ be the sum of the absolute deviations of the actual fractions from these ideal positions.

**Theorem 20.8 (Franel and Landau, 1924).** The Riemann Hypothesis is equivalent to $D(N) = O(N$ to the power $1/2 + \varepsilon$) for every $\varepsilon  > 0$.

The even spacing of rational numbers, a question about fractions with no mention of primes, is controlled by the zeros of $\zeta$, through the Möbius function, which counts fractions in lowest terms.

### Redheffer's matrix

Let $A(n)$ be the $n \times  n$ matrix with entry 1 in position $(i, j)$ if $i$ divides $j$ or if $j = 1$, and 0 otherwise. Redheffer showed in 1977 that the determinant of $A(n)$ equals $M(n)$, the Mertens function. So, by Theorem 20.2, **the Riemann Hypothesis is equivalent to the determinant of a 0–1 matrix growing no faster than $n$ to the power $1/2 + \varepsilon$**, a statement that could be explained to a first-year student of linear algebra.

### What these equivalences show

None of these forms has led to a proof, and it is unlikely that one will: each is equivalent to the original by an argument that passes through $\zeta$ and its zeros, and attacking the elementary form directly means rediscovering that argument. Their value lies elsewhere. They show that the Riemann Hypothesis is not a technical statement about an obscure function but a statement about the regularity of the integers, visible in divisors, in fractions and in determinants.

## 20.6 Exercises

20.1 ◦ Using Schoenfeld's inequality, compute the interval in which $\pi (10^{12} )$ must lie if the Riemann Hypothesis is true, and check that the true value 37,607,912,018 lies in it.

20.2 • Prove the converse half of Theorem 20.1: if $\pi (x) = \operatorname{li} (x) + O(x$ to the power $1/2 + \varepsilon$) for every $\varepsilon$, then $\psi (x) = x + O(x$ to the power $1/2 + 2\varepsilon$), and hence the Riemann Hypothesis holds by Theorem 19.2.

20.3 ◦ Compute $M(x)$ for $x \le  50$ and verify that $|M(x)| < \sqrt{x}$ throughout.

20.4 • Prove the Mellin formula for $1/\zeta (s)$ in §20.2 from Theorem 11.11.

20.5 • Show that $M(x) = o(x)$ is equivalent to the Prime Number Theorem. (One direction: apply Newman's theorem to $M(e^{t} )e^{-t}$, using that $1/\zeta (s) - 0$ is holomorphic on a neighborhood of $\sigma  \ge  1$.)

20.6 • Show that the Riemann Hypothesis implies that the Dirichlet series of $\mu$ converges for every $s$ with $\sigma  > 1/2$, and that its sum there is $1/\zeta (s)$.

20.7 • Show that Mertens' conjecture $|M(x)| < \sqrt{x}$ would imply that all zeros of $\zeta$ are simple. (Hint: a multiple zero would produce, in the explicit formula for $M(x)$, a term growing like $\sqrt{x} \log  x$.)

20.8 ◦ Verify Robin's inequality for $n = 5041$, 10,080 and 55,440, and verify that it fails for $n = 5040$ and $n = 2520$.

20.9 • Show that $\sigma (n)/n$ is at most the product of $p/(p - 1)$ over the primes $p$ dividing $n$, and use Mertens' third theorem to show that $\sigma (n)/(n \log  \log  n)$ is bounded. (This is the easy half of Gronwall's theorem.)

20.10 • Write down the Redheffer matrix $A(4)$ and verify that its determinant is $M(4) = -1$.

20.11 • List the Farey sequence of order 5 and compute $D(5)$.

20.12 • Under the Riemann Hypothesis, show that for every $\varepsilon  > 0$ the interval \[$x, x + x$ to the power $1/2 + \varepsilon$\] contains a prime for all large $x$, using the truncated explicit formula.

20.13 \symstar{} Compute $M(x)/\sqrt{x}$ for $x$ up to $10^{8}$ and plot it. What are its maximum and minimum in this range, and where do they occur?

20.14 \symstar{} Find all $n \le  5040$ for which Robin's inequality fails, and confirm that there are 27 of them. What do they have in common?

20.15 \symstar{} (History.) Read A. Odlyzko and $H$. te Riele, "Disproof of the Mertens conjecture," *Journal für die reine und angewandte Mathematik* 357 (1985). Explain in outline how the lattice reduction algorithm was used.

## 20.7 Notes and further reading

**Equivalents.** P. Borwein, S. Choi, B. Rooney and A. Weirathmueller, eds., *The Riemann Hypothesis: A Resource for the Afficionado and Virtuoso Alike* (2008), collects dozens of equivalent forms with proofs, and reprints many of the original papers, including von Koch's, Robin's and Lagarias's. K. Broughan, *Equivalents of the Riemann Hypothesis* (2 vols., 2017), is the comprehensive reference.

**Specific results.** $H$. von Koch, "Sur la distribution des nombres premiers," *Acta Mathematica* 24 (1901). L. Schoenfeld, "Sharper bounds for the Chebyshev functions $\theta (x)$ and $\psi (x)$. II," *Mathematics of Computation* 30 (1976). G. Robin, "Grandes valeurs de la fonction somme des diviseurs et hypothèse de Riemann," *Journal de Mathématiques Pures et Appliquées* 63 (1984). J. C. Lagarias, "An elementary problem equivalent to the Riemann hypothesis," *American Mathematical Monthly* 109 (2002), is short and very readable.

**Littlewood and Skewes.** J. E. Littlewood, "Sur la distribution des nombres premiers," *Comptes Rendus* 158 (1914). Ingham's *The Distribution of Prime Numbers*, Chapter $V$, gives a complete proof of Littlewood's theorem. M. Rubinstein and P. Sarnak, "Chebyshev's bias," *Experimental Mathematics* 3 (1994).

**Looking ahead.** Chapter 21 counts the zeros of $\zeta$: it proves the Riemann–von Mangoldt formula for $N(T)$ with the argument principle, studies the error term $S(T)$, and bounds $\zeta$ inside the critical strip. Chapter 22 then computes zeros and uses them to rebuild the primes.

## Computational projects

**$P20.1$ Mertens' function.** Compute $M(x)$ up to $10^{8}$ with a segmented Möbius sieve and record the extremes of $M(x)/\sqrt{x}$. Are any of them beyond ±0.6?

**$P20.2$ Robin's inequality.** Find all $n \le  5040$ violating it (there are 27), and check it for the colossally abundant numbers up to $10^{15}$, which can be built from their prime factorizations without factoring.

**$P20.3$ Redheffer's matrix.** Compute det $A(n)$ for $n \le  300$ by exact integer elimination and compare with $M(n)$.


# Chapter 21. Counting the Zeros

How many zeros does $\zeta$ have up to a given height? Riemann stated the answer in 1859, and von Mangoldt proved it in 1905. The count grows like $(T/2\pi ) \log (T/2\pi )$, with an error that is remarkably small and irregular. This chapter proves the formula with the argument principle and the Stirling formula for $\Gamma$, studies the irregular error term $S(T)$, and bounds the size of $\zeta$ inside the critical strip, where the Lindelöf Hypothesis, a consequence of the Riemann Hypothesis, makes a prediction that is still far from proved. It ends with Turing's method, which turns the counting formula into a certificate that no zero has been missed, the step that makes numerical verification of the Riemann Hypothesis rigorous.

## 21.1 The Riemann–von Mangoldt formula

Let $N(T)$ denote the number of nontrivial zeros $\rho  = \beta  + i\gamma$ with $0 < \gamma  \le  T$, counted with multiplicity. (If $T$ is the height of a zero, the convention is to count it with half weight; we will avoid such $T$.)

**Theorem 21.1 (von Mangoldt, 1905).** For $T \ge  2$,

$$
N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + \frac78 + S(T) + O\!\left(\frac1T\right),
$$

where $S(T) = O(\log  T)$, and $S(T)$ is $(1/\pi )$ times the argument of $\zeta (1/2 +$ iT), obtained by continuous variation along the segments from 2 to 2 + iT and from 2 + iT to 1/2 + iT, starting with argument 0 at $s = 2$.

So the zeros get denser as one goes up the strip: near height $T$ there are about $(1/2\pi ) \log (T/2\pi )$ zeros per unit length, so their average spacing is $2\pi /\log (T/2\pi )$. At $T = 100$ the spacing is about 2.3; at $T = 10^{12}$ it is about 0.24.

### The formula against the data

Computing the exact zero counts and comparing with the smooth part of Theorem 21.1:

| $T$ | $N(T)$ | smooth part | difference, about $S(T)$ |
| --- | --- | --- | --- |
| 50 | 10 | 9.423 | 0.577 |
| 100 | 29 | 29.002 | −0.002 |
| 500 | 269 | 269.587 | −0.587 |
| 1,000 | 649 | 648.616 | 0.384 |
| 5,000 | 4,520 | 4,520.331 | −0.331 |
| 10,000 | 10,142 | 10,142.965 | −0.965 |

The smooth part, which grows to more than ten thousand, is never off by more than about one zero. That small, oscillating difference is $S(T)$.

## 21.2 Proof by the argument principle

The zeros of $\zeta$ in the strip up to height $T$ are the zeros of the entire function $\xi$ inside the rectangle $R$ with vertices −1, 2, 2 + iT and −1 + iT. By the argument principle (Theorem 8.16), $N(T)$ is $1/(2\pi )$ times the total change in the argument of $\xi$ around the boundary of $R$.

### Using the symmetries

$\xi$ is real on the real axis and has no zeros there, so its argument does not change along the bottom edge. By the functional equation $\xi (s) = \xi (1 - s)$ and the reflection $\xi (\bar{s} ) =$ conjugate of $\xi (s)$, the change of argument along the left half of the boundary, from 1/2 + iT to −1 + iT to −1, equals that along the right half, from 2 to 2 + iT to 1/2 + iT. So

$$
N(T) = \frac{1}{\pi}\,\Delta\arg\xi(s) \quad\text{along } 2 \to 2 + iT \to \tfrac12 + iT.
$$

### Splitting the factors

Write $\xi (s) = (1/2)s(s - 1) \cdot  \pi$ to the power $-s/2 \cdot  \Gamma (s/2) \cdot  \zeta (s)$ and add the changes of argument of each factor along the path:

- **$s(s - 1)$**: at $s = 1/2 +$ iT it equals $-T^{2}  - 1/4$, a negative real number, so the total change of argument from $s = 2$ is $\pi$.
- **$\pi$ to the power $-s/2$**: its argument at 1/2 + iT is $-(T/2) \log  \pi$.
- **$\Gamma (s/2)$**: its argument at 1/2 + iT is $\arg  \Gamma (1/4 +$ iT/2), which by the complex Stirling formula (Theorem 12.11) equals $(T/2) \log (T/2) - T/2 - \pi /8 + O(1/T)$.
- **$\zeta (s)$**: its change of argument is $\pi S(T)$, by the definition of $S(T)$.

The second and third combine into the **Riemann–Siegel theta function**, written $\vartheta _{\mathrm{RS}}$ to distinguish it from Jacobi's theta function $\vartheta$ of Chapter 16:

$$
\vartheta_{\mathrm{RS}}(T) = \arg\Gamma\!\left(\tfrac14 + \tfrac{iT}{2}\right) - \frac{T}{2}\log\pi = \frac{T}{2}\log\frac{T}{2\pi} - \frac{T}{2} - \frac{\pi}{8} + O\!\left(\frac1T\right).
$$

Collecting the terms and dividing by $\pi$,

$$
N(T) = \frac{\vartheta_{\mathrm{RS}}(T)}{\pi} + 1 + S(T) = \frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + \frac78 + S(T) + O\!\left(\frac1T\right),
$$

since $1 - 1/8 = 7/8$. This proves Theorem 21.1, apart from the bound on $S(T)$. The theta function $\vartheta _{\mathrm{RS}} (T)$ reappears in Chapter 22 as the phase that makes $\zeta$ real on the critical line.

### Bounding $S(T)$

On the segment from 2 + iT to 1/2 + iT, the argument of $\zeta$ can change by more than $\pi$ only if the real part of $\zeta$ vanishes somewhere in between. Following Backlund (1918), one bounds the number of zeros of $\operatorname{Re}  \zeta (\sigma  +$ iT) on that segment using Jensen's formula for the holomorphic function ($\zeta (s +$ iT$) + \overline{\zeta(\bar s + iT)} )/2$ on a disk around 2, together with the bound $|\zeta (s)| = O(|t|)$ of §12.1. The count is $O(\log  T)$, and so is $S(T)$. $\blacksquare$

## 21.3 The fluctuation $S(T)$

The function $S(T)$ jumps up by 1 at each zero, since $N(T)$ does, and decreases smoothly between zeros, at the rate $(1/2\pi ) \log (T/2\pi )$. It is the record of how the actual zeros deviate from their expected positions.

### What is known

- **Unconditionally**, $S(T) = O(\log  T)$ (Backlund, 1918), and its average is very small: the integral of $S(t)$ from 0 to $T$ is $O(\log  T)$ (Littlewood, 1924). So $S(T)$ oscillates around 0 and cannot stay positive or negative for long stretches.
- **On the Riemann Hypothesis**, $S(T) = O(\log  T/\log  \log  T)$ (Littlewood). Even this is believed to be far from the truth.
- **Statistically**, Selberg showed in 1946 that $S(t)$ for $t$ between $T$ and $2T$, divided by the square root of $(1/2\pi ^{2} ) \log  \log  T$, is distributed approximately like a standard normal random variable. Since $\log  \log  T$ grows extremely slowly (it is about 3.3 at $T = 10^{12}$), $S(T)$ is typically smaller than 1 in absolute value throughout any range that can be computed.

It is known that $S(T)$ is unbounded, and that it occasionally exceeds a small multiple of $(\log  T/\log  \log  T)$ to the power 1/3 in absolute value. Large values of $S(T)$, of size 3 or more, have been found only at very great heights. If the Riemann Hypothesis fails, the failure must be accompanied by irregularities in the zeros, and those are measured by $S(T)$. The slow growth of $\log  \log  T$ is one reason computation alone cannot settle the hypothesis.

![Computed for this book from the zeros found by Riemann–Siegel sign changes (Appendix $K$)](fig21.pdf){width=95%}

### Gram's law

The **Gram points** $g_{n}$ are defined by $\vartheta _{\mathrm{RS}} (g_{n} ) = n\pi$, for $n = -1$, 0, 1, 2, …: $g_{-1}  \approx  9.667$, $g_{0}  \approx  17.846$, $g_{1}  \approx  23.170$, $g_{2}  \approx  27.670$. Between consecutive Gram points, the smooth part of $N(T)$ increases by exactly 1. In 1903 Jørgen Gram observed that each interval $[g_{n} , g_{n+1} ]$ seemed to contain exactly one zero.

**Gram's law** fails, first at $g_{126}  \approx  282.455$ (Hutchinson, 1925), and it fails for a positive proportion of intervals; but it holds for about 66% of them, and its failures can be organized into short "Gram blocks" in which the count of zeros comes out right overall. Rosser's rule, which states that every Gram block contains as many zeros as it has intervals, holds far longer, but it too fails, first near the $13{,}999{,}526th$ Gram point, a violation found by computer in the 1970s. Both are excellent rules of thumb and neither is a theorem: one more pair of patterns, like those of §1.7, that hold for an enormous number of cases and then fail.

## 21.4 How large is $\zeta$ in the strip?

To the right of the strip, $\zeta$ is bounded on vertical lines (§7.6); to the left, it grows like a power of $|t|$ (§10.6). Inside the strip, the best bounds come from interpolating between the two edges, and the conjectured truth is much smaller than what can be proved.

### The convexity bound

For each real $\sigma$, let $\mu (\sigma )$ be the smallest exponent such that $\zeta (\sigma  +$ it$) = O(|t|$ to the power $\mu (\sigma ) + \varepsilon$) for every $\varepsilon  > 0$. Then:

- $\mu (\sigma ) = 0$ for $\sigma  > 1$, since $\zeta$ is bounded there, and also at $\sigma  = 1$, by Theorem 12.10 (logarithmic growth);
- $\mu (\sigma ) = 1/2 - \sigma$ for $\sigma  < 0$, by the functional equation and Stirling's formula (Exercise 17.6).

**Theorem 21.2 (Lindelöf, 1908).** $\mu (\sigma )$ is a convex, non-increasing function of $\sigma$. In particular,

$$
\mu(\sigma) \le \tfrac12(1 - \sigma) \quad (0 \le \sigma \le 1), \qquad \zeta\!\left(\tfrac12 + it\right) = O\!\left(|t|^{1/4 + \varepsilon}\right).
$$

The proof is the **Phragmén–Lindelöf principle**, a version of the maximum modulus principle (§8.5) for unbounded strips: a holomorphic function of moderate growth in a vertical strip, bounded by $|t|$ to the power a on the left edge and $|t|$ to the power $b$ on the right, is bounded by the linear interpolation of the exponents inside. The bound $|t|$ to the power 1/4 at $\sigma  = 1/2$ is called the **convexity bound**.

### Subconvexity and the Lindelöf Hypothesis

Any exponent smaller than 1/4 on the critical line is $a$ **subconvexity** bound, and such bounds require genuinely arithmetic input.

| Exponent $\mu (1/2)$ at most | Who |
| --- | --- |
| 1/4 (convexity) | Lindelöf (1908) |
| 1/6 | Hardy and Littlewood, using Weyl's method (1921) |
| $27/164 \approx  0.1646$ | Titchmarsh (1932) |
| $32/205 \approx  0.1561$ | Huxley (2005) |
| $13/84 \approx  0.1548$ | Bourgain (2017) |
| 0 (Lindelöf Hypothesis) | conjectured |

The **Lindelöf Hypothesis** states that $\mu (1/2) = 0$, that is, $\zeta (1/2 +$ it) grows more slowly than any positive power of $|t|$. It would follow from the Riemann Hypothesis, and it is equivalent to a statement about the distribution of zeros: that for each $\sigma  > 1/2$, the number of zeros with $\beta  > \sigma$ and $T < \gamma  \le  T + 1$ is $o(\log  T)$. A century of effort has brought the exponent down from 1/4 to 0.1548.

## 21.5 Turing's method

Numerical verification of the Riemann Hypothesis up to height $T$ finds sign changes of a real function on the critical line, each of which proves a zero there (§18.4). To be sure that no zero has been missed, the number of sign changes must be compared with $N(T)$. The formula of Theorem 21.1 is not precise enough on its own, because $S(T)$ is only known to be $O(\log  T)$, and evaluating $S(T)$ directly requires computing $\zeta$ off the critical line.

Alan Turing found a way around this in 1953. He proved an explicit bound for the average of $S(t)$ over a short interval:

$$
\left|\int_{T}^{T + h} S(t)\,dt\right| \le a + b\log T
$$

with explicit constants a and $b$, valid for all $T$ and $h$ in a suitable range. Suppose the computation has located, by sign changes, exactly $n + 1$ zeros up to a Gram point $g_{n}$, and continues past $g_{n}$ finding the zeros expected in the following Gram intervals. If zeros below $g_{n}$ had been missed, $N(t)$ would exceed the count of sign changes by at least 2 for all larger $t$, since missed zeros come in pairs: a zero off the line comes with its partner $1 - \bar{\rho}$ at the same height, and zeros on the line can escape detection only as a pair hiding between two sampled points. That would make $S(t)$ at least about 2 larger than expected over the whole following stretch, and its integral over a few Gram intervals would violate Turing's bound. So a modest amount of computation above $g_{n}$ certifies the count below it.

Turing's method, refined, is used in every modern verification, including the Platt–Trudgian record of §18.4. With it, the numerical evidence for the Riemann Hypothesis is not merely a list of zeros found on the line but a proof, for each verified height $T$, that every zero below $T$ is on the line.

## 21.6 Exercises

21.1 ◦ Use the smooth part of Theorem 21.1 to estimate the number of zeros up to heights $10^{6}$ and $3 \times  10^{12}$, and compare the second with the Platt–Trudgian count in §18.4.

21.2 ◦ Show that the average spacing between zeros near height $T$ is about $2\pi /\log (T/2\pi )$, and compute it at $T = 14$, $T = 10^{6}$ and $T = 10^{22}$.

21.3 • Verify the four contributions to the change of argument listed in §21.2, and check the arithmetic leading to the constant 7/8.

21.4 • Use the Stirling formula of Theorem 12.11 to derive the expansion of $\vartheta _{\mathrm{RS}} (T)$ in §21.2, including the constant $-\pi /8$.

21.5 • Show that $S(T)$ increases by the multiplicity of the zero at each height $\gamma$, and between zeros decreases with derivative $-(1/2\pi ) \log (T/2\pi ) + O(1/T^{2} )$.

21.6 • Show that $N(T + 1) - N(T) = O(\log  T)$, deducing it from Theorem 21.1 and the bound on $S(T)$. Compare with Exercise 17.12.

21.7 • Compute the Gram points $g_{0}$ through $g_{5}$ numerically, by solving $\vartheta _{\mathrm{RS}} (g) = n\pi$ with Newton's method, and check Gram's law for the zeros listed in Chapter 22.

21.8 • (Phragmén–Lindelöf, a special case.) Let $f$ be holomorphic and bounded on the strip $0 \le  \operatorname{Re}  s \le  1$, with $|f| \le  1$ on the two boundary lines. Show that $|f| \le  1$ throughout the strip, by applying the maximum principle to $f(s)\exp (\varepsilon s^{2} )$ on large rectangles and letting $\varepsilon  \to  0$.

21.9 • Deduce the convexity bound $\zeta (1/2 +$ it$) = O(|t|$ to the power $1/4 + \varepsilon$) from the special case in Exercise 21.8, applied to a suitable normalization of $\zeta$ on the strip $-\varepsilon  \le  \sigma  \le  1 + \varepsilon$.

21.10 • Show that the Riemann Hypothesis implies the Lindelöf Hypothesis in the weak form: if all zeros lie on the critical line, then $\log  \zeta (s)$ is holomorphic for $\sigma  > 1/2$, and bounds for its real part can be interpolated. (This is a guided reading exercise; see Titchmarsh, Chapter XIV.)

21.11 \symstar{} Compute $N(T)$ for $T$ up to 1,000 and plot $S(T) = N(T) -$ (smooth part). What is the largest value of $|S(T)|$ you find?

21.12 \symstar{} Find the first failure of Gram's law, near $g_{126}$, by computing the sign of $Z$ at the Gram points from $g_{120}$ to $g_{130}$.

21.13 \symstar{} (History.) Read about Hutchinson's 1925 computation of the first 138 zeros and his discovery of the first failure of Gram's law. What methods were available to him?

## 21.7 Notes and further reading

**Counting zeros.** Titchmarsh's *Theory of the Riemann Zeta-Function*, Chapter IX, proves Theorem 21.1 and the results on $S(T)$, and Chapter XIV develops the consequences of the Riemann and Lindelöf Hypotheses for $S(T)$ and for the growth of $\zeta$. H. M. Edwards, *Riemann's Zeta Function*, Chapters 6–8, explains Gram points, Rosser's rule and Turing's method in detail and with worked numbers.

**$S(T)$ and Selberg's theorem.** A. Selberg, "Contributions to the theory of the Riemann zeta-function," *Archiv for Mathematik og Naturvidenskab* 48 (1946). For large values of $S(T)$, see A. Bondarenko and K. Seip, "Extreme values of the Riemann zeta function and its argument," *Mathematische Annalen* 372 (2018).

**Turing's method.** A. M. Turing, "Some calculations of the Riemann zeta-function," *Proceedings of the London Mathematical Society* (3) 3 (1953). D. Hejhal and A. Odlyzko, "Alan Turing and the Riemann zeta function," in *Alan Turing: His Work and Impact* (2013), tells the story, including Turing's unpublished attempt to build a special-purpose machine for computing $\zeta$.

**Subconvexity.** J. Bourgain, "Decoupling, exponential sums and the Riemann zeta function," *Journal of the American Mathematical Society* 30 (2017), contains the exponent 13/84.

**Looking ahead.** Chapter 22 computes the zeros of $\zeta$ explicitly. It introduces Hardy's real function $Z(t)$, uses the Riemann–Siegel formula to evaluate it, locates the first zeros, and uses them to rebuild the prime-counting function, bringing the book back to the question it started with.

## Computational projects

**$P21.1$ Gram's law.** Compute the Gram points up to $g_{1000}$ and the sign of $Z$ at each. Find every failure of Gram's law in this range, and check that Rosser's rule holds.

**$P21.2$ The convexity bound.** Compute $|\zeta (1/2 +$ it$)|/t$ to the power 1/4 for $t$ up to $10^{4}$ (with `$Z$`). How large does the ratio get, and does it look bounded?


# Chapter 22. Computing Zeros and Rebuilding the Primes

The book ends where it began, with explicit numbers. This chapter computes the first zero of $\zeta$ three ways, with tools from Chapters 12, 17 and 21, maps the first ten zeros, and then runs Riemann's explicit formula in reverse: from 100 zeros, it rebuilds every prime up to 30, and from them the staircase of $\pi (x)$ that Gauss studied as a teenager.

Every number below was computed for this book in Python with the mpmath library and can be reproduced; Exercises 22.1–22.6 ask the reader to do so.

## 22.1 Hardy's $Z$ function

On the critical line, $\zeta$ is complex-valued, but removing a known phase makes it real. Zeros on the line then appear as sign changes of a real function, which can be detected with certainty.

**Definition 22.1.** For real $t$, let $\vartheta _{\mathrm{RS}} (t)$ be the Riemann–Siegel theta function of §21.2, and define

$$
Z(t) = e^{i\vartheta_{\mathrm{RS}}(t)}\,\zeta\!\left(\tfrac12 + it\right).
$$

**Theorem 22.2.** $Z(t)$ is real for every real $t$, $|Z(t)| = |\zeta (1/2 +$ it)|, and the zeros of $Z$ are exactly the heights $\gamma$ of the zeros of $\zeta$ on the critical line, with the same multiplicities.

*Proof.* By Theorem 17.7, $\xi (1/2 +$ it) is real. Writing $\xi  = (1/2)s(s - 1) \pi$ to the power $-s/2 \Gamma (s/2) \zeta (s)$ at $s = 1/2 +$ it, the factor $(1/2)s(s - 1) = -(1/2)(t^{2}  + 1/4)$ is real, and the factor $\pi$ to the power $-s/2 \Gamma (s/2)$ has modulus $|\Gamma (1/4 +$ it$/2)| \pi$ to the power −1/4 and argument exactly $\vartheta _{\mathrm{RS}} (t)$. So $\zeta (1/2 +$ it) equals a real number times $\exp (-i\vartheta _{\mathrm{RS}} (t))$, and $Z(t)$ is real. The other statements follow because $\exp (i\vartheta _{\mathrm{RS}} (t))$ has modulus 1. $\blacksquare$

The function $Z$ was introduced by Hardy in his 1914 proof that $\zeta$ has infinitely many zeros on the line (Exercise 18.6). Its sign changes are the basis of every numerical verification of the Riemann Hypothesis (§18.4 and §21.5).

## 22.2 Finding the first zero

### With the alternating series

By §12.2, $\zeta (s)$ and $\eta (s)$ have the same zeros in the strip, and $\eta$ is given by a convergent series. Take $s = 1/2 + 14.134725i$, the height claimed for the first zero, and sum the series:

| Terms summed | Partial sum of $\eta (s)$ |
| --- | --- |
| 10 | $0.0581 + 0.1867i$ |
| 100 | $0.0345 + 0.0362i$ |
| 1,000 | $0.0153 - 0.0040i$ |
| 2,000 | $-0.0091 + 0.0066i$ |
| 1,000, averaged once | $0.000033 + 0.000107i$ |
| 1,000, averaged twice | $-0.0000007 + 0.0000003i$ |

The raw partial sums converge slowly, because $|n^{-s} | = n$ to the power −1/2. Averaging consecutive partial sums, which straddle the limit, improves the accuracy a hundredfold, and averaging again gains another factor of a hundred (Exercise 12.5). After 1,000 terms averaged twice, $|\eta (s)|$ is below $10^{-6}$. A zero is there, or very nearly there.

![Computed for this book in double precision · the first 80 partial sums](fig22c.pdf){width=95%}

### With a sign change

A small value suggests a zero but does not prove one. Hardy's function does better. Computing $\zeta (1/2 + 14i) = 0.0222 - 0.1033i$, with modulus 0.1056, and attaching the phase,

$$
Z(14) = -0.1056, \qquad Z(14.5) = +0.2974.
$$

Since $Z$ is continuous and real, it vanishes between 14 and 14.5. This *proves* that $\zeta$ has a zero on the critical line in that interval (with rigorous rounding control, it is a complete proof). Five bisection steps narrow the interval to \[14.1328, 14.1406\], and continuing gives

$$
\gamma_1 = 14.134725141734693790\ldots
$$

## 22.3 The Riemann–Siegel formula

In 1932 Carl Ludwig Siegel studied Riemann's unpublished notes in the Göttingen library and found, among pages of calculation, a formula for $Z(t)$ far more efficient than Euler–Maclaurin summation. Riemann had used it, decades before computers, to locate the first few zeros.

**Theorem 22.3 (Riemann–Siegel formula).** For $t > 0$, let $N = \lfloor \sqrt{t/2\pi }\rfloor$ and $p = \sqrt{t/2\pi } -$ N. Then

$$
Z(t) = 2\sum_{n=1}^{N}\frac{\cos\big(\vartheta_{\mathrm{RS}}(t) - t\log n\big)}{\sqrt{n}} \;+\; (-1)^{N-1}\left(\frac{t}{2\pi}\right)^{-1/4}\Psi(p) + O\!\left(t^{-3/4}\right), \qquad \Psi(p) = \frac{\cos 2\pi\big(p^2 - p - \tfrac{1}{16}\big)}{\cos 2\pi p}.
$$

The main sum has only about $\sqrt{t/2\pi }$ terms, where Euler–Maclaurin needs about $t/2\pi$. Further correction terms, also found in Riemann's notes, reduce the error to any desired power of $t$. The theta function is computed from its expansion $\vartheta _{\mathrm{RS}} (t) \approx  (t/2) \log (t/2\pi ) - t/2 - \pi /8 + 1/(48t)$, which is already accurate to $5 \times  10^{-7}$ at $t = 14$.

**Near the first zero, $N = 1$**, so the formula is a single cosine plus one correction term, which can be evaluated by hand:

| $t$ | $\vartheta _{\mathrm{RS}} (t)$ | main term $2 \cos  \vartheta _{\mathrm{RS}} (t)$ | with correction | true $Z(t)$ |
| --- | --- | --- | --- | --- |
| 14 | −1.782949 | −0.4211 | −0.1078 | −0.1056 |
| 14.5 | −1.578293 | −0.0150 | 0.2960 | 0.2974 |

Solving for the zero with the main term alone gives $t \approx  14.518$, off by 0.38. Including the single correction term gives **$t \approx  14.1372$**, within 0.0025 of the true value: an afternoon's work with tables of logarithms and cosines.

Every large-scale verification of the Riemann Hypothesis uses the Riemann–Siegel formula, now accelerated by the Odlyzko–Schönhage algorithm (1988), which evaluates the main sum at many points simultaneously using the fast Fourier transform.

## 22.4 The first zeros

The chart below plots $Z(t)$ for $0 \le  t \le  50$. Each crossing of the axis is a zero of $\zeta$ on the critical line.

| $n$ | $\gamma _{n}$ | $n$ | $\gamma _{n}$ |
| --- | --- | --- | --- |
| 1 | 14.134725 | 6 | 37.586178 |
| 2 | 21.022040 | 7 | 40.918719 |
| 3 | 25.010858 | 8 | 43.327073 |
| 4 | 30.424876 | 9 | 48.005151 |
| 5 | 32.935062 | 10 | 49.773832 |

The Riemann–von Mangoldt formula (Theorem 21.1) predicts $N(50) \approx  9.4$; there are exactly 10 zeros up to height 50, all on the line, all simple. The count is certified by Turing's method (§21.5): no zero off the line is hiding among them.

### Lehmer's phenomenon

The zeros are usually separated by about the average spacing $2\pi /\log (t/2\pi )$, but occasionally two come extraordinarily close. Near $t \approx  7005.06$, D. H. Lehmer found in 1956 a pair of zeros so close that $Z$ barely crosses the axis between them: $Z$ rises to a tiny positive maximum and falls back. Such **Lehmer pairs** recur at greater heights, ever closer. If the Riemann Hypothesis were false, a quartet of zeros leaving the line would first look like a Lehmer pair whose maximum fails to reach zero, so these near-misses are watched closely. They are also connected, through work of Csordas, Newman, Smith and Varga, to the de Bruijn–Newman constant $\Lambda$, which Rodgers and Tao proved in 2018 is at least 0, so that the Riemann Hypothesis, which is equivalent to $\Lambda  \le  0$, is "barely true" if true at all.

![Computed for this book with the Riemann–Siegel formula (Appendix $K$), step 0.008](fig22d.pdf){width=95%}

![Computed with mpmath $1.3 \cdot  Z(t)$ sampled every 0.25; zeros located by linear interpolation](fig22a.pdf){width=95%}

## 22.5 Rebuilding the primes from the zeros

Riemann's explicit formula of §19.5 can be run in reverse: from the zeros, compute the primes. For $y \ge  2$ define

$$
J(y) = \operatorname{li}(y) - \sum_{\rho}\operatorname{li}\!\left(y^{\rho}\right) - \log 2 + \int_y^{\infty}\frac{dt}{t\,(t^2 - 1)\log t},
$$

and $J(y) = 0$ for $y < 2$. Then the prime-counting function, normalized to take the average value at each jump, is

$$
\pi_0(x) = \sum_{n \ge 1}\frac{\mu(n)}{n}\,J\!\left(x^{1/n}\right),
$$

a finite sum, since $J$ vanishes once the $n$-th root of $x$ is below 2. Truncating the sum over zeros to the first $K$ pairs $\rho$, $\bar{\rho}$ gives a smooth approximation to the staircase $\pi (x)$. Measured at the half-integers between 2 and 100, away from the jumps:

| Zeros used (pairs) | largest error | average error |
| --- | --- | --- |
| 0 | 0.98 | 0.32 |
| 10 | 0.61 | 0.19 |
| 100 | 0.17 | 0.05 |

With no zeros, the approximation is Riemann's smooth function, essentially $R(x)$ of §3.6: it tracks $\pi (x)$ but cannot jump. Each pair of zeros adds one wave, and with 100 pairs the curve has learned where the primes are. At $x = 2$, 11, 21, 50 and 100 it gives 0.507, 4.491, 7.987, 14.998 and 24.915, against the exact values 0.5, 4.5, 8, 15 and 25. The chart shows the reconstruction for $2 \le  x \le  30$: the curve with 100 pairs of zeros climbs each step of the staircase at a prime and stays flat between them.

![Computed with mpmath 1.3 from the first 100 zeros · Riemann’s formula sampled every 0.5](fig22b.pdf){width=95%}

## 22.6 Epilogue: back to Gauss

Around 1792, Gauss counted primes in blocks of a thousand and guessed that their density near $x$ is $1/\log  x$. This book has followed that guess through two centuries.

The guess is true: $\pi (x) \sim  \operatorname{li} (x)$, the Prime Number Theorem of Chapter 15, which rests on the pole of $\zeta$ at $s = 1$ and the absence of zeros on the line $\sigma  = 1$. Its accuracy is governed by the remaining zeros: the error $\pi (x) - \operatorname{li} (x)$ is a sum of waves, one for each zero, and its size is fixed by the largest real part of a zero (Chapter 19). If all the zeros lie on the critical line, as every one of more than twelve trillion computed so far does, then the error is about $\sqrt{x} \log  x$, the smallest possible, and Gauss's guess is as good as any approximation of its kind could be. And the zeros do more than control the error: as the chart above shows, they encode each individual prime.

Whether every zero lies on the line is the Riemann Hypothesis. It remains open. Riemann's remark of 1859 that it is "very probable" still describes the state of knowledge, and the reader who has come this far knows exactly what it would take to settle it, and why no one yet has.

## 22.7 Exercises

22.1 ◦ Using $\eta$ with double averaging, compute $\zeta (1/2 + 21.022040i)$ and confirm that it is nearly 0.

22.2 ◦ Evaluate the Riemann–Siegel main term and first correction by hand (with a calculator) at $t = 21$ and $t = 21.5$, and locate the second zero to two decimal places.

22.3 • Program the Riemann–Siegel formula with the first correction term and find all zeros with $0 < t < 100$ by sign changes of Z. Confirm that there are 29, matching $N(100)$.

22.4 • Compute the Gram points $g_{-1}$, $g_{0}$, …, $g_{10}$ and check Gram's law (§21.3) for the first ten zeros.

22.5 • Use von Mangoldt's explicit formula with the first ten pairs of zeros to approximate $\psi (100)$, and compare with the exact value 94.045 and with the table of §19.3.

22.6 • Compute Riemann's $R(x)$ and compare it with $\pi (x)$ and $\operatorname{li} (x)$ for $x = 10^{3}$, $10^{6}$ and $10^{9}$, using the values of Chapter 3. Which is closest at each $x$?

22.7 • Show that $\vartheta _{\mathrm{RS}} (t)$ is increasing for $t \ge  7$, and that its derivative is about $(1/2) \log (t/2\pi )$. Explain why this means the phase of $\zeta (1/2 +$ it) rotates faster as $t$ grows.

22.8 • Prove the claim in §22.1 that the argument of $\pi$ to the power $-s/2 \Gamma (s/2)$ at $s = 1/2 +$ it equals $\vartheta _{\mathrm{RS}} (t)$.

22.9 \symstar{} (Lehmer's phenomenon.) Locate the two zeros near $t \approx  7005.06$ and the small maximum of $Z$ between them. How large is that maximum?

22.10 \symstar{} Reproduce the chart of §22.5 using 1,000 zeros (Odlyzko's tables of zeros are freely available). How small does the largest error between primes become for $2 \le  x \le  100$?

22.11 \symstar{} Plot $Z(t)$ for $t$ near $10^{6}$ over an interval of length 10, and compare the spacings of its zeros with the average spacing $2\pi /\log (t/2\pi )$.

22.12 \symstar{} (History.) Read C. L. Siegel, "Über Riemanns Nachlass zur analytischen Zahlentheorie" (1932), or Edwards's account of it in *Riemann's Zeta Function*, Chapter 7. What do Riemann's notes show about how he computed, and what did they reveal about the extent of his unpublished knowledge?

## 22.8 Notes and further reading

**Computing $\zeta$.** H. M. Edwards, *Riemann's Zeta Function*, Chapters 6–8, is the classic account of Euler–Maclaurin and Riemann–Siegel computation, with worked examples at the level of §22.3. A. M. Odlyzko and A. Schönhage, "Fast algorithms for multiple evaluations of the Riemann zeta function," *Transactions of the American Mathematical Society* 309 (1988), describes the algorithm behind modern records. The mpmath library documentation describes the methods used for the numbers in this chapter.

**Lehmer pairs and the de Bruijn–Newman constant.** D. H. Lehmer, "On the roots of the Riemann zeta-function," *Acta Mathematica* 95 (1956). B. Rodgers and T. Tao, "The de Bruijn–Newman constant is non-negative," *Forum of Mathematics, Pi* 8 (2020). A Polymath project in 2018–19 showed the constant is at most 0.22.

**Primes from zeros.** H. Riesel and G. Göhl, "Some calculations related to Riemann's prime number formula," *Mathematics of Computation* 24 (1970), carried out reconstructions like that of §22.5. B. Mazur and W. Stein, *Prime Numbers and the Riemann Hypothesis* (2016), shows many such pictures.

**Where to go next.** For analytic number theory beyond this book: H. Davenport, *Multiplicative Number Theory*, for primes in progressions and the large sieve; H. L. Montgomery and R. C. Vaughan, *Multiplicative Number Theory $I$*, for a modern, thorough treatment; H. Iwaniec and E. Kowalski, *Analytic Number Theory*, for the research frontier; and E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, for everything known about $\zeta$ itself.

## Computational projects

**$P22.1$ Many zeros.** Use `zeros(100, 5000)` to find the zeros between heights 100 and 5,000, confirm that there are $N(5000) - N(100) = 4{,}491$ of them, and reproduce the spacing histogram of Appendix $H$.

**$P22.2$ Rebuilding $\pi (x)$.** With mpmath, implement Riemann's formula of §22.5 using `$ei$(rho * $\log (x)$)` for $\operatorname{li} (x$ to the power $\rho$), and reproduce the table of errors for 0, 10 and 100 pairs of zeros.

**$P22.3$ Hunting Lehmer pairs.** Among your zeros up to height 5,000, find the pair with the smallest normalized spacing, and plot $Z$ between them.



```{=latex}
\part*{Appendices}\addcontentsline{toc}{part}{Appendices}
```


# Appendix A. Ideals and Dedekind Zeta Functions

This appendix expands the remarks at the end of §1.2. It explains in which number systems Euclid's lemma holds, how Kummer and Dedekind restored unique factorization where it fails, and how the zeta function generalizes to those systems, with an Euler product over prime ideals and a residue at $s = 1$ that measures the failure of unique factorization.

## A.1 Irreducibles and primes

Let $R$ be an **integral domain**: a commutative ring with 1 in which $ab = 0$ forces $a = 0$ or $b = 0$. $A$ **unit** is an element with a multiplicative inverse. A non-zero non-unit $p$ is **irreducible** if it cannot be written as ab with neither factor a unit, and **prime** if $p | ab$ implies $p | a$ or $p | b$. Every prime is irreducible (Exercise 1.32). The question is when the converse holds.

| Structure | What it has | Euclid's lemma for irreducibles | Examples |
| --- | --- | --- | --- |
| Euclidean domain | a division algorithm | holds, via Bézout | $\mathbb{Z}$, $k[x]$, the Gaussian integers $\mathbb{Z} [i]$ |
| Principal ideal domain | every ideal generated by one element | holds, via Bézout | the above, and $\mathbb{Z} [(1 + \sqrt{-}19)/2]$ |
| Unique factorization domain | unique factorization into irreducibles | holds, though Bézout may fail | $\mathbb{Z} [x]$, $k[x, y]$ |
| GCD domain | greatest common divisors always exist | holds | the above, and some rings without factorizations |

In $\mathbb{Z} [x]$, the elements 2 and $x$ have greatest common divisor 1, but no combination $2f + xg$ equals 1, since its constant term is even. Euclid's lemma holds nonetheless, because $\mathbb{Z} [x]$ has unique factorization (Gauss's lemma). In any ring in which every element factors into irreducibles, Euclid's lemma for irreducibles is equivalent to unique factorization (Exercise 1.33).

Three failures illustrate the boundary: Hilbert's numbers (§1.2), the ring $\mathbb{Z} [\sqrt{-}5]$, where $6 = 2 \cdot  3 = (1 + \sqrt{-}5)(1 - \sqrt{-}5)$, and the ring $k[x^{2} , x^{3} ]$ of polynomials without an $x$ term, where $x^{2}$ divides $x^{3}  \cdot  x^{3}  = x^{2}  \cdot  x^{4}$ but not $x^{3}$.

## A.2 Ideals and Dedekind domains

An **ideal** of $R$ is a subset closed under addition and under multiplication by elements of $R$; the ideal $(a)$ generated by a is the set of multiples of a. Ideals can be multiplied, and an ideal $P \ne  R$ is **prime** if, whenever $P$ contains a product IJ of ideals, it contains I or J. For principal ideals this is exactly Euclid's lemma.

The rings of integers of number fields, such as $\mathbb{Z} [i]$ and $\mathbb{Z} [\sqrt{-}5]$, are **Dedekind domains**, and in them:

**Theorem A.1 (Dedekind, 1871).** Every non-zero ideal is a product of prime ideals, uniquely up to order.

In $\mathbb{Z} [\sqrt{-}5]$, with $\mathfrak{p} _{2}  = (2, 1 + \sqrt{-}5)$, $\mathfrak{p} _{3}  = (3, 1 + \sqrt{-}5)$ and $\mathfrak{p} _{3} ' = (3, 1 - \sqrt{-}5)$,

$$
(6) = \mathfrak{p}_2^{\,2}\,\mathfrak{p}_3\,\mathfrak{p}_3', \qquad (2) = \mathfrak{p}_2^{\,2}, \quad (3) = \mathfrak{p}_3\mathfrak{p}_3', \quad (1 + \sqrt{-5}) = \mathfrak{p}_2\mathfrak{p}_3, \quad (1 - \sqrt{-5}) = \mathfrak{p}_2\mathfrak{p}_3'.
$$

The two factorizations of 6 into elements are two groupings of the same four prime ideals, none of which is principal. Kummer had invented this idea in 1847, as "ideal numbers," to repair Lamé's proof of Fermat's Last Theorem; Dedekind's ideals made it precise.

The **class group** is the group of ideals modulo principal ideals. It is finite, and its order, the **class number** $h$, measures how far unique factorization fails: $h = 1$ exactly when the ring has unique factorization. For $\mathbb{Z} [\sqrt{-}5]$, $h = 2$. For $\mathbb{Z} [i]$, $h = 1$, and the prime ideals are described by Fermat's theorem on sums of two squares (compare Lemma 1.12): a rational prime $p \equiv  1 \pmod{4}$ splits into two prime ideals $(p = a^{2}  + b^{2}  = (a + bi)(a - bi))$, a prime $p \equiv  3 \pmod{4}$ stays prime, and $2 = -i(1 + i)^{2}$ ramifies.

## A.3 Dedekind zeta functions

For a number field $K$ with ring of integers $O$, the **Dedekind zeta function** is

$$
\zeta_K(s) = \sum_{\mathfrak{a}} \frac{1}{N(\mathfrak{a})^s} = \prod_{\mathfrak{p}} \frac{1}{1 - N(\mathfrak{p})^{-s}} \qquad (\sigma > 1),
$$

the sum over non-zero ideals and the product over prime ideals, where the norm $N(\mathfrak{a} )$ is the number of elements of $O/\mathfrak{a}$. The Euler product is exactly Theorem A.1, as Euler's product for $\zeta$ was exactly the Fundamental Theorem of Arithmetic.

For $K = \mathbb{Q} (i)$, the splitting behavior of primes gives $\zeta _{K} (s) = \zeta (s) L(s, \chi _{4} )$, with $\chi _{4}$ the character $\mathbin{\mathrm{mod}}  4$ of §11.1 (Exercise A.4). Comparing coefficients, the number of ideals of norm $n$, which is one quarter of the number of ways to write $n$ as a sum of two squares, equals the sum of $\chi _{4} (d)$ over the divisors $d$ of $n$.

Hecke proved in 1917 that every $\zeta _{K}$ continues to $\mathbb{C}$ with a single simple pole at $s = 1$ and a functional equation relating $s$ and $1 - s$. Its residue at $s = 1$ is given by the **analytic class number formula**:

$$
\operatorname{Res}_{s=1}\zeta_K(s) = \frac{2^{r_1}(2\pi)^{r_2}\,h\,R}{w\,\sqrt{|D|}},
$$

where $r_{1}$ and $r_{2}$ count the real and complex embeddings of $K$, $R$ is the regulator, $w$ is the number of roots of unity in $K$, and $D$ is the discriminant. For $\mathbb{Q} (i)$, with $r_{1}  = 0$, $r_{2}  = 1$, $h = 1$, $R = 1$, $w = 4$ and $D = -4$, this gives $\pi /4$, which is $L(1, \chi _{4} )$, Leibniz's series. The residue at the pole, the analytic quantity that gave the Prime Number Theorem in Chapter 15, here encodes the failure of unique factorization.

The **Extended Riemann Hypothesis** asserts that the nontrivial zeros of every $\zeta _{K}$ lie on the critical line. It would have many consequences, including efficient algorithms for computing class groups and a deterministic polynomial-time primality test (Appendix $J$).

## A.4 Exercises

A.1 • Show that the ideals $\mathfrak{p} _{2}  = (2, 1 + \sqrt{-}5)$ and $\mathfrak{p} _{3}  = (3, 1 + \sqrt{-}5)$ satisfy $\mathfrak{p} _{2} ^{2}  = (2)$ and $\mathfrak{p} _{3} \mathfrak{p} _{3} ' = (3)$, and that $\mathfrak{p} _{2} \mathfrak{p} _{3}  = (1 + \sqrt{-}5)$. Use the norm $a^{2}  + 5b^{2}$ to show that $\mathfrak{p} _{2}$ is not principal.

A.2 • Show that 2, 3 and 1 ± √−5 are irreducible in $\mathbb{Z} [\sqrt{-}5]$ but not prime.

A.3 ◦ Factor 5, 13 and 65 into Gaussian primes. In how many ways is 65 a sum of two squares?

A.4 • Show that $\zeta _{K} (s) = \zeta (s)L(s, \chi _{4} )$ for $K = \mathbb{Q} (i)$, by comparing Euler factors at $p = 2$, at $p \equiv  1 \pmod{4}$ and at $p \equiv  3 \pmod{4}$.

A.5 \symstar{} Read about the class number one problem for imaginary quadratic fields, solved by Heegner, Baker and Stark. What does it have to do with Euler's polynomial $n^{2}  + n + 41$ (§1.7)?

## A.5 Notes

K. Ireland and M. Rosen, *$A$ Classical Introduction to Modern Number Theory*, Chapters 12–13, and D. A. Marcus, *Number Fields* (1977; $2nd$ ed. 2018), introduce rings of integers, ideals and Dedekind zeta functions gently. The history of Kummer's ideal numbers and Lamé's error is told in H. M. Edwards, *Fermat's Last Theorem* (1977).


# Appendix B. Bernoulli Numbers and Regular Primes

The values $\zeta (-1)$, $\zeta (-3)$, $\zeta (-5)$, … are rational numbers built from Bernoulli numbers (Theorem 12.9). Kummer discovered in the 1840s that their numerators know which primes break unique factorization in the rings of cyclotomic integers, and therefore for which exponents his methods prove Fermat's Last Theorem. This appendix tells that story, which links the zeta function of Part IV to the failure of unique factorization in Appendix A.

## B.1 Bernoulli numbers revisited

Recall from §12.3 that the Bernoulli numbers are defined by $t/(e^{t}  - 1) = \sum  B_{n}  t^{n} /n!$, and that $\zeta (1 - 2k) = -B_{2k} /(2k)$. The first few are

$$
B_2 = \tfrac16,\quad B_4 = -\tfrac1{30},\quad B_6 = \tfrac1{42},\quad B_8 = -\tfrac1{30},\quad B_{10} = \tfrac5{66},\quad B_{12} = -\tfrac{691}{2730},\quad B_{14} = \tfrac76.
$$

Their denominators are completely understood.

**Theorem B.1 (von Staudt and Clausen, 1840).** $B_{2k}$ plus the sum of $1/p$ over all primes $p$ with $(p - 1) | 2k$ is an integer. In particular the denominator of $B_{2k}$ is the product of those primes.

For example, for $2k = 12$ the primes are 2, 3, 5, 7 and 13, whose product is 2730. The numerators are mysterious. The prime 691 appearing in $B_{12}$ shows up elsewhere too, famously in Ramanujan's congruence for the coefficients of the modular form $\Delta$, one of the first hints of the connections developed in §16.5.

## B.2 Kummer and Fermat's Last Theorem

To study $x^{p}  + y^{p}  = z^{p}$ for an odd prime $p$, factor the left side in the ring $\mathbb{Z} [\zeta _{p} ]$ generated by a primitive $p$-th root of unity:

$$
x^p + y^p = (x + y)(x + \zeta_p y)(x + \zeta_p^2 y)\cdots(x + \zeta_p^{p-1}y).
$$

If $\mathbb{Z} [\zeta _{p} ]$ had unique factorization, a short argument would show that each factor is nearly a $p$-th power, and a contradiction would follow. Lamé's 1847 announcement assumed exactly this. It fails: the first case is $p = 23$. Kummer showed that a weaker condition suffices.

**Definition B.2.** An odd prime $p$ is **regular** if it does not divide the class number of $\mathbb{Q} (\zeta _{p} )$ (Appendix A). Otherwise it is **irregular**.

**Theorem B.3 (Kummer, 1850).** If $p$ is regular, then $x^{p}  + y^{p}  = z^{p}$ has no solutions in positive integers.

The miracle is that regularity can be read off from the zeta function:

**Theorem B.4 (Kummer's criterion).** An odd prime $p$ is regular if and only if $p$ divides none of the numerators of $B_{2}$, $B_{4}$, …, up to the Bernoulli number with index $p - 3$. Equivalently, $p$ divides none of the numerators of $\zeta (-1)$, $\zeta (-3)$, …, $\zeta (4 - p)$.

The irregular primes below 200 are

$$
37,\ 59,\ 67,\ 101,\ 103,\ 131,\ 149,\ 157.
$$

For instance, 37 is irregular because the numerator of $B_{32}$ is $7{,}709{,}321{,}041{,}217 = 37 \times  683 \times  305{,}065{,}927$. Jensen proved in 1915 that there are infinitely many irregular primes. Whether there are infinitely many regular primes is unknown, although heuristics predict that a proportion of about $e^{-1/2}  \approx  61\%$ of all primes are regular. Fermat's Last Theorem was finally proved in full by Wiles in 1995, by an entirely different route through modular forms.

## B.3 The $p$-adic zeta function

Kummer also found congruences among the Bernoulli numbers: if $k \equiv  k' \pmod{p - 1}$, and $p - 1$ does not divide $k$, then $B_{k} /k \equiv  B_{k} '/k' \pmod{p}$, and similar congruences hold modulo higher powers of $p$. In 1964 Kubota and Leopoldt reinterpreted these **Kummer congruences** as the statement that the values $\zeta (1 - k)$, suitably modified, vary continuously in $k$ in the $p$-adic sense. They interpolate to $a$ **$p$-adic zeta function**, an analytic function on the $p$-adic numbers. Iwasawa theory, which studies how class groups grow in towers of cyclotomic fields, relates its zeros to the class numbers that Kummer's criterion detects. The values of $\zeta$ at negative integers, which Euler computed with divergent series and Chapter 12 justified, turned out to be among the most arithmetically meaningful numbers in mathematics.

## B.4 Exercises

B.1 ◦ Verify the von Staudt–Clausen theorem for $B_{10}$ and $B_{12}$.

B.2 • Use Theorem B.4 to check that 5, 7, 11, 13, 17 and 19 are regular.

B.3 \symstar{} Compute the numerators of $B_{2}$ through $B_{100}$ and find all irregular primes below 500. How does the proportion of regular primes compare with 61%?

B.4 \symstar{} Read about Ramanujan's congruence $\tau (n) \equiv  \sigma _{11} (n) \pmod{691}$ for the coefficients of $\Delta$. Where does 691 come from?

## B.5 Notes

L. C. Washington, *Introduction to Cyclotomic Fields* ($2nd$ ed., 1997), is the standard reference for Kummer's work, regular primes and $p$-adic $L$-functions. H. M. Edwards, *Fermat's Last Theorem: A Genetic Introduction to Algebraic Number Theory* (1977), tells the story of Kummer's work historically and readably.


# Appendix C. Dirichlet's Theorem

Chapter 1 stated Dirichlet's theorem and §15.5 sketched its proof. This appendix gives the proof in full. The one genuinely new idea is a character: a function that detects a residue class through multiplication, so that the Euler product machinery of Chapter 5 can be aimed at a single progression.

**Theorem C.1 (Dirichlet, 1837).** If $\gcd (a, q) = 1$, there are infinitely many primes $p \equiv  a \pmod{q}$. In fact the sum of $1/p$ over such primes diverges.

For $q = 5$, the primes up to $10^{6}$ (excluding 5) fall into the four classes as follows: 19,617 in class 1, 19,621 in class 2, 19,664 in class 3 and 19,593 in class 4. The theorem says each class gets infinitely many; its quantitative form says each gets asymptotically a quarter.

## C.1 Characters

$A$ **Dirichlet character** $\mathbin{\mathrm{mod}}  q$ is a function $\chi$ on the integers that is completely multiplicative, periodic with period $q$, and zero exactly on the integers sharing a factor with $q$. On the reduced residues it is a homomorphism from the group $(\mathbb{Z} /q\mathbb{Z} )\times$ of order $\varphi (q)$ to the non-zero complex numbers, so its values are roots of unity. The **principal character** $\chi _{0}$ is 1 on every integer coprime to $q$.

For $q = 5$ the group is cyclic, generated by 2, and a character is determined by $\chi (2)$, which must be a fourth root of unity:

| $n \mathbin{\mathrm{mod}}  5$ | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $\chi _{0}$ | 1 | 1 | 1 | 1 |
| $\chi _{1}$ | 1 | $i$ | $-i$ | −1 |
| $\chi _{2}$ | 1 | −1 | −1 | 1 |
| $\chi _{3}$ | 1 | $-i$ | $i$ | −1 |

The character $\chi _{2}$ is real (it is the Legendre symbol $\mathbin{\mathrm{mod}}  5$); $\chi _{1}$ and $\chi _{3}$ are complex conjugates.

**Lemma C.2 (Orthogonality).** There are exactly $\varphi (q)$ characters $\mathbin{\mathrm{mod}}  q$, and for $n$ coprime to $q$,

$$
\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\,\chi(n) = \begin{cases} 1 & n \equiv a \pmod q, \\ 0 & \text{otherwise.} \end{cases}
$$

This is the finite Fourier analysis of the group ($\mathbb{Z} /q\mathbb{Z} )\times$ (Exercise C.2). It is the device that isolates one residue class: summing over all characters with weights $\bar{\chi} (a)$ turns a statement about all primes into a statement about primes $\equiv  a$.

## C.$2 L$-functions

For each character, the **Dirichlet $L$-function** is

$$
L(s, \chi) = \sum_{n=1}^{\infty}\frac{\chi(n)}{n^s} = \prod_p \frac{1}{1 - \chi(p)p^{-s}} \qquad (\sigma > 1),
$$

the product holding because $\chi$ is completely multiplicative (§11.4). For the principal character, $L(s, \chi _{0} )$ is $\zeta (s)$ times the finitely many factors $(1 - p^{-s} )$ for $p$ dividing $q$, so it has a simple pole at $s = 1$. For $\chi  \ne  \chi _{0}$, the sum of $\chi (n)$ over any $q$ consecutive integers is 0 by orthogonality, so the partial sums are bounded, and by Cahen's formula (Theorem 11.4) the series converges for $\sigma  > 0$ and defines a holomorphic function there.

## C.3 The reduction

Taking logarithms of the Euler product as in §5.4 and combining with orthogonality, for $\sigma  > 1$,

$$
\sum_{p \equiv a \,(q)}\frac{1}{p^{\sigma}} = \frac{1}{\varphi(q)}\sum_{\chi}\overline{\chi(a)}\,\log L(\sigma, \chi) + O(1).
$$

As $\sigma  \to  1^{+}$, the term for $\chi _{0}$ is $\log$ of the pole, about $\log (1/(\sigma  - 1))$, which tends to infinity. Every other term stays bounded provided $L(1, \chi ) \ne  0$. So Dirichlet's theorem reduces to:

**Theorem C.3.** $L(1, \chi ) \ne  0$ for every non-principal character $\chi$.

## C.4 Proof that $L(1, \chi ) \ne  0$

**Complex characters.** Consider the product of $L(\sigma , \chi )$ over all characters $\mathbin{\mathrm{mod}}  q$. Taking logarithms of the Euler products and summing over all characters, orthogonality with $a = 1$ shows that its logarithm equals $\varphi (q)$ times the sum of $1/(k p$ to the power $k\sigma$) over prime powers $p^{k}  \equiv  1 \pmod{q}$. Every term is non-negative, so

$$
\prod_{\chi \bmod q} L(\sigma, \chi) \;\ge\; 1 \qquad (\sigma > 1).
$$

If $L(1, \chi ) = 0$ for a complex $\chi$, then also $L(1, \bar{\chi} ) = 0$, since the values are conjugate. These two zeros, against the single pole of $L(s, \chi _{0} )$, would make the product tend to 0 as $\sigma  \to  1^{+}$, contradicting the inequality. (This is the same counting argument as the 3-4-1 inequality of Chapter 14: zeros of total order 2 beat a pole of order 1.)

**Real characters.** Here one zero would only cancel the pole, so a different argument is needed. Suppose $L(1, \chi ) = 0$ for a real $\chi  \ne  \chi _{0}$, and consider

$$
F(s) = \zeta(s)\,L(s, \chi) = \sum_{n=1}^{\infty}\frac{c(n)}{n^s}, \qquad c(n) = \sum_{d \mid n}\chi(d).
$$

The coefficients $c(n)$ are non-negative, because $c$ is multiplicative and at a prime power its value is $1 + \chi (p) + \cdots  + \chi (p)^{k}$, which is non-negative when $\chi (p)$ is 0, 1 or −1. Moreover $c(m^{2} ) \ge  1$ for every $m$ (Exercise C.4). By hypothesis the zero of $L$ at $s = 1$ cancels the pole of $\zeta$, so $F$ is holomorphic on the half-plane $\sigma  > 0$. By Landau's theorem (Theorem 11.10), a Dirichlet series with non-negative coefficients converges up to its first real singularity, so the series for $F$ converges at $s = 1/2$. But at $s = 1/2$ its terms include $c(m^{2} )/m \ge  1/m$ for every $m$, whose sum diverges. This contradiction proves $L(1, \chi ) \ne  0$. $\blacksquare$

This proof, using Landau's theorem, is far shorter than Dirichlet's, which went through the class number formula for binary quadratic forms (Appendix A). For $q = 4$ it is unnecessary, since $L(1, \chi _{4} ) = \pi /4$ by Leibniz's series.

## C.5 The quantitative form

With Theorem C.3 and its extension to the line $\sigma  = 1$ (by the 3-4-1 argument for $L$-functions, Exercise 15.12), Newman's method of Chapter 15 gives the Prime Number Theorem for arithmetic progressions:

$$
\pi(x; q, a) \sim \frac{1}{\varphi(q)}\,\frac{x}{\log x} \qquad (\gcd(a, q) = 1).
$$

Uniformity in $q$ is much harder. The Siegel–Walfisz theorem gives it for $q$ up to a power of $\log  x$, with an ineffective constant caused by a possible real zero of some $L(s, \chi )$ very close to $s = 1$, $a$ **Siegel zero**. The Generalized Riemann Hypothesis would rule such zeros out, and the Bombieri–Vinogradov theorem (1965) provides a substitute that holds on average over $q$, which was a crucial input in the bounded-gaps results of Appendix $E$.

## C.6 Exercises

C.1 ◦ Write down the characters $\mathbin{\mathrm{mod}}  8$. Is the group $(\mathbb{Z} /8\mathbb{Z} )\times$ cyclic?

C.2 • Prove Lemma C.2 for a cyclic group $(\mathbb{Z} /q\mathbb{Z} )\times$, using the fact that the sum of all $m$-th roots of unity is 0 for $m > 1$.

C.3 • Show that if $\chi  \ne  \chi _{0}$, the sum of $\chi (n)$ over any $q$ consecutive integers is 0.

C.4 • Show that $c(n)$, the sum of $\chi (d)$ over the divisors $d$ of $n$, is non-negative for a real character $\chi$, and that $c(n) \ge  1$ when $n$ is a perfect square.

C.5 \symstar{} Compute $L(1, \chi _{2} )$ for the real character $\mathbin{\mathrm{mod}}  5$ numerically, and compare with the class number formula value $2 \log ((1 + \sqrt{5})/2)/\sqrt{5}$.

## C.7 Notes

H. Davenport, *Multiplicative Number Theory*, Chapters 1–6 and 20–22, is the classic treatment, including Siegel's theorem and the Bombieri–Vinogradov theorem. The Landau-style proof of Theorem C.3 is in Apostol's *Introduction to Analytic Number Theory*, §11.6, and in Serre's *$A$ Course in Arithmetic*, Chapter VI.


# Appendix D. The Riemann Hypothesis for Curves

Chapter 18 asserted that the analogue of the Riemann Hypothesis for curves over finite fields is a theorem. This appendix makes that concrete. It defines the zeta function of a curve, shows that it has an Euler product, a functional equation and a critical line, and works out one example completely by hand, where the Riemann Hypothesis reduces to a fact about sums of two squares.

## D.1 The zeta function of a curve

Let $p$ be a prime and $\mathbb{F} _{q}$ a finite field with $q = p^{r}$ elements. For a curve $C$ defined by polynomial equations with coefficients in $\mathbb{F} _{q}$, let $N_{n}$ be the number of its points with coordinates in the field with $q^{n}$ elements, including points at infinity. The **zeta function** of $C$ packages these counts:

$$
Z(C, T) = \exp\!\left(\sum_{n=1}^{\infty}\frac{N_n}{n}\,T^n\right), \qquad \zeta_C(s) = Z(C, q^{-s}).
$$

Grouping points into orbits under the Frobenius map $x \mapsto  x$ to the power $q$ gives an Euler product over "closed points" of $C$, the analogues of primes, each with a norm equal to $q$ to the power of its degree (Exercise D.2). So $\zeta _{C}$ is built exactly like $\zeta$: a product over primes of $1/(1 - N(P)^{-s} )$.

**The simplest example.** For the projective line, $N_{n}  = q^{n}  + 1$, and summing the series,

$$
Z(\mathbb{P}^1, T) = \frac{1}{(1 - T)(1 - qT)}.
$$

It has poles at $T = 1$ and $T = 1/q$, that is at $s = 0$ and $s = 1$, like $\zeta$, and no zeros at all.

## D.2 Elliptic curves and Hasse's theorem

For an elliptic curve $E$ over $\mathbb{F} _{q}$, a smooth curve $y^{2}  = x^{3}  + ax + b$, the zeta function is a rational function:

$$
Z(E, T) = \frac{1 - a\,T + q\,T^2}{(1 - T)(1 - qT)}, \qquad a = q + 1 - N_1.
$$

Factor the numerator as $(1 - \alpha T)(1 - \bar\alpha T)$, with $\alpha  + \bar\alpha  = a$ and $\alpha \bar\alpha  = q$. Then every count is determined by $\alpha$:

$$
N_n = q^n + 1 - \alpha^n - \bar\alpha^n.
$$

The substitution $T \mapsto  1/$(qT) leaves $Z$ unchanged, which in the variable $s$ is the symmetry $s \mapsto  1 - s$: a functional equation with critical line $\operatorname{Re}  s = 1/2$. The zeros of $\zeta _{E}$ occur where $q^{s}  = \alpha$ or $\bar\alpha$. They lie on the critical line exactly when $|\alpha | = \sqrt{q}$, which (since $\alpha \bar\alpha  = q$) happens exactly when $\alpha$ is not real, that is when

$$
|a| = |q + 1 - N_1| \le 2\sqrt{q}.
$$

This is **Hasse's theorem** (1933), and it is the Riemann Hypothesis for E. Its arithmetic meaning: the number of points on the curve deviates from the naive $q + 1$ by at most $2\sqrt{q}$, a square-root error term exactly as in von Koch's form of the classical hypothesis (§20.1).

## D.3 A worked example

Take $E$: $y^{2}  = x^{3}  - x$ over $\mathbb{F} _{p}$ for an odd prime $p$.

**When $p \equiv  3 \pmod{4}$.** The map $x \mapsto  -x$ changes the sign of $x^{3}  - x$, and −1 is not a square $\mathbin{\mathrm{mod}}  p$. So for each $x \ne  0$, ±1, exactly one of $x$ and $-x$ makes $x^{3}  - x$ a non-zero square, giving two points; together with the three points with $y = 0$ and the point at infinity, $N_{1}  = p + 1$, so $a = 0$. The Riemann Hypothesis holds trivially, as $|0| \le  2\sqrt{p}$.

**When $p \equiv  1 \pmod{4}$.** By Fermat's two-squares theorem, $p = u^{2}  + v^{2}$ with $u$ odd, and Gauss proved that $a = \pm 2u$, the sign fixed by a congruence. Then $|a| = 2u < 2\sqrt{u^{2}  + v^{2} } = 2\sqrt{p}$, so the Riemann Hypothesis follows from the fact that $v \ne  0$. Computing the counts directly:

| $p$ | $N_{1}$ | a | $p = u^{2}  + v^{2}$ | $2\sqrt{p}$ |
| --- | --- | --- | --- | --- |
| 5 | 8 | −2 | $1^{2}  + 2^{2}$ | 4.47 |
| 7 | 8 | 0 | $(p \equiv  3 \mathbin{\mathrm{mod}}  4)$ | 5.29 |
| 13 | 8 | 6 | $3^{2}  + 2^{2}$ | 7.21 |
| 17 | 16 | 2 | $1^{2}  + 4^{2}$ | 8.25 |
| 29 | 40 | −10 | $5^{2}  + 2^{2}$ | 10.77 |
| 41 | 32 | 10 | $5^{2}  + 4^{2}$ | 12.81 |
| 101 | 104 | −2 | $1^{2}  + 10^{2}$ | 20.10 |

In every case $|a| = 2u$ when $p \equiv  1 \pmod{4}$, and the bound holds. For this curve the zeros of the zeta function can be written down exactly: $\alpha  = \pm (u \pm  iv)\cdot (a$ unit), a Gaussian integer of norm $p$. The Riemann Hypothesis for the curve is the statement that the Gaussian prime above $p$ has absolute value $\sqrt{p}$, which is obvious once $\alpha$ has been identified.

## D.4 Weil, Deligne, and the integers

André Weil proved the Riemann Hypothesis for every smooth projective curve over a finite field in 1948, and conjectured analogues for varieties of any dimension. Pierre Deligne proved them in 1974, using Grothendieck's étale cohomology. In each case the proof expresses the zeros as eigenvalues of the Frobenius map acting on a cohomology group, and bounds them using a positivity property.

Nothing of this is known over $\mathbb{Q}$. There is no finite field underneath the integers, no Frobenius map acting on $\zeta$, and no cohomology in which the zeros of $\zeta$ appear as eigenvalues. Many proposed approaches to the classical hypothesis, including the search for a "field with one element" and Connes's work (Appendix $G$), aim to construct such a structure. The finite-field theorem is the strongest evidence that the hypothesis is a natural statement, and the clearest hint at what a proof might look like.

## D.5 Exercises

D.1 ◦ Verify the table above for $p = 5$ and $p = 13$ by listing the points.

D.2 • Show that if the closed points of $C$ of degree $d$ number $M_{n}$, then $N_{n}$ is the sum of $d\cdot M_{d}$ over the divisors $d$ of $n$, and deduce the Euler product for $Z(C, T)$.

D.3 • For $E$: $y^{2}  = x^{3}  - x$ over $\mathbb{F} _{5}$, compute $N_{2}$ from the formula $N_{n}  = q^{n}  + 1 - \alpha ^{n}  - \bar\alpha ^{n}$, and check it by counting points over the field with 25 elements.

D.4 \symstar{} Count points on $y^{2}  = x^{3}  + x + 1$ (§18.5) for all primes $p$ up to $10^{5}$ and plot $a(p)/(2\sqrt{p})$. The values all lie in \[−1, 1\]. Compare their distribution with the semicircle law predicted by the Sato–Tate conjecture, proved in 2011.

## D.6 Notes

K. Ireland and M. Rosen, *$A$ Classical Introduction to Modern Number Theory*, Chapters 8, 10 and 11, compute zeta functions of curves like those of §D.3 using Gauss and Jacobi sums, and prove the Riemann Hypothesis in those cases. J. H. Silverman and J. Tate, *Rational Points on Elliptic Curves* ($2nd$ ed., 2015), is a gentle introduction to elliptic curves over finite fields.


# Appendix E. Small Gaps Between Primes

In 2013 Yitang Zhang proved that infinitely many pairs of consecutive primes differ by at most 70,000,000; within a year the bound was 246. This appendix explains the ideas, which combine the sieves of Chapter 6 with information about primes in arithmetic progressions from Appendix $C$, and explains why the same ideas stop short of the twin prime conjecture.

## E.1 The question

By the Prime Number Theorem, the average gap between consecutive primes near $x$ is $\log  x$. The **twin prime conjecture** says gaps of size 2 occur infinitely often; more generally, the Hardy–Littlewood conjecture (§1.6) says every admissible pattern $n + h_{1}$, …, $n + h_{k}$ (Definition 1.17) is all prime infinitely often. Until 2005, the best result was that gaps smaller than about a quarter of the average occur infinitely often.

## E.2 Goldston, Pintz and Yıldırım

Fix an admissible pattern $H =$ {$h_{1}$, …, $h_{k}$}. The idea is to compare two weighted counts over $n$ in $[x, 2x]$:

$$
S_1 = \sum_{x \le n < 2x} w(n), \qquad S_2 = \sum_{x \le n < 2x} w(n)\sum_{i=1}^{k}\mathbf{1}\big[n + h_i \text{ is prime}\big],
$$

with non-negative weights $w(n)$. If $S_{2}  > S_{1}$, then for some $n$ the inner sum exceeds 1, so at least two of the $n + h_{i}$ are prime, and their difference is at most the width of H. Repeating for larger $x$ gives infinitely many bounded gaps.

The weights are those of Selberg's sieve (§6.4), adapted to the product $(n + h_{1} )\cdots (n + h_{k} )$:

$$
w(n) = \Big(\sum_{d \,\mid\, (n+h_1)\cdots(n+h_k),\ d \le R} \lambda_d\Big)^2, \qquad \lambda_d = \mu(d)\left(\log\frac{R}{d}\right)^{k + \ell}.
$$

They make $w(n)$ large when the product has few small prime factors, so when the $n + h_{i}$ are likely to be prime. Computing $S_{2}$ requires counting primes in arithmetic progressions with moduli $d$ up to $R^{2}$, and that is where Appendix $C$ enters.

**Level of distribution.** Say the primes have level of distribution $\theta$ if the Prime Number Theorem for progressions holds, on average over moduli $q$ up to $x$ to the power $\theta$, with a good error term. The **Bombieri–Vinogradov theorem** (1965) gives every $\theta  < 1/2$, as if the Generalized Riemann Hypothesis held on average. The **Elliott–Halberstam conjecture** asserts every $\theta  < 1$.

Goldston, Pintz and Yıldırım proved in 2005 that with $\theta  = 1/2$ the method gives gaps smaller than any fixed fraction of the average, infinitely often, and that **any $\theta  > 1/2$ would give bounded gaps**. The threshold 1/2 is exactly where the Riemann Hypothesis for $L$-functions stops helping.

## E.3 Zhang and Maynard

Zhang's breakthrough was to prove a level of distribution slightly above 1/2, about 1/2 + 1/584, for moduli without large prime factors, which is enough for the GPY argument after modifications. It used deep bounds for exponential sums coming from Deligne's proof of the Weil conjectures (Appendix $D$).

James Maynard, and independently Terence Tao, found in late 2013 a different choice of weights: instead of a function of the product of the $n + h_{i}$, a function of the $k$ divisors separately, optimized as a multidimensional variational problem. With it, Bombieri–Vinogradov alone gives bounded gaps, and more: for every $m$ there are infinitely many intervals of bounded length containing $m + 1$ primes.

| Result | Bound on infinitely recurring gaps | Who |
| --- | --- | --- |
| 2005 | gap smaller than $\varepsilon  \log  p$, for every $\varepsilon$ | Goldston, Pintz, Yıldırım |
| 2013 | 70,000,000 | Zhang |
| 2013 | 600 | Maynard |
| 2014 | 246 | Polymath$8b$ collaboration |
| assuming Elliott–Halberstam | 12 | Maynard |
| assuming a generalized Elliott–Halberstam | 6 | Polymath$8b$ |

## E.4 Why not 2?

The weights $w(n)$ are sieve weights, and the parity barrier of §6.5 applies: no sieve method that uses only the sizes of the sets $A(d)$ can distinguish $n + 2$ prime from $n + 2$ a product of two primes. The Polymath project showed that the method, even with every conjecture about levels of distribution, cannot go below 6. Proving the twin prime conjecture will need an idea that breaks parity, as Friedlander and Iwaniec did for $x^{2}  + y^{4}$.

At the other extreme, in 2014 Ford, Green, Konyagin, Maynard and Tao showed that gaps can be larger than a constant times $\log  p \cdot  \log  \log  p \cdot  \log  \log  \log  \log  p / \log  \log  \log  p$, settling a problem of Erdős; the conjecture of Cramér that gaps reach $(\log  p)^{2}$ remains open.

## E.5 Exercises

E.1 ◦ Show that {0, 2, 6, 8, 12} is admissible, and that {0, 2, 4, 6, 8} is not.

E.2 • Find the admissible $k$-tuple of smallest width for $k = 2$, 3, 4. (The widths are 2, 6 and 8.)

E.3 • Explain why $S_{2}  > S_{1}$ implies that some $n$ has at least two primes among the $n + h_{i}$.

E.4 \symstar{} For a 50-tuple of small width (the Polymath project used one of width 246), compute how many $n \le  10^{8}$ make at least two of the $n + h_{i}$ prime.

## E.6 Notes

A. Granville, "Primes in intervals of bounded length," *Bulletin of the American Mathematical Society* 52 (2015), is the best expository account of all of this. J. Maynard, "Small gaps between primes," *Annals of Mathematics* 181 (2015), is short and readable for the main theorem.


# Appendix F. Goldbach and the Circle Method

In a letter to Euler in 1742, Christian Goldbach conjectured that every integer greater than 2 is a sum of three primes (counting 1 as a prime, as was then common). Euler replied that this would follow from the statement that every even number greater than 2 is a sum of two primes, which he believed but could not prove. This appendix describes the circle method, which proved the three-primes version, and explains why the two-primes version remains open.

## F.1 The conjectures and the data

- **The binary (strong) Goldbach conjecture**: every even $N > 2$ is a sum of two primes. It has been verified for all $N$ up to $4 \times  10^{18}$ (Oliveira $e$ Silva, Herzog and Pardi, 2014).
- **The ternary (weak) Goldbach conjecture**: every odd $N > 5$ is a sum of three primes. It follows from the binary one, and it was proved by Harald Helfgott in 2013.

The number $g(N)$ of ways to write an even $N$ as $p + q$ with $p \le  q$ grows steadily. Hardy and Littlewood predicted its size from a heuristic like that of §1.6, with a correction for the primes dividing $N$:

$$
g(N) \approx 2C_2 \prod_{\substack{p \mid N \\ p > 2}}\frac{p-1}{p-2}\sum_{3 \le t \le N/2}\frac{1}{\log t\,\log(N - t)}, \qquad C_2 \approx 0.6602.
$$

| $N$ | $g(N)$ | Hardy–Littlewood prediction |
| --- | --- | --- |
| 100 | 6 | 6.9 |
| 1,000 | 28 | 26.6 |
| 10,000 | 127 | 134.6 |
| 100,000 | 810 | 810.2 |
| 1,000,000 | 5,402 | 5,417.0 |

The prediction is excellent, and $g(N)$ grows like $N/(\log  N)^{2}$, so the conjecture seems overwhelmingly likely for large N. Plotting $g(N)$ against $N$ gives the "Goldbach comet," whose bands correspond to the factor depending on the primes dividing $N$.

## F.2 The circle method

Hardy and Littlewood, building on Hardy and Ramanujan's work on partitions, introduced in the 1920s a method that turns counting problems into integrals. Write $e(x) = \exp (2\pi ix)$ and

$$
S(\alpha) = \sum_{p \le N}(\log p)\,e(p\alpha).
$$

Since the integral of $e(m\alpha )$ over \[0, 1\] is 1 if $m = 0$ and 0 otherwise, the weighted number of representations of $N$ as a sum of three primes is

$$
r_3(N) = \sum_{p_1 + p_2 + p_3 = N}\log p_1\log p_2\log p_3 = \int_0^1 S(\alpha)^3\,e(-N\alpha)\,d\alpha.
$$

The integral is split into two kinds of $\alpha$:

- **Major arcs**: $\alpha$ close to a rational $a/q$ with small $q$. There $S(\alpha )$ behaves like the sum over primes in residue classes $\mathbin{\mathrm{mod}}  q$, which the Prime Number Theorem for progressions (Appendix $C$) evaluates. The major arcs contribute the main term, of size $N^{2}$ times $a$ **singular series** $\mathfrak{S} (N)$ built from local factors at each prime, as in the Hardy–Littlewood conjecture.
- **Minor arcs**: all other $\alpha$. There one needs a bound for $|S(\alpha )|$ noticeably smaller than $N$.

## F.3 Vinogradov and Helfgott

In 1937 Ivan Vinogradov found the minor-arc bound, by decomposing the sum over primes into bilinear sums (an idea simplified later by Vaughan's identity) and estimating those by the Cauchy–Schwarz inequality. The result was

$$
r_3(N) = \tfrac12\,\mathfrak{S}(N)\,N^2\left(1 + o(1)\right),
$$

with $\mathfrak{S} (N)$ bounded below for odd N. So every sufficiently large odd number is a sum of three primes. "Sufficiently large" initially meant beyond an ineffective bound, later beyond about $10^{1346}$; computers could never check below that. Helfgott, in 2013, sharpened every estimate on both kinds of arc so that the threshold dropped to about $10^{27}$, and combined this with a computer verification below it, completing the proof.

## F.4 Why two primes is harder

For two primes, the integral is of $S(\alpha )^{2}$ against $e(-N\alpha )$. The minor arcs now contribute up to the integral of $|S(\alpha )|^{2}$, which by Parseval's identity is about $N \log  N$, the same size as the expected main term $N/(\log  N)^{2}$ times $(\log  N)^{2}$. The minor arcs cannot be shown to be smaller than the main term, and the method fails. The known partial results go around this obstacle:

- **Chen (1973)**: every large even number is a prime plus a number with at most two prime factors, by sieve methods (§6.5).
- **Almost all even numbers**: the circle method shows that the number of even $N \le  X$ that are not sums of two primes is at most $X$ to the power $1 - \delta$ for some $\delta  > 0$.
- **Under GRH**: the exceptional set would be at most about $X$ to the power $1/2 + \varepsilon$.

The binary conjecture, like the twin prime conjecture, is blocked by the parity problem of §6.5, and the two are often thought to require the same new idea.

## F.5 Exercises

F.1 ◦ Find all representations of 100 as a sum of two primes, and check that $g(100) = 6$.

F.2 • Show that the integral of $e(m\alpha )$ over \[0, 1\] is 1 if $m = 0$ and 0 otherwise, and derive the integral formula for $r_{3} (N)$.

F.3 \symstar{} Plot $g(N)$ for even $N$ up to $10^{5}$ (the Goldbach comet) and color the points by whether 3 divides N. Explain the bands using the factor $(p - 1)/(p - 2)$.

F.4 \symstar{} (History.) Read Helfgott's account of his proof, "The ternary Goldbach problem" (2015, arXiv). What role did computation play?

## F.6 Notes

R. C. Vaughan, *The Hardy–Littlewood Method* ($2nd$ ed., 1997), is the standard reference. M. B. Nathanson, *Additive Number Theory: The Classical Bases* (1996), gives a complete proof of Vinogradov's theorem at a level close to this book's.


# Appendix G. Approaches to the Riemann Hypothesis

Serious attempts on the Riemann Hypothesis share a pattern: each finds a reformulation in which the hypothesis looks like an instance of a known, provable kind of statement, and then finds that the reformulation is exactly as hard as the original. This appendix describes five of them in a page or so each. None is close to a proof; each has taught something real about $\zeta$.

## G.1 Hilbert–Pólya: zeros as eigenvalues

If the nontrivial zeros could be written as $1/2 + i\gamma$ with the $\gamma$ the eigenvalues of a self-adjoint operator on a Hilbert space, they would be real, and the hypothesis would follow, since self-adjoint operators have real spectra. The idea is attributed to Hilbert and Pólya in the 1910s, though neither published it. Three developments make it more than a slogan:

- **$A$ proven analogue.** For a compact surface of constant negative curvature, Selberg (1956) defined a zeta function whose nontrivial zeros are given exactly by the eigenvalues of the Laplacian. The Riemann Hypothesis for it holds, apart from finitely many exceptions, *because* the Laplacian is self-adjoint. Selberg's trace formula, which relates eigenvalues to lengths of closed geodesics, has exactly the shape of the explicit formula of Chapter 19, with primes playing the role of geodesics.
- **The statistics.** The random-matrix statistics of the zeros (Appendix $H$) are those of eigenvalues of Hermitian matrices that are not invariant under time reversal, which constrains what the operator could be.
- **Candidates.** Berry and Keating (1999) suggested a quantization of the classical Hamiltonian xp, which reproduces the smoothed zero count of Theorem 21.1 to leading order. Alain Connes (1999) constructed a spectral interpretation using the adèles, in which the hypothesis becomes a trace formula with a positivity condition that has not been established.

## G.2 Weil's positivity criterion

In 1952 Weil recast the explicit formula as an identity, for suitable test functions $h$, between a sum of $h$ over the zeros and a sum over primes plus terms from the gamma factor. He showed that the Riemann Hypothesis is equivalent to the positivity of a quadratic form: for every test function $f$, the explicit-formula sum applied to $f$ convolved with its reflected conjugate is non-negative. This is precisely the shape of the statement proved by Weil himself for curves over finite fields (Appendix $D$), where the positivity comes from the geometry of a surface. Over $\mathbb{Q}$, no geometric source for the positivity is known.

## G.$3 \operatorname{Li}$'s criterion

Xian-Jin $\operatorname{Li}$ showed in 1997 that the Riemann Hypothesis is equivalent to the non-negativity of the sequence

$$
\lambda_n = \sum_{\rho}\left(1 - \left(1 - \frac{1}{\rho}\right)^{n}\right), \qquad n = 1, 2, 3, \ldots,
$$

the sum taken over nontrivial zeros, paired with their conjugates. Each $\lambda _{n}$ can also be written through the Taylor coefficients of $\log  \xi$ at $s = 1$, so it is computable without knowing the zeros. The first is $\lambda _{1}  = 1 + \gamma /2 - (1/2) \log  4\pi  \approx  0.0231$, and every $\lambda _{n}$ computed so far (into the hundreds of thousands) is positive. If the hypothesis is false, some $\lambda _{n}$ is negative, but possibly only for enormous $n$, so the criterion is a test rather than a proof strategy.

## G.4 Nyman and Beurling: approximation by fractional parts

B. Nyman (1950) and A. Beurling (1955) showed that the Riemann Hypothesis is equivalent to a statement of approximation theory: the constant function 1 on the interval (0, 1) can be approximated arbitrarily well, in the mean-square sense, by finite combinations of the functions $x \mapsto$ {$\theta /x$}, the fractional parts of $\theta /x$ for $0 < \theta  \le  1$. Báez-Duarte (2003) showed that $\theta$ can be restricted to the reciprocals $1/n$. The connection is the integral formula of §12.1, which ties $\zeta$ to the fractional part; Beurling's theorem identifies the closure of these functions through the zeros of $\zeta$ in the half-plane $\sigma  > 1/2$. The reformulation is attractive because approximation problems often have constructive solutions, but nobody has found the approximating combinations.

## G.5 The de Bruijn–Newman constant

Riemann's function $\xi (1/2 + iz)$ is the Fourier transform of an explicit rapidly decreasing function $\Phi (u)$. Inserting a heat-flow factor gives a family

$$
H_t(z) = \int_0^{\infty} e^{t u^2}\,\Phi(u)\cos(zu)\,du,
$$

with $H_{0}$ a multiple of $\xi (1/2 + iz/2)$. De Bruijn (1950) showed that if $H_{t}$ has only real zeros, so does $H_{t'}$ for $t' > t$, and Newman (1976) showed there is a constant $\Lambda$ such that $H_{t}$ has only real zeros exactly when $t \ge  \Lambda$. The Riemann Hypothesis is the statement **$\Lambda  \le  0$**. Newman conjectured $\Lambda  \ge  0$, saying the hypothesis, if true, is "barely true"; Rodgers and Tao proved this in 2018, and a Polymath project showed $\Lambda  \le  0.22$. So the hypothesis is equivalent to $\Lambda  = 0$. Close pairs of zeros (Lehmer's phenomenon, §22.4) are what force $\Lambda$ to be at least 0: under backward heat flow they would collide and leave the real line.

## G.6 What the attempts show

Each approach converts the hypothesis into a positivity statement, an eigenvalue statement or an approximation statement. Each is beautiful, and each is equivalent to the original by an argument that passes through the zeros, so that none supplies the missing ingredient. The proved analogues, for curves (Appendix $D$) and for Selberg's zeta function, succeed because a geometric object supplies the positivity. The most widely shared view is that a proof for $\zeta$ will need a geometric or spectral structure over the integers that has not yet been found.

## G.7 Exercises

G.1 • Show that if the $\gamma$ are eigenvalues of a self-adjoint operator, they are real, and explain why that implies the Riemann Hypothesis.

G.2 • Show that if $\rho  = 1/2 + i\gamma$, then $|1 - 1/\rho | = 1$, so the terms of $\lambda _{n}$ for zeros on the line are $1 - \cos (n\theta ) \ge  0$ for some angle $\theta$. Why might a zero off the line make some $\lambda _{n}$ negative?

G.3 \symstar{} Compute $\lambda _{1}$ through $\lambda _{10}$ from the first 1,000 zeros and compare with the closed form for $\lambda _{1}$.

## G.8 Notes

E. Bombieri's Clay problem description and P. Sarnak's essay (Chapter 18, Notes) survey these approaches. J. B. Conrey, "The Riemann Hypothesis," *Notices of the AMS* 50 (2003), and the collection by Borwein and others (Chapter 20, Notes) give details and references for each.


# Appendix H. Random Matrices and the Zeros

The zeros of $\zeta$ on the critical line are not spaced like random points. They repel each other, in exactly the way the eigenvalues of large random Hermitian matrices do. This appendix describes that discovery, checks it against 4,490 spacings computed for this book, and explains how random matrix theory now predicts the size of $\zeta$ itself.

## H.1 Normalized spacings

Near height $T$ the zeros have average spacing $2\pi /\log (T/2\pi )$ (§21.1). To compare spacings at different heights, rescale: if $\gamma _{n}$ and $\gamma _{n+1}$ are consecutive zeros, set

$$
\delta_n = (\gamma_{n+1} - \gamma_n)\,\frac{1}{2\pi}\log\frac{\gamma_n}{2\pi},
$$

so that the $\delta _{n}$ have average 1. If zeros were independent random points ($a$ Poisson process), the $\delta _{n}$ would follow the exponential distribution, whose density $e^{-x}$ is largest at 0: very close pairs would be common.

## H.2 The random matrix prediction

The **Gaussian Unitary Ensemble** (GUE) is the probability distribution on $N \times  N$ Hermitian matrices with density proportional to $\exp (-$trace of $H^{2}$). Its eigenvalues are real, and after the same rescaling, their spacings follow a distribution that vanishes quadratically at 0: eigenvalues repel. A simple and very accurate approximation to the spacing density, the **Wigner surmise**, is

$$
p(x) = \frac{32}{\pi^2}\,x^2\,e^{-4x^2/\pi}.
$$

The zeros of $\zeta$ between heights 100 and 5,000, located for this book by sign changes of the Riemann–Siegel function (there are 4,491 of them, matching $N(5000) - N(100)$ exactly), give spacings whose histogram closely follows this curve, not the exponential:

| spacing $\delta$ | 0–0.2 | 0.2–0.4 | 0.4–0.6 | 0.6–0.8 | 0.8–1.0 | 1.0–1.2 | 1.2–1.4 | 1.4–1.6 | 1.6–1.8 | 1.8–2.0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| zeros of $\zeta$ | 0.024 | 0.187 | 0.529 | 0.921 | 1.051 | 0.852 | 0.651 | 0.392 | 0.217 | 0.118 |
| Wigner surmise | 0.032 | 0.260 | 0.590 | 0.851 | 0.936 | 0.841 | 0.637 | 0.416 | 0.236 | 0.118 |
| Poisson | 0.906 | 0.742 | 0.608 | 0.497 | 0.407 | 0.333 | 0.273 | 0.224 | 0.183 | 0.150 |

![Computed for this book · zeros located by Riemann–Siegel sign changes (Appendix $K$), bins of width 0.2](figH.pdf){width=95%}

Only 0.5% of the spacings are below 0.2, where a Poisson process would put 18%. The smallest of the 4,490 spacings is 0.089. The agreement improves at greater heights; Odlyzko's computations near the $10^{23}$-rd zero match the exact GUE distribution to within the width of a plotted line.

## H.3 Montgomery and Dyson

In 1972 Hugh Montgomery studied the **pair correlation** of the zeros: how often two zeros (not necessarily consecutive) lie at normalized distance $u$. Assuming the Riemann Hypothesis, he proved that, for test functions with restricted Fourier support, the density of such pairs is

$$
1 - \left(\frac{\sin \pi u}{\pi u}\right)^2,
$$

and conjectured it in general. At afternoon tea at the Institute for Advanced Study, Freeman Dyson recognized this as the pair correlation of GUE eigenvalues, which he had computed a decade earlier for models of heavy atomic nuclei. The factor vanishing at $u = 0$ is the repulsion.

Katz and Sarnak (1999) extended the picture: the low-lying zeros of families of $L$-functions follow the statistics of other classical groups of matrices (unitary, symplectic, orthogonal), according to symmetries of the family, and for function fields over finite fields they proved it, using Deligne's work (Appendix $D$).

## H.4 Moments of $\zeta$

Random matrix theory also predicts how large $\zeta$ is on the critical line, on average. For each $k > 0$, it is conjectured that

$$
\frac{1}{T}\int_0^T \left|\zeta\!\left(\tfrac12 + it\right)\right|^{2k}dt \;\sim\; c_k\,(\log T)^{k^2},
$$

with $c_{k}$ a product of an arithmetic factor and a factor computed by Keating and Snaith (2000) from the characteristic polynomials of random unitary matrices. The cases $k = 1$ (Hardy and Littlewood, 1918) and $k = 2$ (Ingham, 1926) are theorems; for $k = 3$ and 4, the Keating–Snaith formula reproduced the values previously conjectured by Conrey, Ghosh and Gonek by entirely different methods. No case with $k \ge  3$ is proved. The moments control the Lindelöf Hypothesis of §21.4: if the $2k$-th moment grows only like a power of $\log  T$ for every $k$, Lindelöf follows.

## H.5 Exercises

H.1 ◦ Check that the Wigner surmise $p(x)$ has total integral 1 and mean 1.

H.2 • Show that independent uniformly random points with average spacing 1 have spacing density $e^{-x}$, and compute the probability of a spacing below 0.2.

H.3 \symstar{} Generate 1,000 random 50 × 50 GUE matrices, compute and rescale the spacings of their middle eigenvalues, and compare the histogram with the zeros of $\zeta$.

H.4 \symstar{} Using the zeros between heights 100 and 5,000 (Computational Project 22.2), compute the pair correlation and compare with Montgomery's formula.

## H.6 Notes

H. L. Montgomery, "The pair correlation of zeros of the zeta function," *Proceedings of Symposia in Pure Mathematics* 24 (1973). N. Katz and P. Sarnak, "Zeroes of zeta functions and symmetry," *Bulletin of the AMS* 36 (1999), is a readable survey. B. Conrey's survey in *Notices of the AMS* 50 (2003) describes the moment conjectures.


# Appendix I. The Elementary Proof of the Prime Number Theorem

For half a century after 1896, every proof of the Prime Number Theorem used complex analysis, and it was widely believed that none could avoid it. In 1948 Atle Selberg and Paul Erdős found a proof using only real numbers, sums and elementary estimates. This appendix outlines it, explains what "elementary" means here, and recounts the dispute that followed.

## I.1 Why it was thought impossible

The Prime Number Theorem is equivalent to the absence of zeros of $\zeta$ on the line $\sigma  = 1$ (§14.1), a statement about a complex function. Hardy remarked in 1921 that an elementary proof, if found, would show that "the theory is far more superficial than we have supposed," and that he thought it unlikely. The elementary proof does not refute the equivalence; it proves the non-vanishing indirectly, by establishing the conclusion first.

## I.2 Selberg's symmetry formula

The key identity is a weighted version of Chebyshev's estimates in which the error is of the same size as the main term's correction, not larger.

**Theorem I.1 (Selberg, 1948).** For $x \ge  2$,

$$
\theta(x)\log x + \sum_{p \le x}\log p\;\theta\!\left(\frac{x}{p}\right) = 2x\log x + O(x).
$$

*Idea of the proof.* Define $\Lambda _{2}  = \mu  \ast  (\log )^{2}$, the Dirichlet convolution of $\mu$ with the square of the logarithm. From $\log  = 1 \ast  \Lambda$ one finds $\Lambda _{2} (n) = \Lambda (n) \log  n + \sum  \Lambda (d)\Lambda (n/d)$ over $d | n$, so the sum of $\Lambda _{2} (n)$ over $n \le  x$ is essentially the left side of the formula. On the other hand, writing it as the sum over $d \le  x$ of $\mu (d)$ times the sum of $(\log  m)^{2}$ over $m \le  x/d$, and using Euler–Maclaurin for the inner sums together with the elementary estimates of Chapter 5 for sums of $\mu (d)/d$ and $\mu (d) \log  d/d$, the main terms collapse to $2x \log  x$. Only real-variable bounds are used. $\blacksquare$

The formula says that primes, weighted by $\log  p$, and products of two primes, weighted by $\log  p \log  q$, together have density exactly $2 \log  x$. It cannot separate the two contributions, which is the parity phenomenon of §6.5. If one ignores the second sum, it says $\theta (x)$ is at most about $2x$, which is Chebyshev's bound; the content lies in the interaction of the two terms.

## I.3 From the symmetry formula to $\theta (x) \sim  x$

Write $\theta (x) = x + R(x)$. Substituting into Theorem I.1 and using Mertens' theorem (the sum of $\log  p/p$ over $p \le  x$ is $\log  x + O(1)$) gives

$$
R(x)\log x = -\sum_{p \le x}\log p\;R\!\left(\frac{x}{p}\right) + O(x).
$$

Taking absolute values and iterating the formula once, Selberg obtained an inequality expressing $|R(x)| \log  x$ as an average of values $|R(x/n)|$ over a range of $n$, weighted so that the total weight is $\log  x$. Erdős's contribution was an elementary argument showing that the primes cannot cluster too much at any scale: there are primes in $(x, (1 + \delta )x]$ for every $\delta  > 0$ and large $x$. Combined, these show that if the $\lim  \sup$ of $|R(x)|/x$ were some positive $\alpha$, the averaging would produce values below $\alpha$ on a set of positive logarithmic density, and the inequality would force the $\lim  \sup$ to be strictly smaller than $\alpha$. So $\alpha  = 0$, and $\theta (x) \sim  x$. $\blacksquare$

Selberg soon found a way to avoid Erdős's lemma, and the published proofs differ in this step. Later simplifications, by Wright, Levinson and others, reduced the argument to about ten pages; it remains longer than Newman's proof of Chapter 15.

## I.4 The dispute

Selberg found the symmetry formula in March 1948 at the Institute for Advanced Study. He mentioned it to Paul Turán, who presented it, with Selberg's permission, in a seminar that Erdős attended. Erdős used it to prove his lemma on primes in short intervals, and Selberg, using Erdős's result, completed a proof of the Prime Number Theorem; within days each had also found a way to the theorem. The two disagreed about whether to publish jointly. They published separately in 1949, Selberg in the *Annals of Mathematics* and Erdős in the *Proceedings of the National Academy of Sciences*, and the episode left lasting bitterness. Selberg received the Fields Medal in 1950, in part for this work; Erdős received the Wolf Prize in 1983.

The historical accounts, by Goldfeld (2004) and by Baas and Skau (2008), drawing on letters, agree on the sequence of events and differ in emphasis. Both mathematicians' contributions are part of the proof that is taught today.

## I.5 What the elementary proof teaches

The elementary proof gives no information about zeros, error terms or the Riemann Hypothesis, and its error terms are much weaker than those from complex analysis. Its importance lies elsewhere. It showed that the Prime Number Theorem is a consequence of multiplicative structure alone; it gave a model for later elementary methods, including Selberg's sieve (§6.4) and the work of Granville and Soundararajan on "pretentious" multiplicative functions, which re-derives much of analytic number theory without zeros; and it settled Hardy's question in the opposite direction to his guess.

## I.6 Exercises

I.1 • Show that $\Lambda _{2} (n) = \Lambda (n) \log  n + \sum  \Lambda (d)\Lambda (n/d)$, starting from $\log  = 1 \ast  \Lambda$ and differentiating Dirichlet series.

I.2 • Show that $\Lambda _{2} (n)$ is non-zero only when $n$ has at most two distinct prime factors.

I.3 \symstar{} Compute both sides of Selberg's formula for $x$ up to $10^{7}$ and plot their ratio.

## I.7 Notes

A. Selberg, "An elementary proof of the prime-number theorem," *Annals of Mathematics* 50 (1949). H. G. Diamond, "Elementary methods in the study of the distribution of prime numbers," *Bulletin of the AMS* 7 (1982), surveys the subject. D. Goldfeld, "The elementary proof of the prime number theorem: an historical perspective," in *Number Theory: New York Seminar 2003* (2004); N. A. Baas and C. F. Skau, "The lord of the numbers, Atle Selberg," *Bulletin of the AMS* 45 (2008).


# Appendix J. Primality Testing and Cryptography

Deciding whether a large number is prime turns out to be easy, while finding its factors appears to be hard. Modern cryptography is built on that asymmetry. This appendix explains both halves, shows where the Prime Number Theorem and the Generalized Riemann Hypothesis enter, and corrects the claim that a proof of the Riemann Hypothesis would threaten encryption.

## J.1 Fermat's test and its failure

By Fermat's little theorem (Theorem 1.11), if $n$ is prime and $\gcd (a, n) = 1$, then $a^{n-1}  \equiv  1 \pmod{n}$. Computing $a^{n-1}  \mathbin{\mathrm{mod}}  n$ takes about $\log _{2}  n$ squarings, so for a 600-digit $n$ the test is instant, while trial division up to $\sqrt{n}$ would take longer than the age of the universe.

If $a^{n-1}  \not\equiv  1$, then $n$ is certainly composite, though the test finds no factor. If $a^{n-1}  \equiv  1$, $n$ is probably prime, but not certainly: $341 = 11 \times  31$ satisfies $2^{340}  \equiv  1 \pmod{341}$. Worse, the **Carmichael numbers** fool the test for every base coprime to them; the smallest is $561 = 3 \times  11 \times  17$. Alford, Granville and Pomerance proved in 1994 that there are infinitely many.

## J.2 Miller–Rabin

The fix uses one more fact about primes: modulo a prime, the only square roots of 1 are ±1. Write $n - 1 = 2^{s} d$ with $d$ odd. If $n$ is prime, then for every a coprime to $n$, either $a^{d}  \equiv  1$, or one of $a^{d}$, $a^{2d}$, $a^{4d}$, …, a to the power $2^{s-1} d$ is $\equiv  -1 \pmod{n}$. A base a for which this fails is $a$ **witness** that $n$ is composite.

**Theorem J.1 (Rabin, 1980; Monier, 1980).** For every odd composite $n$, at least three quarters of the bases a in $1 < a < n$ are witnesses.

So $k$ random bases fail to detect a composite with probability at most $4^{-k}$. For practical purposes this settles primality: with 40 random bases, the chance of error is below $10^{-24}$. For $n < 2^{64}$, testing the twelve prime bases 2, 3, …, 37 is known to be a proof.

**Where the Generalized Riemann Hypothesis enters.** Gary Miller showed in 1976 that if GRH holds for the Dirichlet $L$-functions of quadratic characters (Appendix $C$), then every odd composite $n$ has a witness $a \le  2(\log  n)^{2}$ (Bach's constant, 1990). Testing those bases is a deterministic polynomial-time primality test. The connection is through §19.4: GRH bounds the least integer outside any proper subgroup of residues $\mathbin{\mathrm{mod}}  n$, and the non-witnesses form such a subgroup.

## J.3 Unconditional and certified tests

In 2002 Agrawal, Kayal and Saxena found a deterministic polynomial-time test needing no hypothesis, based on the congruence $(x + a)^{n}  \equiv  x^{n}  + a$ modulo $n$ and a polynomial. The **AKS test** settled the theoretical question, but it is slow in practice. For large numbers of special forms there are much faster proofs: the **Lucas–Lehmer test** for Mersenne numbers $2^{p}  - 1$, used by the GIMPS project to find the largest known prime, $2^{136279841}  - 1$, with 41,024,320 digits (October 2024); and elliptic-curve primality proving (ECPP) for general numbers of thousands of digits, which produces a certificate anyone can check quickly.

## J.4 RSA

The RSA cryptosystem (Rivest, Shamir and Adleman, 1977) works as follows.

1. Choose two large primes $p$ and $q$, and publish $n = pq$ and an exponent $e$ coprime to $(p - 1)(q - 1)$.
2. Keep secret the exponent $d$ with $ed \equiv  1 (\mathbin{\mathrm{mod}}  (p - 1)(q - 1))$, computed by the Euclidean algorithm (§1.2).
3. To encrypt a message $m < n$, send $c = m^{e}  \mathbin{\mathrm{mod}}  n$. To decrypt, compute $c^{d}  \mathbin{\mathrm{mod}}  n$, which equals $m$ by Fermat's little theorem.

With $p = 61$, $q = 53$, $n = 3233$, $e = 17$ and $d = 2753$, the message 65 encrypts to 2790, and 2790 to the power $2753 \mathbin{\mathrm{mod}}  3233$ is 65 again. Real keys use primes of about 1,024 bits.

**Finding the primes uses the Prime Number Theorem.** Near $2^{1024}$, a random odd number is prime with probability about $2/\log (2^{1024} ) \approx  1/355$. So a key generator tests a few hundred random odd numbers with Miller–Rabin and is done in a fraction of a second.

**Security rests on factoring.** Anyone who can factor $n$ can compute $d$. The best known classical algorithm, the general number field sieve, takes time roughly $\exp (c (\log  n)^{1/3}  (\log  \log  n)^{2/3} )$, and 2048-bit moduli are far out of reach. Shor's algorithm (1994) would factor in polynomial time on a large quantum computer, which is the real threat to RSA.

**The Riemann Hypothesis is not involved.** Its truth or falsity says nothing about how hard factoring is. A proof would mainly convert some probabilistic or conditional algorithms, like Miller's, into unconditional ones. The myth probably arises because both concern primes; but locating the zeros of $\zeta$ and factoring a given $n$ are unrelated problems.

## J.5 Exercises

J.1 ◦ Verify that $2^{340}  \equiv  1 \pmod{341}$, and that 561 is a Carmichael number. (Korselt's criterion: $n$ is Carmichael if it is squarefree and $p - 1$ divides $n - 1$ for every prime $p$ dividing $n$.)

J.2 • Show that $2047 = 23 \times  89$ passes the Miller–Rabin test to base 2, and find a base that is a witness.

J.3 ◦ Carry out the RSA example of §J.4 with a computer, and encrypt and decrypt a message of your choice.

J.4 \symstar{} Implement Miller–Rabin and use it to find the smallest prime above $10^{100}$. How many candidates did you test, and how does that compare with $\log (10^{100} )$?

## J.6 Notes

R. Crandall and C. Pomerance, *Prime Numbers: A Computational Perspective* ($2nd$ ed., 2005), is the standard reference for primality testing and factoring. M. Agrawal, N. Kayal and N. Saxena, "PRIMES is in $P$," *Annals of Mathematics* 160 (2004), is short and elementary.


# Appendix K. Computations

Every number in this book can be recomputed. This appendix collects short reference implementations, in plain Python with no libraries beyond the standard ones, of the algorithms that the Computational Projects at the end of each chapter ask the reader to build, together with test values to check them against. The code favors clarity over speed; each function is a few lines and cites the section it implements.

## K.1 The module

Save the following as `zetakit.py`.

```python
"""zetakit: small reference implementations for 'From Euclid to Riemann'."""
import math, cmath

def primes_upto(n):
    """Sieve of Eratosthenes (Chapter 2): list of primes <= n."""
    s = bytearray([1]) * (n + 1); s[0:2] = b"\x00\x00"
    for p in range(2, math.isqrt(n) + 1):
        if s[p]:
            s[p*p::p] = bytearray(len(range(p*p, n + 1, p)))
    return [i for i in range(n + 1) if s[i]]

def prime_pi(x):
    """pi(x) in about x^(3/4) steps (a descendant of Legendre's formula, Chapter 2)."""
    r = math.isqrt(x)
    V = [x // i for i in range(1, r + 1)]
    V += list(range(V[-1] - 1, 0, -1))
    S = {v: v - 1 for v in V}
    for p in range(2, r + 1):
        if S[p] > S[p - 1]:                      # p is prime
            sp, p2 = S[p - 1], p * p
            for v in V:
                if v < p2: break
                S[v] -= S[v // p] - sp
    return S[x]

def mobius_upto(n):
    """Values mu(0..n) by a linear sieve (Chapters 2 and 20)."""
    mu = [1] * (n + 1); mu[0] = 0; comp = bytearray(n + 1); ps = []
    for i in range(2, n + 1):
        if not comp[i]: ps.append(i); mu[i] = -1
        for p in ps:
            if i * p > n: break
            comp[i * p] = 1
            if i % p == 0: mu[i * p] = 0; break
            mu[i * p] = -mu[i]
    return mu

def bernoulli(m):
    """Bernoulli numbers B_0..B_m as exact fractions (Chapter 12)."""
    from fractions import Fraction
    B = [Fraction(0)] * (m + 1); B[0] = Fraction(1)
    for k in range(1, m + 1):
        B[k] = -sum(math.comb(k + 1, j) * B[j] for j in range(k)) / (k + 1)
    return B

_B = bernoulli(40)

def zeta(s, N=20, K=10):
    """zeta(s) for complex s != 1 by Euler-Maclaurin (Theorem 12.8)."""
    s = complex(s)
    total = sum(n ** -s for n in range(1, N)) + N ** (1 - s) / (s - 1) + N ** -s / 2
    fac, rising = 1.0, s          # rising = s(s+1)...(s+2k-2)
    for k in range(1, K + 1):
        fac *= (2 * k - 1) * (2 * k)
        total += float(_B[2 * k]) / fac * rising * N ** (-s - 2 * k + 1)
        rising *= (s + 2 * k - 1) * (s + 2 * k)
    return total

def eta(s, terms=1000, rounds=2):
    """Alternating zeta by averaged partial sums (Sections 12.2 and 22.2)."""
    sums, t = [], 0
    for n in range(1, terms + 2):
        t += (-1) ** (n - 1) * n ** -complex(s); sums.append(t)
    for _ in range(rounds):
        sums = [(a + b) / 2 for a, b in zip(sums, sums[1:])]
    return sums[-1]

def theta(t):
    """Riemann-Siegel theta function, asymptotic series (Section 21.2)."""
    return (t / 2 * math.log(t / (2 * math.pi)) - t / 2 - math.pi / 8
            + 1 / (48 * t) + 7 / (5760 * t ** 3))

def Z(t):
    """Hardy's Z(t) by Riemann-Siegel with one correction (Theorem 22.3); t > 10."""
    a = math.sqrt(t / (2 * math.pi)); N = int(a); p = a - N; th = theta(t)
    main = 2 * sum(math.cos(th - t * math.log(n)) / math.sqrt(n) for n in range(1, N + 1))
    psi = math.cos(2 * math.pi * (p * p - p - 1 / 16)) / math.cos(2 * math.pi * p)
    return main + (-1) ** (N - 1) * a ** -0.5 * psi

def zeros(T0, T1, h=0.01):
    """Heights of sign changes of Z on [T0, T1], refined by bisection (Chapter 22)."""
    out, t, z = [], T0, Z(T0)
    while t < T1:
        t2 = t + h; z2 = Z(t2)
        if z * z2 < 0:
            a, b, za = t, t2, z
            for _ in range(40):
                m = (a + b) / 2; zm = Z(m)
                if za * zm <= 0: b = m
                else: a, za = m, zm
            out.append((a + b) / 2)
        t, z = t2, z2
    return out

def N_smooth(T):
    """Smooth part of the zero count (Theorem 21.1)."""
    return theta(T) / math.pi + 1
```

## K.2 Test values

Running each function on the inputs below should reproduce these outputs, which were checked against the high-precision mpmath library.

| Call | Expected output |
| --- | --- |
| `prime_$pi(10$**$k$)` for $k = 1$, …, 10 | 4, 25, 168, 1229, 9592, 78498, 664579, 5761455, 50847534, 455052511 |
| `len(primes_upto(10**6))` | 78498 |
| `sum(mobius_upto(10**5)[1:])` | −48 |
| `bernoulli(12)[12]` | −691/2730 |
| `zeta(2)` | $1.6449340668482\ldots  (= \pi ^{2} /6)$ |
| `zeta(0.5)` | −1.4603545088095… |
| `zeta(-1)` | $-0.0833333\ldots  (= -1/12)$ |
| `abs(eta$(0.5 + 14.134725j)$)` | about $9 \times  10^{-7}$ |
| `$Z(14)$`, `$Z(14.5)$` | −0.1078, 0.2960 (true values −0.1056, 0.2974) |
| `zeros(10, 50, 0.05)` | 10 zeros: 14.137, 21.024, 25.018, 30.428, 32.933, 37.587, 40.919, 43.326, 48.006, 49.773 |
| `len(zeros(100, 1000, 0.02))` | 620, matching $N(1000) - N(100) = 649 - 29$ |

Two cautions. First, `prime_$pi(10$**10)` takes a few seconds in pure Python; much larger $x$ needs the Meissel–Lehmer refinements of §2.4, as in Kim Walisch's *primecount*. Second, the Riemann–Siegel formula with one correction term is accurate to about $10^{-3}$ near $t = 14$ and much better higher up, which is why the first zeros above are slightly off. The `zeta` function, or `mpmath.zetazero`, gives them to full precision.

## K.3 Using mpmath

For high-precision work, the mpmath library (`pip install mpmath`) provides `zeta`, `siegelz`, `siegeltheta`, `zetazero$(n)$`, `nzeros$(T)$`, `$\operatorname{li}$`, `riemannr` and `primepi2`, all with arbitrary precision. Every table in the book was computed or checked with it. The reconstruction of $\pi (x)$ from zeros in §22.5 uses `$\operatorname{li}$` evaluated at the complex numbers $x$ to the power $\rho$, which needs care with branches; mpmath's `$ei$(rho * $\log (x)$)` gives the correct continuation.

## K.4 Notes

The function `prime_pi` is a version of an algorithm sometimes called the Lucy Hedgehog method, a simplification of Legendre's recursion $\varphi (x$, a) of §2.3 that tracks only the values $\lfloor x/n\rfloor$. For serious computation see R. Crandall and C. Pomerance, *Prime Numbers: A Computational Perspective*, Chapter 3, and for $\zeta$, the mpmath documentation and the references of §22.8.


# Appendix L. Timeline

The main events in the story of this book, with the chapter or appendix where each appears.

| Year | Event | Where |
| --- | --- | --- |
| $c$. 300 BCE | Euclid proves there are infinitely many primes (*Elements* IX.20) | §1.3 |
| $c$. 240 BCE | Eratosthenes' sieve | §2.1 |
| 1640 | Fermat's little theorem; Fermat's claim that all Fermat numbers are prime | §1.4, §1.5, §1.7 |
| 1734–35 | Euler solves the Basel problem, $\zeta (2) = \pi ^{2} /6$ | §5.1 |
| 1737 | Euler's product; the sum of $1/p$ diverges | Ch. 5 |
| 1742 | Goldbach's letter to Euler | App. $F$ |
| 1749 | Euler finds the functional equation by computation, and the values $\zeta (-1)$, $\zeta (-3)$, … | §17.3 |
| 1792–93 | Gauss, aged fifteen, guesses that primes have density $1/\log  x$ | Ch. 3 |
| 1798, 1808 | Legendre's formula $x/(\log  x - 1.08366)$ | §3.2 |
| 1801 | Gauss's *Disquisitiones Arithmeticae*: congruences, unique factorization | §1.2 |
| 1823 | Poisson summation | §16.3 |
| 1828 | Jacobi's transformation of the theta function | §16.4 |
| 1837 | Dirichlet proves his theorem on primes in progressions, introducing $L$-functions | App. $C$ |
| 1845 | Bertrand's postulate conjectured | §13.4 |
| 1847 | Lamé's proof of Fermat's Last Theorem fails; Kummer's ideal numbers | §1.2, App. $A$, $B$ |
| 1849 | Gauss's letter to Encke describing his prime counts | §3.2 |
| 1848–52 | Chebyshev's bounds; proof of Bertrand's postulate | Ch. 13 |
| 1859 | Riemann's paper: continuation, functional equation, zeros, explicit formula, the Hypothesis | Ch. 17 |
| 1871 | Dedekind's ideals | App. A |
| 1874 | Mertens' three theorems | §5.6 |
| 1893 | Hadamard's product for $\xi$ | §17.5 |
| 1895 | von Mangoldt's explicit formula for $\psi (x)$ | Ch. 19 |
| 1896 | Hadamard and de la Vallée Poussin prove the Prime Number Theorem | Ch. 14–15 |
| 1897 | Mertens' conjecture | §20.2 |
| 1898 | Mertens' 3-4-1 proof of non-vanishing on $\sigma  = 1$ | §14.3 |
| 1899 | de la Vallée Poussin's zero-free region and error term | §14.5 |
| 1900 | Hilbert's eighth problem | §18.6 |
| 1901 | von Koch: RH is equivalent to $\pi (x) = \operatorname{li} (x) + O(\sqrt{x} \log  x)$ | §20.1 |
| 1903 | Gram computes the first 15 zeros | §18.4 |
| 1905 | von Mangoldt proves the zero-counting formula | Ch. 21 |
| 1914 | Hardy: infinitely many zeros on the critical line; Littlewood: $\pi (x) - \operatorname{li} (x)$ changes sign | §18.3, §20.3 |
| 1915–20 | Brun's sieve; the sum over twin primes converges | §6.3 |
| 1923 | Hardy–Littlewood prime $k$-tuples conjecture; the circle method | §1.6, App. $F$ |
| 1932 | Siegel finds the Riemann–Siegel formula in Riemann's notes; Erdős's proof of Bertrand | §22.3, §13.4 |
| 1933 | Hasse proves RH for elliptic curves; Skewes' first bound | App. $D$, §20.3 |
| 1936 | Titchmarsh and Comrie verify the first 1,041 zeros | §18.4 |
| 1937 | Vinogradov's three-primes theorem | App. $F$ |
| 1942 | Selberg: a positive proportion of zeros on the line | §18.3 |
| 1947 | Selberg's sieve | §6.4 |
| 1948 | Weil proves RH for curves; Selberg and Erdős find the elementary proof of the PNT | App. $D$, App. I |
| 1953 | Turing's computation of zeros on the Manchester Mark 1 | §21.5 |
| 1958 | Vinogradov–Korobov zero-free region | §14.5 |
| 1965 | Bombieri–Vinogradov theorem | App. $C$, $E$ |
| 1972–73 | Montgomery's pair correlation; Dyson's remark | App. $H$ |
| 1973 | Chen: every large even number is $p + P_{2}$ | §6.5, App. $F$ |
| 1974 | Deligne completes the Weil conjectures; Levinson: more than one third of zeros on the line | App. $D$, §18.3 |
| 1977 | RSA cryptosystem | App. $J$ |
| 1980 | Newman's short proof of the PNT | Ch. 15 |
| 1984 | Robin's criterion | §20.5 |
| 1985 | Odlyzko and te Riele disprove Mertens' conjecture | §20.2 |
| 1987 | Odlyzko's computations confirm random-matrix statistics | App. $H$ |
| 1989 | Conrey: more than two fifths of zeros on the line | §18.3 |
| 2002 | AKS primality test | App. $J$ |
| 2004 | Green–Tao: arbitrarily long progressions of primes | §1.6 |
| 2005 | Goldston–Pintz–Yıldırım | App. $E$ |
| 2013 | Zhang: bounded gaps; Maynard–Tao; Helfgott: ternary Goldbach | App. $E$, $F$ |
| 2018 | Rodgers–Tao: the de Bruijn–Newman constant is non-negative | §22.4, App. $G$ |
| 2021 | Platt–Trudgian: RH verified to height $3 \times  10^{12}$ | §18.4 |
| 2022 | $\pi (10^{29} )$ computed by Walisch and Baugh | §2.4, §3.1 |
| 2024 | Largest known prime, $2^{136279841}  - 1$ | App. $J$ |
