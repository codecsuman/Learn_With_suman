---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-power-of-a-number",
  "slug": "power-of-a-number",
  "title": "20. Power of a Number",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Programming Questions"
  ],
  "role": "lesson",
  "topicGroup": "Basic Java Programming Questions",
  "difficulty": "intermediate"
}
---
## 20. Power of a Number

### 20.1 Concept

The power of a number represents repeated multiplication of a base.

\[
a^b=\underbrace{a\times a\times\dots\times a}_{b\text{ times}}
\]

#### Example

```text
Base = 2
Exponent = 5
```

\[
2^5=2\times2\times2\times2\times2=32
\]

| Base | Exponent | Result |
|---|---|---|
| 2 | 3 | 8 |
| 3 | 4 | 81 |
| 5 | 2 | 25 |
| 7 | 0 | 1 |
| 2 | -2 | 0.25 |

### 20.2 Approach 1 – Using Loop

For non-negative integer exponents,

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter base: ");
        int base = sc.nextInt();

        System.out.print("Enter exponent: ");
        int exponent = sc.nextInt();

        if (exponent < 0) {

            System.out.println("Enter a non-negative exponent");

            sc.close();
            return;
        }

        long result = 1;

        try {

            // Multiply base repeatedly
            for (int i = 0; i < exponent; i++) {

                result = Math.multiplyExact(result, base);
            }

            System.out.println("Power = " + result);

        } catch (ArithmeticException e) {

            System.out.println("Result exceeds long range");
        }

        sc.close();
    }
}
```

`Math.multiplyExact()` detects integer overflow and throws an exception when the result cannot fit in the destination type.

### 20.3 Dry Run

Consider `base = 2`, `exponent = 5`.

| Iteration | Previous Result | Calculation | New Result |
|---|---|---|---|
| 1 | 1 | 1 × 2 | 2 |
| 2 | 2 | 2 × 2 | 4 |
| 3 | 4 | 4 × 2 | 8 |
| 4 | 8 | 8 × 2 | 16 |
| 5 | 16 | 16 × 2 | 32 |

**Output**

```text
Power = 32
```

#### Complexity

- Time Complexity – **O(n)**
- Space Complexity – **O(1)**

Here `n` represents the exponent.

---

### 20.4 Approach 2 – Using Math.pow()

```java
public class Main {

    public static void main(String[] args) {

        double result = Math.pow(2, 5);

        System.out.println(result);
    }
}
```

**Output**

```text
32.0
```

`Math.pow()` returns a `double` and supports fractional and negative exponents.

---

### 20.5 Approach 3 – Binary Exponentiation

**Important for DSA and placement interviews.**

Suppose we want to calculate

\[
2^{10}
\]

Instead of multiplying 2 ten times, we can repeatedly square the base.

\[
2^{10}=(2^5)^2
\]

\[
2^5=2\times(2^2)^2
\]

This reduces the number of operations significantly.

#### Mathematical Rules

When the exponent is even,

\[
a^n=(a^2)^{n/2}
\]

When the exponent is odd,

\[
a^n=a\times(a^2)^{(n-1)/2}
\]

### 20.6 Optimized Java Program

```java
public class Main {

    public static double power(double base, int exponent) {

        // Convert to long to safely handle Integer.MIN_VALUE
        long n = exponent;

        double result = 1.0;

        // Handle negative exponent
        if (n < 0) {

            if (base == 0) {
                throw new IllegalArgumentException(
                    "Zero cannot have a negative exponent"
                );
            }

            base = 1.0 / base;
            n = -n;
        }

        while (n > 0) {

            // If exponent is odd
            if (n % 2 == 1) {

                result *= base;
            }

            // Square the base
            base *= base;

            // Divide exponent by 2
            n /= 2;
        }

        return result;
    }

    public static void main(String[] args) {

        System.out.println(power(2, 10));

        System.out.println(power(2, -2));
    }
}
```

### 20.7 Code Explanation

#### Part 1 – Check Odd Exponent

```java
if (n % 2 == 1) {
    result *= base;
}
```

When the exponent is odd, one copy of the current base must be included in the result.

#### Part 2 – Square the Base

```java
base *= base;
```

```text
2 → 4 → 16 → 256
```

#### Part 3 – Divide Exponent

```java
n /= 2;
```

```text
10 → 5 → 2 → 1 → 0
```

The exponent is reduced by approximately half in every iteration.

### 20.8 Dry Run

Consider `base = 2`, `exponent = 10`.

| Iteration | Base | Exponent | Odd? | Updated Result | Next Base | Next Exponent |
|---|---|---|---|---|---|---|
| 1 | 2 | 10 | No | 1 | 4 | 5 |
| 2 | 4 | 5 | Yes | 4 | 16 | 2 |
| 3 | 16 | 2 | No | 4 | 256 | 1 |
| 4 | 256 | 1 | Yes | 1024 | 65536 | 0 |

**Output**

```text
1024.0
```

The implementation uses floating-point arithmetic, so very large or very small results can encounter precision or range limitations. It returns 1 for an exponent of zero, including `0^0`, following the programming convention used here.

### 20.9 Complexity Comparison

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Repeated multiplication | O(n) | O(1) |
| Recursive multiplication | O(n) | O(n) |
| Binary exponentiation | O(log n) | O(1) |

### 20.10 Practice Questions

- Calculate power without `Math.pow()`.
- Calculate power using recursion.
- Handle negative exponents.
- Implement modular exponentiation.
- LeetCode 50 – Pow(x, n).
- LeetCode 231 – Power of Two.
- LeetCode 326 – Power of Three.
- LeetCode 342 – Power of Four.
