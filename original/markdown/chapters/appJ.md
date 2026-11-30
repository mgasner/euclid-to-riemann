# Appendix J. Primality Testing and Cryptography

Deciding whether a large number is prime turns out to be easy, while finding its factors appears to be hard. Modern cryptography is built on that asymmetry. This appendix explains both halves, shows where the Prime Number Theorem and the Generalized Riemann Hypothesis enter, and corrects the claim that a proof of the Riemann Hypothesis would threaten encryption.

## J.1 Fermat's test and its failure

By Fermat's little theorem (Exercise 1.15), if n is prime and gcd(a, n) = 1, then aⁿ⁻¹ ≡ 1 (mod n). Computing aⁿ⁻¹ mod n takes about log₂ n squarings, so for a 600-digit n the test is instant, while trial division up to √n would take longer than the age of the universe.

If aⁿ⁻¹ ≢ 1, then n is certainly composite, though the test finds no factor. If aⁿ⁻¹ ≡ 1, n is probably prime, but not certainly: 341 = 11 × 31 satisfies 2³⁴⁰ ≡ 1 (mod 341). Worse, the **Carmichael numbers** fool the test for every base coprime to them; the smallest is 561 = 3 × 11 × 17. Alford, Granville and Pomerance proved in 1994 that there are infinitely many.

## J.2 Miller–Rabin

The fix uses one more fact about primes: modulo a prime, the only square roots of 1 are ±1. Write n − 1 = 2ˢd with d odd. If n is prime, then for every a coprime to n, either aᵈ ≡ 1, or one of aᵈ, a²ᵈ, a⁴ᵈ, …, a to the power 2ˢ⁻¹d is ≡ −1 (mod n). A base a for which this fails is a **witness** that n is composite.

**Theorem J.1 (Rabin, 1980; Monier, 1980).** For every odd composite n, at least three quarters of the bases a in 1 < a < n are witnesses.

So k random bases fail to detect a composite with probability at most 4⁻ᵏ. For practical purposes this settles primality: with 40 random bases, the chance of error is below 10⁻²⁴. For n < 2⁶⁴, testing the twelve prime bases 2, 3, …, 37 is known to be a proof.

**Where the Generalized Riemann Hypothesis enters.** Gary Miller showed in 1976 that if GRH holds for the Dirichlet L-functions of quadratic characters (Appendix C), then every odd composite n has a witness a ≤ 2(log n)² (Bach's constant, 1990). Testing those bases is a deterministic polynomial-time primality test. The connection is through §19.4: GRH bounds the least integer outside any proper subgroup of residues mod n, and the non-witnesses form such a subgroup.

## J.3 Unconditional and certified tests

In 2002 Agrawal, Kayal and Saxena found a deterministic polynomial-time test needing no hypothesis, based on the congruence (x + a)ⁿ ≡ xⁿ + a modulo n and a polynomial. The **AKS test** settled the theoretical question, but it is slow in practice. For large numbers of special forms there are much faster proofs: the **Lucas–Lehmer test** for Mersenne numbers 2ᵖ − 1, used by the GIMPS project to find the largest known prime, 2¹³⁶²⁷⁹⁸⁴¹ − 1, with 41,024,320 digits (October 2024); and elliptic-curve primality proving (ECPP) for general numbers of thousands of digits, which produces a certificate anyone can check quickly.

## J.4 RSA

The RSA cryptosystem (Rivest, Shamir and Adleman, 1977) works as follows.

1. Choose two large primes p and q, and publish n = pq and an exponent e coprime to (p − 1)(q − 1).
2. Keep secret the exponent d with ed ≡ 1 (mod (p − 1)(q − 1)), computed by the Euclidean algorithm (§1.2).
3. To encrypt a message m < n, send c = mᵉ mod n. To decrypt, compute cᵈ mod n, which equals m by Fermat's little theorem.

With p = 61, q = 53, n = 3233, e = 17 and d = 2753, the message 65 encrypts to 2790, and 2790 to the power 2753 mod 3233 is 65 again. Real keys use primes of about 1,024 bits.

**Finding the primes uses the Prime Number Theorem.** Near 2¹⁰²⁴, a random odd number is prime with probability about 2/log(2¹⁰²⁴) ≈ 1/355. So a key generator tests a few hundred random odd numbers with Miller–Rabin and is done in a fraction of a second.

**Security rests on factoring.** Anyone who can factor n can compute d. The best known classical algorithm, the general number field sieve, takes time roughly exp(c (log n)¹ᐟ³ (log log n)²ᐟ³), and 2048-bit moduli are far out of reach. Shor's algorithm (1994) would factor in polynomial time on a large quantum computer, which is the real threat to RSA.

**The Riemann Hypothesis is not involved.** Its truth or falsity says nothing about how hard factoring is. A proof would mainly convert some probabilistic or conditional algorithms, like Miller's, into unconditional ones. The myth probably arises because both concern primes; but locating the zeros of ζ and factoring a given n are unrelated problems.

## J.5 Exercises

J.1 ◦ Verify that 2³⁴⁰ ≡ 1 (mod 341), and that 561 is a Carmichael number. (Korselt's criterion: n is Carmichael if it is squarefree and p − 1 divides n − 1 for every prime p dividing n.)

J.2 • Show that 2047 = 23 × 89 passes the Miller–Rabin test to base 2, and find a base that is a witness.

J.3 ◦ Carry out the RSA example of §J.4 with a computer, and encrypt and decrypt a message of your choice.

J.4 ★ Implement Miller–Rabin and use it to find the smallest prime above 10¹⁰⁰. How many candidates did you test, and how does that compare with log(10¹⁰⁰)?

## J.6 Notes

R. Crandall and C. Pomerance, *Prime Numbers: A Computational Perspective* (2nd ed., 2005), is the standard reference for primality testing and factoring. M. Agrawal, N. Kayal and N. Saxena, "PRIMES is in P," *Annals of Mathematics* 160 (2004), is short and elementary.
