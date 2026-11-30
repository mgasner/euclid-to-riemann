# Appendix F. Goldbach and the Circle Method

In a letter to Euler in 1742, Christian Goldbach conjectured that every integer greater than 2 is a sum of three primes (counting 1 as a prime, as was then common). Euler replied that this would follow from the statement that every even number greater than 2 is a sum of two primes, which he believed but could not prove. This appendix describes the circle method, which proved the three-primes version, and explains why the two-primes version remains open.

## F.1 The conjectures and the data

- **The binary (strong) Goldbach conjecture**: every even N > 2 is a sum of two primes. It has been verified for all N up to 4 × 10¹⁸ (Oliveira e Silva, Herzog and Pardi, 2014).
- **The ternary (weak) Goldbach conjecture**: every odd N > 5 is a sum of three primes. It follows from the binary one, and it was proved by Harald Helfgott in 2013.

The number g(N) of ways to write an even N as p + q with p ≤ q grows steadily. Hardy and Littlewood predicted its size from a heuristic like that of §1.6, with a correction for the primes dividing N:

```latex
g(N) \approx 2C_2 \prod_{\substack{p \mid N \\ p > 2}}\frac{p-1}{p-2}\sum_{3 \le t \le N/2}\frac{1}{\log t\,\log(N - t)}, \qquad C_2 \approx 0.6602.
```

| N | g(N) | Hardy–Littlewood prediction |
| --- | --- | --- |
| 100 | 6 | 6.9 |
| 1,000 | 28 | 26.6 |
| 10,000 | 127 | 134.6 |
| 100,000 | 810 | 810.2 |
| 1,000,000 | 5,402 | 5,417.0 |

The prediction is excellent, and g(N) grows like N/(log N)², so the conjecture seems overwhelmingly likely for large N. Plotting g(N) against N gives the "Goldbach comet," whose bands correspond to the factor depending on the primes dividing N.

## F.2 The circle method

Hardy and Littlewood, building on Hardy and Ramanujan's work on partitions, introduced in the 1920s a method that turns counting problems into integrals. Write e(x) = exp(2πix) and

```latex
S(\alpha) = \sum_{p \le N}(\log p)\,e(p\alpha).
```

Since the integral of e(mα) over \[0, 1\] is 1 if m = 0 and 0 otherwise, the weighted number of representations of N as a sum of three primes is

```latex
r_3(N) = \sum_{p_1 + p_2 + p_3 = N}\log p_1\log p_2\log p_3 = \int_0^1 S(\alpha)^3\,e(-N\alpha)\,d\alpha.
```

The integral is split into two kinds of α:

- **Major arcs**: α close to a rational a/q with small q. There S(α) behaves like the sum over primes in residue classes mod q, which the Prime Number Theorem for progressions (Appendix C) evaluates. The major arcs contribute the main term, of size N² times a **singular series** 𝔖(N) built from local factors at each prime, as in the Hardy–Littlewood conjecture.
- **Minor arcs**: all other α. There one needs a bound for |S(α)| noticeably smaller than N.

## F.3 Vinogradov and Helfgott

In 1937 Ivan Vinogradov found the minor-arc bound, by decomposing the sum over primes into bilinear sums (an idea simplified later by Vaughan's identity) and estimating those by the Cauchy–Schwarz inequality. The result was

```latex
r_3(N) = \tfrac12\,\mathfrak{S}(N)\,N^2\left(1 + o(1)\right),
```

with 𝔖(N) bounded below for odd N. So every sufficiently large odd number is a sum of three primes. "Sufficiently large" initially meant beyond an ineffective bound, later beyond about 10¹³⁴⁶; computers could never check below that. Helfgott, in 2013, sharpened every estimate on both kinds of arc so that the threshold dropped to about 10²⁷, and combined this with a computer verification below it, completing the proof.

## F.4 Why two primes is harder

For two primes, the integral is of S(α)² against e(−Nα). The minor arcs now contribute up to the integral of |S(α)|², which by Parseval's identity is about N log N, the same size as the expected main term N/(log N)² times (log N)². The minor arcs cannot be shown to be smaller than the main term, and the method fails. The known partial results go around this obstacle:

- **Chen (1973)**: every large even number is a prime plus a number with at most two prime factors, by sieve methods (§6.5).
- **Almost all even numbers**: the circle method shows that the number of even N ≤ X that are not sums of two primes is at most X to the power 1 − δ for some δ > 0.
- **Under GRH**: the exceptional set would be at most about X to the power 1/2 + ε.

The binary conjecture, like the twin prime conjecture, is blocked by the parity problem of §6.5, and the two are often thought to require the same new idea.

## F.5 Exercises

F.1 ◦ Find all representations of 100 as a sum of two primes, and check that g(100) = 6.

F.2 • Show that the integral of e(mα) over \[0, 1\] is 1 if m = 0 and 0 otherwise, and derive the integral formula for r₃(N).

F.3 ★ Plot g(N) for even N up to 10⁵ (the Goldbach comet) and color the points by whether 3 divides N. Explain the bands using the factor (p − 1)/(p − 2).

F.4 ★ (History.) Read Helfgott's account of his proof, "The ternary Goldbach problem" (2015, arXiv). What role did computation play?

## F.6 Notes

R. C. Vaughan, *The Hardy–Littlewood Method* (2nd ed., 1997), is the standard reference. M. B. Nathanson, *Additive Number Theory: The Classical Bases* (1996), gives a complete proof of Vinogradov's theorem at a level close to this book's.
