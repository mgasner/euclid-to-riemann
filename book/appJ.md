---
id: appJ
number: "J"
title: "Primality Testing and Cryptography"
---
Deciding whether a large number is prime turns out to be easy, while finding its factors appears to be hard. Modern cryptography is built on that asymmetry. This appendix explains both halves, shows where the Prime Number Theorem and the Generalized Riemann Hypothesis enter, and corrects the claim that a proof of the Riemann Hypothesis would threaten encryption.

## Fermat's test and its failure {#sec-J.1}

By Fermat's little theorem (@thm-1.11), if $n$ is prime and $\gcd(a, n) = 1$, then $a^{n-1} \equiv 1 \pmod{n}$. Computing $a^{n-1} \bmod n$ takes about $\log_{2} n$ squarings, so for a 600-digit $n$ the test is instant, while trial division up to $\sqrt{n}$ would take longer than the age of the universe.

If $a^{n-1} \not\equiv 1$, then $n$ is certainly composite, though the test finds no factor. If $a^{n-1} \equiv 1$, $n$ is probably prime, but not certainly: $341 = 11 \times 31$ satisfies $2^{340} \equiv 1 \pmod{341}$. Worse, the **Carmichael numbers** fool the test for every base coprime to them; the smallest is $561 = 3 \times 11 \times 17$. Alford, Granville and Pomerance proved in 1994 that there are infinitely many.

## Miller–Rabin {#sec-J.2}

The fix uses one more fact about primes: modulo a prime, the only square roots of $1$ are $\pm 1$. Write $n - 1 = 2^{s}d$ with $d$ odd. If $n$ is prime, then for every $a$ coprime to $n$, either $a^{d} \equiv 1$, or one of $a^{d}, a^{2d}, a^{4d}, \ldots$, $a^{2^{s-1}d}$ is $\equiv -1 \pmod{n}$. A base $a$ for which this fails is a **witness** that $n$ is composite.

::: {.theorem #thm-J.1 title="Rabin, 1980; Monier, 1980"}
For every odd composite $n$, at least three quarters of the bases $a$ in $1 < a < n$ are witnesses.
:::

So $k$ random bases fail to detect a composite with probability at most $4^{-k}$. For practical purposes this settles primality: with 40 random bases, the chance of error is below $10^{-24}$. For $n < 2^{64}$, testing the twelve prime bases $2, 3, \ldots, 37$ is known to be a proof.

**Where the Generalized Riemann Hypothesis enters.** Gary Miller showed in 1976 that if GRH holds for the Dirichlet $L$-functions of quadratic characters (@app-C), then every odd composite $n$ has a witness $a \le 2(\log n)^{2}$ (Bach's constant, 1990). Testing those bases is a deterministic polynomial-time primality test. The connection is through @sec-19.4: GRH bounds the least integer outside any proper subgroup of residues mod $n$, and the non-witnesses form such a subgroup.

## Unconditional and certified tests {#sec-J.3}

In 2002 Agrawal, Kayal and Saxena found a deterministic polynomial-time test needing no hypothesis, based on the congruence $(x + a)^{n} \equiv x^{n} + a$ modulo $n$ and a polynomial. The **AKS test** settled the theoretical question, but it is slow in practice. For large numbers of special forms there are much faster proofs: the **Lucas–Lehmer test** for Mersenne numbers $2^{p} - 1$, used by the GIMPS project to find the largest known prime, $2^{136279841} - 1$, with 41,024,320 digits (October 2024); and elliptic-curve primality proving (ECPP) for general numbers of thousands of digits, which produces a certificate anyone can check quickly.

## RSA {#sec-J.4}

The RSA cryptosystem (Rivest, Shamir and Adleman, 1977) works as follows.

1. Choose two large primes $p$ and $q$, and publish $n = pq$ and an exponent $e$ coprime to $(p - 1)(q - 1)$.
2. Keep secret the exponent $d$ with $ed \equiv 1 \pmod{(p - 1)(q - 1)}$, computed by the Euclidean algorithm (@sec-1.2).
3. To encrypt a message $m < n$, send $c = m^{e} \bmod n$. To decrypt, compute $c^{d} \bmod n$, which equals $m$ by Fermat's little theorem.

With $p = 61$, $q = 53$, $n = 3233$, $e = 17$ and $d = 2753$, the message 65 encrypts to 2790, and $2790^{2753} \bmod 3233$ is 65 again. Real keys use primes of about 1,024 bits.

**Finding the primes uses the Prime Number Theorem.** Near $2^{1024}$, a random odd number is prime with probability about $2/\log(2^{1024}) \approx 1/355$. So a key generator tests a few hundred random odd numbers with Miller–Rabin and is done in a fraction of a second.

**Security rests on factoring.** Anyone who can factor $n$ can compute $d$. The best known classical algorithm, the general number field sieve, takes time roughly $\exp(c (\log n)^{1/3} (\log \log n)^{2/3})$, and 2048-bit moduli are far out of reach. Shor's algorithm (1994) would factor in polynomial time on a large quantum computer, which is the real threat to RSA.

**The Riemann Hypothesis is not involved.** Its truth or falsity says nothing about how hard factoring is. A proof would mainly convert some probabilistic or conditional algorithms, like Miller's, into unconditional ones. The myth probably arises because both concern primes; but locating the zeros of $\zeta$ and factoring a given $n$ are unrelated problems.

## Exercises {#sec-J.5}

::: {.exercise #ex-J.1 level=routine}
Verify that $2^{340} \equiv 1 \pmod{341}$, and that 561 is a Carmichael number. (Korselt's criterion: $n$ is Carmichael if it is squarefree and $p - 1$ divides $n - 1$ for every prime $p$ dividing $n$.)
:::

::: {.exercise #ex-J.2 level=idea}
Show that $2047 = 23 \times 89$ passes the Miller–Rabin test to base 2, and find a base that is a witness.
:::

::: {.exercise #ex-J.3 level=routine}
Carry out the RSA example of @sec-J.4 with a computer, and encrypt and decrypt a message of your choice.
:::

::: {.exercise #ex-J.4 level=explore}
Implement Miller–Rabin and use it to find the smallest prime above $10^{100}$. How many candidates did you test, and how does that compare with $\log(10^{100})$?
:::

## Notes {#sec-J.6}

R. Crandall and C. Pomerance, *Prime Numbers: A Computational Perspective* (2nd ed., 2005), is the standard reference for primality testing and factoring. M. Agrawal, N. Kayal and N. Saxena, "PRIMES is in P," *Annals of Mathematics* 160 (2004), is short and elementary.
