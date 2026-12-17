---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-gcd-and-hcf",
  "slug": "gcd-and-hcf",
  "title": "13. GCD and HCF",
  "order": 14,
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
## 13. GCD and HCF

### 13.1 Concept

GCD stands for **Greatest Common Divisor**.

HCF stands for **Highest Common Factor**.

Both represent the same mathematical concept.

It is the largest positive integer that divides both given integers completely, assuming at least one is non-zero.

#### Example

```text
a = 12
b = 18
```

Factors of 12:

```text
1, 2, 3, 4, 6, 12
```

Factors of 18:

```text
1, 2, 3, 6, 9, 18
```

Common factors:

```text
1, 2, 3, 6
```

Greatest common factor:

```text
6
```

### 13.2 Brute Force Approach

For positive inputs,

```java
int a = 12;
int b = 18;

int gcd = 1;

for (int i = 1; i <= Math.min(a, b); i++) {

    if (a % i == 0 && b % i == 0) {

        gcd = i;
    }
}

System.out.println(gcd);
```

Time Complexity – O(min(a, b))

### 13.3 Optimal Approach – Euclidean Algorithm

The Euclidean algorithm uses the following property.

\[
GCD(a,b)=GCD(b,a\bmod b)
\]

Repeat this process until `b` becomes zero.

### 13.4 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter first number: ");
        long a = Math.abs((long) sc.nextInt());

        System.out.print("Enter second number: ");
        long b = Math.abs((long) sc.nextInt());

        // Euclidean Algorithm
        while (b != 0) {

            // Calculate remainder
            long remainder = a % b;

            // Move b into a
            a = b;

            // Move remainder into b
            b = remainder;
        }

        System.out.println("GCD = " + a);

        sc.close();
    }
}
```

### 13.5 Code Explanation

```java
long remainder = a % b;
```

Calculates the remainder.

```java
a = b;
```

Moves the second number into the first variable.

```java
b = remainder;
```

Stores the remainder as the new second number.

This continues until the remainder becomes zero.

### 13.6 Dry Run

Consider `a = 48`, `b = 18`.

| Iteration | a | b | a % b | New a | New b |
|---|---|---|---|---|---|
| 1 | 48 | 18 | 12 | 18 | 12 |
| 2 | 18 | 12 | 6 | 12 | 6 |
| 3 | 12 | 6 | 0 | 6 | 0 |

**Output**

```text
GCD = 6
```

### 13.7 Recursive Approach

For non-negative inputs,

```java
public static long gcd(long a, long b) {

    if (b == 0) {
        return a;
    }

    return gcd(b, a % b);
}
```

### 13.8 Complexity

| Approach | Time | Space |
|---|---|---|
| Brute force | O(min(a,b)) | O(1) |
| Euclidean iterative | O(log min(a,b)) | O(1) |
| Euclidean recursive | O(log min(a,b)) | O(log min(a,b)) |

The logarithmic bounds apply when both inputs are positive.

### 13.9 Important Edge Cases

| Input | GCD |
|---|---|
| 12, 18 | 6 |
| 5, 7 | 1 |
| 0, 10 | 10 |
| 20, 20 | 20 |
| -12, 18 | 6 |
| 0, 0 | 0 by programming convention |

### 13.10 Practice Questions

- Find GCD of three numbers.
- Find GCD of an array.
- Check whether two numbers are coprime.
- Find GCD using recursion.
- LeetCode 1979 – Find Greatest Common Divisor of Array.
