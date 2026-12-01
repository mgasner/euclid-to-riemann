---
file: appJ
---

:::: {.solution for="ex-J.1" status="draft"}
**Note for the author:** As printed, Korselt's criterion omits the hypothesis that $n$ is composite. Every prime $p$ is squarefree, and $p-1 \mid p-1$, so primes satisfy the stated condition. Suggested wording: "a *composite* $n$ is a Carmichael number if and only if it is squarefree and $p-1 \mid n-1$ for every prime $p \mid n$." This does not affect the exercise, because $561$ is visibly composite.

**Part 1: $2^{340} \equiv 1 \pmod{341}$.**

We cannot apply Fermat's little theorem (Theorem 1.11) modulo $341$, because $341 = 11 \times 31$ is not prime. A direct computation works instead:
$$
2^{10} = 1024 = 3 \cdot 341 + 1, \qquad\text{so}\qquad 2^{10} \equiv 1 \pmod{341}.
$$
Since $340 = 10 \cdot 34$,
$$
2^{340} = \left(2^{10}\right)^{34} \equiv 1^{34} = 1 \pmod{341}.
$$

*Alternative (prime by prime).*

- Modulo $11$: Theorem 1.11 gives $2^{10} \equiv 1$. Since $10 \mid 340$, we get $2^{340} \equiv 1 \pmod{11}$.
- Modulo $31$: $2^5 = 32 \equiv 1$. Since $5 \mid 340$, we get $2^{340} \equiv 1 \pmod{31}$.

So the distinct primes $11$ and $31$ both divide $2^{340}-1$. By unique factorization their product $341$ divides it as well.

Thus $341$ is composite yet passes Fermat's test to base $2$.

**Part 2: $561$ is a Carmichael number.**

*Factorization.* We have $561 = 3 \cdot 187 = 3 \cdot 11 \cdot 17$. So $561$ is composite, and it is squarefree because its three prime factors are distinct.

*Korselt's condition.* We have $n - 1 = 560 = 2^4 \cdot 5 \cdot 7$, and:

- $p = 3$: $p - 1 = 2$, and $560 = 2 \cdot 280$.
- $p = 11$: $p - 1 = 10$, and $560 = 10 \cdot 56$.
- $p = 17$: $p - 1 = 16$, and $560 = 16 \cdot 35$.

All three conditions hold, so $561$ is a Carmichael number by Korselt's criterion.

*Direct check (the half of Korselt's criterion that is needed, from Theorem 1.11).* Let $\gcd(a, 561) = 1$. Then $a$ is coprime to each of $3$, $11$ and $17$, and Fermat's little theorem gives
$$
a^{2} \equiv 1 \pmod 3, \qquad a^{10} \equiv 1 \pmod{11}, \qquad a^{16} \equiv 1 \pmod{17}.
$$
Each of the exponents $2$, $10$, $16$ divides $560$, so raising each congruence to the appropriate power gives
$$
a^{560} \equiv 1 \pmod 3, \qquad a^{560} \equiv 1 \pmod{11}, \qquad a^{560} \equiv 1 \pmod{17}.
$$
The distinct primes $3$, $11$, $17$ all divide $a^{560} - 1$, so their product does too:
$$
a^{560} \equiv 1 \pmod{561}.
$$
Hence $561$ passes Fermat's test for every base coprime to it, which is the definition of a Carmichael number in §J.1.

::: rubric
- **Part 1 (about 40%).** The answer must establish $2^{340} \equiv 1 \pmod{341}$ by a valid argument. Acceptable routes:
  - Observe $2^{10} = 1024 = 3\cdot 341 + 1$, then raise to the 34th power.
  - Work modulo $11$ and $31$ separately (Fermat mod 11, and $2^5 \equiv 1 \pmod{31}$ or Fermat mod 31 with $30 \mid 340$?). Careful here: $30 \nmid 340$, so Fermat mod 31 alone does **not** suffice. The answer must use $2^5 \equiv 1 \pmod{31}$ or an equivalent order argument. It must then combine the two results via coprimality or CRT.
  - Explicit repeated squaring, by hand or by computer (e.g. `pow(2,340,341) = 1`). Accept this if the computation is clearly reported.
- **Part 2 (about 60%).** The answer must contain:
  - the factorization $561 = 3\cdot 11\cdot 17$, together with the observation that $561$ is composite and squarefree (distinct primes);
  - the checks $2 \mid 560$, $10 \mid 560$, $16 \mid 560$;
  - the conclusion via Korselt's criterion.

  Proving the needed direction directly is also fully acceptable: Fermat modulo each prime, then $a^{560} \equiv 1$ modulo each prime, then combine. An answer that notices that the criterion needs "composite" deserves credit but is not required to.
- **Common mistakes and their cost.**
  - Applying Fermat's little theorem modulo $341$ or $561$ as if they were prime. This is circular or false reasoning: no credit for that part.
  - Checking $p \mid n-1$ instead of $p-1 \mid n-1$: no credit for Part 2's criterion check.
  - Wrong factorization of $561$, or omitting the squarefree or composite observation. Minor if the factorization is correct but the squarefree remark is missing; major if the factorization is wrong.
  - Verifying $a^{560} \equiv 1 \pmod{561}$ for only a few bases (e.g. $a = 2$) and concluding that $561$ is Carmichael. This is insufficient: Part 2 is at most partly correct.
  - In the mod-31 route, claiming $2^{340}\equiv 1 \pmod{31}$ "by Fermat" without addressing $30 \nmid 340$. This is a gap: deduct moderately.
  - Arithmetic slips that do not affect the logic (e.g. writing $560 = 16\cdot 36$ but still concluding divisibility correctly): minor deduction.
- **Verdicts.**
  - **Correct:** both parts are established with valid reasoning and correct arithmetic.
  - **Partly correct:** one part is fully correct and the other has a gap. Also partly correct: both parts are present but one has a logical error such as checking only one base or misusing Fermat.
  - **Incorrect:** both parts rely on invalid reasoning (e.g. treating $341$ or $561$ as prime), or the essential checks are missing.
:::
::::

:::: {.solution for="ex-J.2" status="draft"}
**Setting up.** Let $n = 2047$. Then $n - 1 = 2046 = 2 \cdot 1023$ with $1023$ odd, so in the notation of §J.2 we have $s = 1$ and $d = 1023$.

Since $s = 1$, the list $a^{d}, a^{2d}, \ldots, a^{2^{s-1}d}$ consists of $a^{d}$ alone. So a base $a$ coprime to $n$ passes the Miller–Rabin test exactly when
$$
a^{1023} \equiv \pm 1 \pmod{2047},
$$
and it is a witness otherwise.

**Base 2 passes.** The key observation is $2047 = 2^{11} - 1$, so
$$
2^{11} = 2048 \equiv 1 \pmod{2047}.
$$
Since $1023 = 11 \cdot 93$,
$$
2^{1023} = \left(2^{11}\right)^{93} \equiv 1^{93} = 1 \pmod{2047}.
$$
Thus $2^{d} \equiv 1$, and $2047$ passes the test to base 2, even though $2047 = 23 \times 89$ is composite. (It is in fact the smallest composite with this property.)

**Base 3 is a witness.** We must show $3^{1023} \not\equiv \pm 1 \pmod{2047}$. Because $2047 = 23 \cdot 89$, it suffices to work modulo each prime factor and use Fermat's little theorem (Theorem 1.11).

*Modulo 23.* We have $3^{3} = 27 \equiv 4$ and $3^{5} = 3^{3}\cdot 3^{2} \equiv 4 \cdot 9 = 36 \equiv 13$. Hence
$$
3^{11} = 3^{5}\cdot 3^{5}\cdot 3 \equiv 169 \cdot 3 \equiv 8 \cdot 3 = 24 \equiv 1 \pmod{23}.
$$
Therefore $3^{1023} = (3^{11})^{93} \equiv 1 \pmod{23}$.

*Modulo 89.* By Fermat, $3^{88} \equiv 1$. Since $1023 = 11 \cdot 88 + 55$, we get $3^{1023} \equiv 3^{55} = 3^{44}\cdot 3^{11}$.

- **The factor $3^{44}$.** Compute $3^{4} = 81 \equiv -8$, so $3^{8} \equiv 64$. Then $3^{16} \equiv 64^{2} = 4096 = 46\cdot 89 + 2 \equiv 2$. So $3^{32} \equiv 4$, and $3^{44} = 3^{32}\cdot 3^{8}\cdot 3^{4} \equiv 4\cdot 64\cdot(-8) = -2048$. Since $2048 = 23\cdot 89 + 1$, this gives $3^{44} \equiv -1$. This agrees with quadratic reciprocity, $\left(\tfrac{3}{89}\right) = \left(\tfrac{89}{3}\right) = \left(\tfrac{2}{3}\right) = -1$, though that is not needed.
- **The factor $3^{11}$.** We have $3^{11} = 3^{8}\cdot 3^{3} \equiv 64 \cdot 27 = 1728 = 19\cdot 89 + 37 \equiv 37$.

Hence
$$
3^{1023} \equiv -37 \equiv 52 \pmod{89}.
$$

*Conclusion.* If $3^{1023} \equiv 1 \pmod{2047}$, then $3^{1023} \equiv 1 \pmod{89}$. If $3^{1023} \equiv -1 \pmod{2047}$, then $3^{1023} \equiv 88 \pmod{89}$. Neither holds, since $3^{1023} \equiv 52 \pmod{89}$. So $3$ is a Miller–Rabin witness that $2047$ is composite.

Combining the two congruences ($x \equiv 1 \bmod 23$, $x \equiv 52 \bmod 89$) by the Chinese remainder theorem gives the actual value
$$
3^{1023} \equiv 1565 \pmod{2047}.
$$
Check: $1565 = 68\cdot 23 + 1$ and $1565 = 17\cdot 89 + 52$. As a cross-check, $3^{11} = 177147 = 86\cdot 2047 + 1105$, and $1105$ is $\equiv 1 \pmod{23}$ and $\equiv 37 \pmod{89}$, consistent with the computations above.

**Remark (optional).** Base 3 is even a Fermat witness: modulo 89, $3^{2046} \equiv 52^{2} = 2704 \equiv 34 \not\equiv 1$. Not every base works. Powers of 2 such as $4, 8, \ldots$ and $a = 2046 \equiv -1$ also pass.

Counting solutions of $a^{1023} \equiv 1$ and of $a^{1023} \equiv -1$ modulo $23$ and $89$ gives $11\cdot 11 + 11\cdot 11 = 242$ non-witnesses in $0 < a < 2047$. That is about $12\%$, comfortably within the bound of Theorem J.1.

::: rubric
- **Essential facts / steps a correct answer must contain:**
  1. The decomposition $2046 = 2^{1}\cdot 1023$, i.e. $s = 1$, $d = 1023$. It must also say, at least implicitly, that the test therefore reduces to checking whether $a^{1023} \equiv \pm 1 \pmod{2047}$.
  2. A correct verification that $2^{1023} \equiv 1 \pmod{2047}$. The intended idea is $2^{11} = 2048 \equiv 1$ and $11 \mid 1023$. Explicit square-and-multiply or a computer computation showing the value $1$ is also acceptable.
  3. A specific base $a$ together with a verified claim that $a^{1023} \not\equiv \pm 1 \pmod{2047}$.
     - For $a = 3$ the value is $1565$, or equivalently $\equiv 1 \pmod{23}$ and $\equiv 52 \pmod{89}$.
     - Any other correct witness is acceptable if the computation is shown or the value is stated and correct.
- **Acceptable alternative approaches:**
  - Reducing modulo 23 and 89 via Fermat/CRT, as in the reference solution.
  - Direct modular exponentiation by hand or by computer, with the resulting residue reported.
  - A non-coprime base such as $a = 23$ or $a = 89$ technically fails the condition, since $23^{1023} \equiv 0 \pmod{23}$. Accept it as correct only if the answer verifies that $a^{1023} \not\equiv \pm1$. Good feedback should note that this is a degenerate witness that already reveals a factor, and that the exercise's spirit is a base coprime to $n$.
- **Common mistakes and their cost:**
  - Checking only the Fermat condition $2^{2046} \equiv 1$ for "passes" without the Miller–Rabin condition on $2^{1023}$: this misses the point of the exercise and makes the base-2 part at most partly correct.
  - Getting $s$ or $d$ wrong, for example treating $2046$ as having higher 2-power: major error.
  - Proposing a base that actually passes, such as $4$, $8$, $16$, or $2046$: the witness part is incorrect.
  - Claiming a base is a witness without any computation or stated residue: the witness part is only partly correct.
  - Arithmetic slips that do not change the conclusion (e.g. a wrong intermediate residue but a correct final non-$\pm1$ verdict confirmed another way): minor deduction.
  - Arguing "$3^{1023} \not\equiv 1 \pmod{89}$, hence a witness" while forgetting to rule out $-1$: minor gap.
- **Verdicts:**
  - *Correct:* both parts are done with valid verification (items 1–3).
  - *Partly correct:* exactly one part is done correctly, or both parts are done but with an unverified witness, a Fermat-only check for base 2, or a significant arithmetic gap.
  - *Incorrect:* the base-2 claim is not established, the proposed witness is not actually a witness, or the Miller–Rabin condition is misstated.
:::
::::

:::: {.solution for="ex-J.3" status="draft"}
**What has to be computed.** The example of §J.4 uses $p = 61$, $q = 53$, $e = 17$, $d = 2753$. We check that these numbers really form an RSA key, reproduce $65 \mapsto 2790 \mapsto 65$, and then encrypt and decrypt a message of our own. All modular powers are computed by repeated squaring (§J.1). In Python this is `pow(m, e, n)`.

**1. The key.**
$$
n = pq = 61 \cdot 53 = 3233,\qquad (p-1)(q-1) = 60 \cdot 52 = 3120 .
$$

*$e$ is admissible.* The Euclidean algorithm (§1.2) gives
$$
3120 = 183 \cdot 17 + 9,\qquad 17 = 1\cdot 9 + 8,\qquad 9 = 1 \cdot 8 + 1,
$$
so $\gcd(17, 3120) = 1$.

*The secret exponent.* Running the algorithm backwards:
$$
1 = 9 - 8 = 9 - (17 - 9) = 2\cdot 9 - 17 = 2(3120 - 183\cdot 17) - 17 = 2\cdot 3120 - 367\cdot 17 .
$$
Hence $d \equiv -367 \equiv 3120 - 367 = 2753 \pmod{3120}$. As a check, $17 \cdot 2753 = 46801 = 15\cdot 3120 + 1$. In Python 3.8+, `pow(17, -1, 3120)` returns `2753`.

**2. Encrypting $m = 65$.** We have $17 = 16 + 1$, and all reductions are mod $3233$:

| power | computation | value mod 3233 |
|---|---|---|
| $65^2$ | $4225 - 3233$ | $992$ |
| $65^4$ | $992^2 = 984064 = 304\cdot 3233 + 1232$ | $1232$ |
| $65^8$ | $1232^2 = 1517824 = 469 \cdot 3233 + 1547$ | $1547$ |
| $65^{16}$ | $1547^2 = 2393209 = 740 \cdot 3233 + 789$ | $789$ |
| $65^{17}$ | $789 \cdot 65 = 51285 = 15\cdot 3233 + 2790$ | $\mathbf{2790}$ |

So $c = 2790$, as stated in §J.4. The computer gives `pow(65, 17, 3233) == 2790`.

**3. Decrypting.** On the computer, `pow(2790, 2753, 3233)` returns `65`. Since $2753 = 2^{11} + 2^9 + 2^7 + 2^6 + 1$, this takes 11 squarings and 4 further multiplications mod 3233.

Independent hand check, working mod $p$ and mod $q$ separately:

- $2753 \equiv 53 \pmod{60}$ and $2753 \equiv 49 \pmod{52}$.
- $2790 \equiv 45 \pmod{61}$ and $2790 \equiv 34 \pmod{53}$.

Mod 61: $4^3 = 64 \equiv 3$, so $4^{15} \equiv 3^5 = 243 \equiv -1$ and $4^{17} \equiv -16 \equiv 45$. By Fermat (Theorem 1.11), $45^{53} \equiv 4^{17\cdot 53} = 4^{901} \equiv 4^{1} = 4$, because $901 \equiv 1 \pmod{60}$.

Mod 53: $12^2 \equiv -15$, $12^4 \equiv 13$, $12^8 \equiv 10$, $12^{16} \equiv -6$, so $12^{17} \equiv -72 \equiv 34$. Then $34^{49} \equiv 12^{833} \equiv 12$, because $833 \equiv 1 \pmod{52}$.

The plaintext $x$ therefore satisfies $x \equiv 4 \pmod{61}$ and $x \equiv 12 \pmod{53}$. The number $65$ does both, and $x$ is determined mod $3233$, so $x = 65$.

**4. A message of my choice.** Encode letters as A = 01, …, Z = 26 and take the word "HI": $m = 0809 = 809$. This is valid because $0 \le 809 < 3233$.

*Encrypt.* Mod 3233:
$$
809^2 \equiv 1415,\quad 809^4 \equiv 1415^2 = 2002225 \equiv 998,\quad 809^8 \equiv 998^2 = 996004 \equiv 240,
$$
$$
809^{16} \equiv 240^2 = 57600 \equiv 2639,\quad 809^{17} \equiv 2639\cdot 809 = 2134951 = 660\cdot 3233 + 1171 \equiv 1171 .
$$
So $c = 1171$, which agrees with `pow(809, 17, 3233)`.

Check mod the primes. We have $809 \equiv 16 \pmod{61}$, and $16^{17} = 4^{34} \equiv 4^{4} = 256 \equiv 12$; also $1171 = 19\cdot 61 + 12$. We have $809 \equiv 14 \pmod{53}$, and $14^{17} \equiv 5$; also $1171 = 22 \cdot 53 + 5$.

*Decrypt.* `pow(1171, 2753, 3233)` returns `809`, which reads "08 09" = "HI". As in step 3:

- $1171^{2753} \equiv 12^{53} \equiv 4^{34\cdot 53} = 4^{1802} \equiv 4^2 = 16 \pmod{61}$.
- $1171^{2753} \equiv 5^{49} \equiv 14^{17\cdot 49} = 14^{833} \equiv 14 \pmod{53}$.

These are exactly the residues of $809$.

**5. Why it works for every message.** Write $ed = 1 + k(p-1)(q-1)$. If $p \nmid m$, Fermat (Theorem 1.11) gives
$$
m^{ed} = m\,(m^{p-1})^{k(q-1)} \equiv m \pmod p.
$$
If $p \mid m$, both sides are $0 \bmod p$. The same holds mod $q$. Since $p \ne q$ are primes, $pq \mid m^{ed} - m$. So $c^d \equiv m \pmod n$ for every $0 \le m < n$, including the rare $m$ sharing a factor with $n$.

A message longer than this must be cut into blocks, each with value $< 3233$. With this 12-bit toy key, two letters per block is the maximum, since $2626 < 3233$.

::: rubric
- **Essential facts / steps (for "correct"):**
  1. The key data: $n = 3233$ and $(p-1)(q-1) = 3120$.
  2. A check that $\gcd(17, 3120) = 1$, and that $d = 2753$ satisfies $17\cdot 2753 = 46801 \equiv 1 \pmod{3120}$. Either the extended Euclidean algorithm or a direct verification of the product is acceptable, as is a computer modular-inverse call such as `pow(17,-1,3120)`.
  3. Encryption of $65$ giving $2790$, and decryption of $2790$ with exponent $2753$ giving back $65$. Computer output alone is acceptable, since the exercise says "with a computer".
  4. A message of the reader's own choice, $m$ an integer with $0 \le m < 3233$. Text is fine if a stated encoding turns it into such integers or blocks. The answer must show the ciphertext $c = m^{17} \bmod 3233$ and the recovered $c^{2753} \bmod 3233 = m$.
- **Checking the reader's own message:**
  - Reference value: $809 \mapsto 1171$.
  - For other messages, check $c \equiv m^{17}$ separately mod 61 and mod 53. Use Fermat to reduce exponents: mod 61 exponents work mod 60, mod 53 exponents work mod 52.
  - If unable to verify, accept a ciphertext that is consistently decrypted back to $m$ with the stated code, unless the numbers are visibly impossible. Examples of impossible numbers: $c \ge 3233$, or $c = m$ for some $m \notin\{0,1,3232,\dots\}$ without comment.
- **Acceptable alternatives:**
  - Any language or tool with exact modular exponentiation (Python `pow`, Sage, PARI, Mathematica `PowerMod`).
  - Computing the full integer $2790^{2753}$ (about 9,500 digits) in exact big-integer arithmetic and then reducing is acceptable, just inefficient.
  - Decryption via the Chinese remainder theorem is acceptable.
  - Using a different, correctly constructed toy key in addition to the book's is fine. Replacing the book's example entirely makes the answer only partly correct.
- **Common mistakes:**
  - Using floating-point powers (spreadsheet, JavaScript `Math.pow`, `65**17 % 3233` in floats). This gives wrong results; the answer is incorrect unless caught and fixed.
  - A message $m \ge 3233$, which silently decrypts to $m \bmod 3233$. This is a major error in part 4 unless the reader notices and splits into blocks.
  - Reducing $d$ modulo $n$ instead of $(p-1)(q-1)$, or using $e$ to decrypt. This is a major error.
  - Claiming that a message with $\gcd(m, n) > 1$ cannot be decrypted. This is a minor error; it does decrypt correctly.
- **Optional but credited:** an explanation of why $c^d \equiv m$ (Fermat mod $p$ and $q$, then combine), and a remark on cost (repeated squaring, roughly $\log_2 d$ steps).
- **Verdicts:**
  - **Correct:** items 1–4 present with right numbers ($3233$, $3120$, $2790$, $65$, and a valid own round-trip).
  - **Partly correct:** the book example is right but the own message is missing, invalid ($m \ge n$) or wrong. Also partly correct: the round-trips are right but there is no check that $d$ is the inverse of $e$ and no key data at all.
  - **Incorrect:** wrong ciphertext for 65, decryption not recovering the plaintext, or no actual computation performed.
:::
::::

:::: {.solution for="ex-J.4" status="draft"}
**Note for the author:** "How many candidates did you test" depends on the reader's search strategy: every integer, odd integers only, or integers surviving a small-prime sieve. The intended comparison with $\log(10^{100})$ works for each strategy once the density is adjusted. The rubric therefore accepts any count that is consistent with a clearly stated strategy. Also, Miller–Rabin with random bases certifies compositeness but only shows *probable* primality. A careful answer should say so, and should mention a proof method (ECPP, §J.3) or the error bound $4^{-k}$ from Theorem J.1.

## What a good response contains

### 1. A correct implementation

Write $n-1 = 2^s d$ with $d$ odd. For each base $a$, compute $x = a^d \bmod n$ by fast modular exponentiation.

- If $x \equiv \pm 1$, the base is not a witness.
- Otherwise square up to $s-1$ times. If $-1$ never appears, $a$ is a witness and $n$ is composite (§J.2).

Using $k$ random bases, a composite survives with probability at most $4^{-k}$ (Theorem J.1). A typical Python implementation:

```python
import random

def is_probable_prime(n, k=40):
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for _ in range(k):
        a = random.randrange(2, n - 1)
        x = pow(a, d, n)
        if x == 1 or x == n - 1:
            continue
        for _ in range(s - 1):
            x = pow(x, 2, n)
            if x == n - 1:
                break
        else:
            return False   # a is a witness: n is composite
    return True            # probably prime

N = 10**100
n, tested = N + 1, 0
while True:
    tested += 1
    if is_probable_prime(n):
        break
    n += 2
print(n - N, tested)       # prints 267 134
```

Sanity checks a good answer may include: the routine accepts known primes and rejects $561$, $341$ and $2047$. It must still reject $2047$ even when base $2$ is drawn, which it does whenever another drawn base is a witness (cf. Exercise J.2).

### 2. The answer

The smallest prime above $10^{100}$ is
$$
10^{100} + 267 .
$$
This is the well-known "next prime after a googol". It is what `nextprime(10**100)` in PARI/GP, SymPy or Sage returns, and it can be *proved* prime by ECPP in well under a second. Every one of $10^{100}+1, \dots, 10^{100}+266$ is composite.

The number has 101 digits and $333$ bits, since $\log_2 10^{100} \approx 332.2$. Each Miller–Rabin round therefore costs about $333$ modular squarings, so the whole search is instantaneous.

### 3. Counting candidates

The count depends on the search strategy:

| Strategy | Candidates up to and including $10^{100}+267$ |
|---|---|
| every integer $10^{100}+1, 10^{100}+2,\dots$ | $267$ |
| odd integers only ($k=1,3,\dots,267$) | $134$ |
| integers coprime to $30$ | $72$ |

The last count is worked out as follows. Since $10^{100}\equiv 0 \pmod 2$, $\equiv 1 \pmod 3$ and $\equiv 0 \pmod 5$, the offset $k$ must be odd, must not be a multiple of $5$, and must satisfy $k \not\equiv 2 \pmod 3$. Modulo $30$ that leaves the residues $1,3,7,9,13,19,21,27$, which is 8 per 30. The range splits as $267 = 8\cdot 30 + 27$, and all 8 residues are $\le 27$. So the count is $64 + 8 = 72$.

A reader who runs Miller–Rabin only on candidates that survive trial division by more small primes will report a smaller number. That is fine if the strategy is stated.

### 4. Comparison with $\log(10^{100})$

We have
$$
\log(10^{100}) = 100\log 10 \approx 230.26 .
$$
By the Prime Number Theorem, a random integer near $N$ is prime with probability about $1/\log N$, so one expects to examine about $\log N \approx 230$ consecutive integers before hitting a prime.

The same heuristic adjusts for each strategy:

- For odd numbers the density is about $2/\log N \approx 1/115$, so one expects about $115$ odd candidates.
- For numbers coprime to $30$ the density is about $\frac{30}{8}\cdot\frac{1}{\log N}$. One expects about $\frac{8}{30}\cdot 230.26 \approx 61$ candidates.

The observed values $267$, $134$ and $72$ are each about $1.16$ times the expectation, since $267/230.26 \approx 1.16$.

This is an ordinary fluctuation. In the Cramér random model the waiting time is roughly geometric. The chance of needing at least $267$ integers is about $(1-1/230.26)^{267} \approx e^{-1.16} \approx 0.31$, so roughly one search in three runs this long. The agreement in order of magnitude is the point: PNT predicts the search length well. This is the same reasoning §J.4 uses for RSA key generation, where the density is $1/355$ for odd numbers near $2^{1024}$.

A good response may also observe two further points:

- Most composites are rejected by the first base, or even by small-prime trial division, so nearly all the work is spent on the final prime. Confirming it with 40 bases costs 40 full exponentiations.
- Declaring $10^{100}+267$ prime from Miller–Rabin alone carries an error probability of at most $4^{-40} < 10^{-24}$. Certainty needs a proof such as ECPP.

::: rubric
This is an explore exercise, so feedback should assess the following rather than give a strict verdict. For a summary label, use the scale at the end.

**Essential content to look for**

- **Implementation.** It must correctly implement Miller–Rabin:
  - decompose $n-1=2^s d$ with $d$ odd;
  - compute $a^d \bmod n$ by fast modular exponentiation (not by computing $a^d$ and then reducing);
  - accept when $x\equiv 1$ or some $x^{2^j}\equiv -1$ ($0\le j\le s-1$), and otherwise declare a witness;
  - use several bases, random or fixed.
- **Answer.** The prime found must be $10^{100}+267$. Any other value means a bug, for example accepting a composite or skipping candidates incorrectly.
- **Candidate count.** It must be consistent with the stated strategy: $267$ (all integers), $134$ (odd only), $72$ (coprime to 30), or a smaller number after heavier sieving, explained.
- **Comparison.** It must use $\log(10^{100}) = 100\ln 10 \approx 230.26$, the natural log, and explain the link through the Prime Number Theorem: density $\approx 1/\log N$, so the expected gap is $\approx \log N$. It must conclude that the observed count is of the same order as predicted (about 16% above).

**Signs of a strong answer**

- It adjusts the expectation for the strategy: about $115$ for odd-only, about $61$ for numbers coprime to 30.
- It comments that the excess is a normal fluctuation (e.g. a probability of about $0.3$ in the Cramér model), or links it to the $1/355$ computation in §J.4.
- It notes that Miller–Rabin gives "probable prime" with error at most $4^{-k}$ (Theorem J.1), and mentions ECPP or another library proof for certainty.
- It tests the implementation on known cases ($561$, $341$, $2047$, small primes).

**Common mistakes and their cost**

- Using $\log_{10}(10^{100}) = 100$ or $\log_2 \approx 332$ instead of the natural log. This is a significant error in the comparison: the expected count is wrong by a large factor.
- Comparing the odd-only count of $134$ directly with $230$ without the factor $2$ and concluding "fewer than expected". This is a minor-to-moderate conceptual slip; point out the density $2/\log N$.
- An off-by-one in the count, such as $133$ or $266$. This is minor if the strategy is otherwise clear.
- Implementing only Fermat's test, which is not what was asked. This is a moderate error, although the answer would happen to come out the same here.
- Computing $a^{n-1}$ without modular reduction, which is infeasible. Any reported result would then be suspect.
- Testing only one fixed base without comment. This is minor; it should be mentioned in feedback.
- Claiming certainty of primality from Miller–Rabin alone. This is minor; note the probabilistic nature.
- A wrong prime, such as $10^{100}+7$ or any value other than $+267$. This is serious and indicates a faulty test; feedback should suggest checking against `nextprime` or known composites.

**Summary scale**

- **Correct / strong:** working Miller–Rabin, the answer $10^{100}+267$, a count consistent with the strategy, and a PNT-based comparison with $\approx 230.26$ that is appropriately adjusted.
- **Partly correct:** right prime but a missing or flawed comparison (wrong log, no density adjustment, no PNT explanation). Or a sound method and comparison with a minor counting slip.
- **Incorrect:** wrong prime, no working primality test, or no meaningful comparison with $\log(10^{100})$.
:::
::::
