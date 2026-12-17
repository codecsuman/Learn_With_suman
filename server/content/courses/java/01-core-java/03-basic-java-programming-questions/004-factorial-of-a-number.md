---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-factorial-of-a-number",
  "slug": "factorial-of-a-number",
  "title": "4. Factorial of a Number",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Programming Questions"
  ],
  "role": "lesson",
  "topicGroup": "Basic Java Programming Questions",
  "difficulty": "beginner"
}
---
## 4. Factorial of a Number

### 4.1 Concept

The factorial of a non-negative integer is the product of all positive integers from 1 to that number.

It is represented using `!`.

\[
n!=n\times(n-1)\times(n-2)\times\dots\times1
\]

For example,

\[
5!=5\times4\times3\times2\times1=120
\]

| Number | Factorial |
|---|---|
| 0 | 1 |
| 1 | 1 |
| 2 | 2 |
| 3 | 6 |
| 4 | 24 |
| 5 | 120 |
| 6 | 720 |
| 7 | 5040 |

### 4.2 Java Program – Iterative Approach

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        // Initialize factorial with 1
        long fact = 1;

        if (num < 0) {

            System.out.println("Factorial is undefined");

        } else if (num > 20) {

            System.out.println("Result exceeds long range");

        } else {

            // Multiply numbers from 1 to num
            for (int i = 1; i <= num; i++) {

                fact = fact * i;
            }

            System.out.println("Factorial = " + fact);
        }

        sc.close();
    }
}
```

### 4.3 Code Explanation

```java
long fact = 1;
```

We initialize factorial with 1 because multiplying any number by 1 preserves its value.

If we initialize it with zero,

```java
0 * 1 = 0
0 * 2 = 0
0 * 3 = 0
```

The result will always remain zero.

```java
fact = fact * i;
```

Multiplies the previous result by the current value of `i`.

This can also be written as

```java
fact *= i;
```

### 4.4 Dry Run

Consider `num = 5`.

| i | Previous fact | Calculation | Updated fact |
|---|---|---|---|
| 1 | 1 | 1 × 1 | 1 |
| 2 | 1 | 1 × 2 | 2 |
| 3 | 2 | 2 × 3 | 6 |
| 4 | 6 | 6 × 4 | 24 |
| 5 | 24 | 24 × 5 | 120 |

**Output**

```text
Factorial = 120
```

### 4.5 Recursive Approach

```java
public static long factorial(int n) {

    if (n < 0 || n > 20) {
        throw new IllegalArgumentException("Use 0 to 20");
    }

    // Base condition
    if (n == 0 || n == 1) {
        return 1;
    }

    // Recursive call
    return n * factorial(n - 1);
}
```

#### Recursion Dry Run

```text
factorial(5)
= 5 × factorial(4)
= 5 × 4 × factorial(3)
= 5 × 4 × 3 × factorial(2)
= 5 × 4 × 3 × 2 × factorial(1)
= 5 × 4 × 3 × 2 × 1
= 120
```

### 4.6 Complexity

| Approach | Time | Auxiliary Space |
|---|---|---|
| Iterative | O(n) | O(1) |
| Recursive | O(n) | O(n) |

### 4.7 Important Interview Points

- `0! = 1`.
- The largest factorial that fits in an `int` is `12!`.
- The largest factorial that fits in a `long` is `20!`.
- Use `BigInteger` for larger factorials.
- Recursion requires stack memory.
