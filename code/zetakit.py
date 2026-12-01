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
    """Values mu(0..n) by a linear sieve (Chapter 2, 20)."""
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
    """Alternating zeta by averaged partial sums (Sections 12.2, 22.2)."""
    sums, t = [], 0
    for n in range(1, terms + 2):
        t += (-1) ** (n - 1) * n ** -complex(s); sums.append(t)
    for _ in range(rounds):
        sums = [(a + b) / 2 for a, b in zip(sums, sums[1:])]
    return sums[-1]

def theta(t):
    """Riemann-Siegel theta function, asymptotic series (Section 21.2)."""
    return t / 2 * math.log(t / (2 * math.pi)) - t / 2 - math.pi / 8 + 1 / (48 * t) + 7 / (5760 * t ** 3)

def Z(t):
    """Hardy's Z(t) by Riemann-Siegel with one correction term (Theorem 22.3); t > 10."""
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
