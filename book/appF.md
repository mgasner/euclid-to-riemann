---
id: appF
number: "F"
title: "Goldbach and the Circle Method"
---
In a letter to Euler in 1742, Christian Goldbach conjectured that every integer greater than 2 is a sum of three primes (counting 1 as a prime, as was then common). Euler replied that this would follow from the statement that every even number greater than 2 is a sum of two primes, which he believed but could not prove. This appendix describes the circle method, which proved the three-primes version, and explains why the two-primes version remains open.

## The conjectures and the data {#sec-F.1}

- **The binary (strong) Goldbach conjecture**: every even $N > 2$ is a sum of two primes. It has been verified for all $N$ up to $4 \times 10^{18}$ (Oliveira e Silva, Herzog and Pardi, 2014).
- **The ternary (weak) Goldbach conjecture**: every odd $N > 5$ is a sum of three primes. It follows from the binary one, and it was proved by Harald Helfgott in 2013.

The number $g(N)$ of ways to write an even $N$ as $p + q$ with $p \le q$ grows steadily. Hardy and Littlewood predicted its size from a heuristic like that of @sec-1.6, with a correction for the primes dividing $N$:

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

The prediction is excellent, and $g(N)$ grows like $N/(\log N)^{2}$, so the conjecture seems overwhelmingly likely for large $N$. Plotting $g(N)$ against $N$ gives the "Goldbach comet," whose bands correspond to the factor depending on the primes dividing $N$.

## The circle method {#sec-F.2}

Hardy and Littlewood, building on Hardy and Ramanujan's work on partitions, introduced in the 1920s a method that turns counting problems into integrals. Write $e(x) = \exp(2\pi i x)$ and

$$
S(\alpha) = \sum_{p \le N}(\log p)\,e(p\alpha).
$$

Since the integral of $e(m\alpha)$ over $[0, 1]$ is 1 if $m = 0$ and 0 otherwise, the weighted number of representations of $N$ as a sum of three primes is

$$
r_3(N) = \sum_{p_1 + p_2 + p_3 = N}\log p_1\log p_2\log p_3 = \int_0^1 S(\alpha)^3\,e(-N\alpha)\,d\alpha.
$$

The integral is split into two kinds of $\alpha$:

- **Major arcs**: $\alpha$ close to a rational $a/q$ with small $q$. There $S(\alpha)$ behaves like the sum over primes in residue classes mod $q$, which the Prime Number Theorem for progressions (@app-C) evaluates. The major arcs contribute the main term, of size $N^{2}$ times a **singular series** $\mathfrak{S}(N)$ built from local factors at each prime, as in the Hardy–Littlewood conjecture.
- **Minor arcs**: all other $\alpha$. There one needs a bound for $|S(\alpha)|$ noticeably smaller than $N$.

## Vinogradov and Helfgott {#sec-F.3}

In 1937 Ivan Vinogradov found the minor-arc bound, by decomposing the sum over primes into bilinear sums (an idea simplified later by Vaughan's identity) and estimating those by the Cauchy–Schwarz inequality. The result was

$$
r_3(N) = \tfrac12\,\mathfrak{S}(N)\,N^2\left(1 + o(1)\right),
$$

with $\mathfrak{S}(N)$ bounded below for odd $N$. So every sufficiently large odd number is a sum of three primes. "Sufficiently large" initially meant beyond an ineffective bound, later beyond about $10^{1346}$; computers could never check below that. Helfgott, in 2013, sharpened every estimate on both kinds of arc so that the threshold dropped to about $10^{27}$, and combined this with a computer verification below it, completing the proof.

## Why two primes is harder {#sec-F.4}

For two primes, the integral is of $S(\alpha)^{2}$ against $e(-N\alpha)$. The minor arcs now contribute up to the integral of $|S(\alpha)|^{2}$, which by Parseval's identity is about $N \log N$, the same size as the expected main term $N/(\log N)^{2}$ times $(\log N)^{2}$. The minor arcs cannot be shown to be smaller than the main term, and the method fails. The known partial results go around this obstacle:

- **Chen (1973)**: every large even number is a prime plus a number with at most two prime factors, by sieve methods (@sec-6.5).
- **Almost all even numbers**: the circle method shows that the number of even $N \le X$ that are not sums of two primes is at most $X^{1 - \delta}$ for some $\delta > 0$.
- **Under GRH**: the exceptional set would be at most about $X^{1/2 + \varepsilon}$.

The binary conjecture, like the twin prime conjecture, is blocked by the parity problem of @sec-6.5, and the two are often thought to require the same new idea.

## Exercises {#sec-F.5}

::: {.exercise #ex-F.1 level=routine}
Find all representations of 100 as a sum of two primes, and check that $g(100) = 6$.
:::

::: {.exercise #ex-F.2 level=idea}
Show that the integral of $e(m\alpha)$ over $[0, 1]$ is $1$ if $m = 0$ and $0$ otherwise, and derive the integral formula for $r_{3}(N)$.
:::

::: {.exercise #ex-F.3 level=explore}
Plot $g(N)$ for even $N$ up to $10^{5}$ (the Goldbach comet) and color the points by whether $3$ divides $N$. Explain the bands using the factor $(p - 1)/(p - 2)$.
:::

::: {.exercise #ex-F.4 level=explore}
(History.) Read Helfgott's account of his proof, "The ternary Goldbach problem" (2015, arXiv). What role did computation play?
:::

## Notes {#sec-F.6}

R. C. Vaughan, *The Hardy–Littlewood Method* (2nd ed., 1997), is the standard reference. M. B. Nathanson, *Additive Number Theory: The Classical Bases* (1996), gives a complete proof of Vinogradov's theorem at a level close to this book's.
