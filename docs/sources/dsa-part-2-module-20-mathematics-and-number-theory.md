# MODULE 20 — Mathematics and Number Theory

## 20.1 Euclidean Algorithm

Used to find the Greatest Common Divisor.

\[
GCD(a,b)=GCD(b,a\bmod b)
\]

```java
static long gcd(long a, long b) {

    while (b != 0) {

        long temp = b;

        b = a % b;

        a = temp;
    }

    return Math.abs(a);
}
```

### Dry run

```text
GCD(48,18)
GCD(18,12)
GCD(12,6)
GCD(6,0)

Answer = 6
```

Time O(log min(a,b)) for positive inputs.

### LCM

```java
long lcm = (a == 0 || b == 0)
           ? 0
           : Math.abs((a / gcd(a, b)) * b);
```

Use appropriate numeric bounds to avoid overflow.

---

## 20.2 Sieve of Eratosthenes — LC 204

Find all prime numbers smaller than `n`.

```java
public int countPrimes(int n) {

    if (n <= 2) return 0;

    boolean[] composite = new boolean[n];

    for (int i = 2; (long) i * i < n; i++) {

        if (!composite[i]) {

            for (long j = (long) i * i;
                 j < n;
                 j += i) {

                composite[(int) j] = true;
            }
        }
    }

    int count = 0;

    for (int i = 2; i < n; i++) {

        if (!composite[i]) {

            count++;
        }
    }

    return count;
}
```

Time O(n log log n), space O(n).

---

## 20.3 Prime Factorization

```java
static void primeFactors(int n) {

    for (int i = 2; (long) i * i <= n; i++) {

        while (n % i == 0) {

            System.out.print(i + " ");

            n /= i;
        }
    }

    if (n > 1) {

        System.out.print(n);
    }
}
```

```text
Input: 60
Output: 2 2 3 5
```

Time O(√n).

---

## 20.4 Modular Arithmetic

Important formulas for positive modulus `m`:

\[
(a+b)\bmod m=((a\bmod m)+(b\bmod m))\bmod m
\]

\[
(a\times b)\bmod m=((a\bmod m)(b\bmod m))\bmod m
\]

In Java, normalize potentially negative remainders with:

```java
long answer = Math.floorMod(value, mod);
```

---

## 20.5 Modular Exponentiation

Calculate \(a^b\bmod m\) efficiently.

```java
static long modPower(long a, long b, int mod) {

    if (b < 0 || mod <= 0) {
        throw new IllegalArgumentException();
    }

    long result = 1 % mod;

    a = Math.floorMod(a, (long) mod);

    while (b > 0) {

        if ((b & 1) == 1) {

            result = (result * a) % mod;
        }

        a = (a * a) % mod;

        b >>= 1;
    }

    return result;
}
```

Time O(log b), space O(1).

---

## 20.6 Permutations and Combinations

### Permutation

Order matters.

\[
{}^nP_r=\frac{n!}{(n-r)!}
\]

### Combination

Order does not matter.

\[
{}^nC_r=\frac{n!}{r!(n-r)!}
\]

Example:

- `5P2 = 20`
- `5C2 = 10`

### Practice problems

| Problem | Approach |
|---|---|
| LC 118 — Pascal's Triangle | Add two adjacent values from the previous row |
| LC 204 — Count Primes | Sieve |
| LC 50 — Pow(x,n) | Binary exponentiation, convert exponent to long before negating |
| LC 172 — Factorial Trailing Zeroes | Count factors of 5, 25, 125 and so on |

### Trailing zeroes implementation

```java
public int trailingZeroes(int n) {

    int count = 0;

    while (n > 0) {

        n /= 5;

        count += n;
    }

    return count;
}
```
