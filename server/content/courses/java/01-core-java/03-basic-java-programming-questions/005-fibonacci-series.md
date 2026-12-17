---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-fibonacci-series",
  "slug": "fibonacci-series",
  "title": "5. Fibonacci Series",
  "order": 5,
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
## 5. Fibonacci Series

### 5.1 Concept

The Fibonacci series is a sequence where every number is the sum of the previous two numbers.

```text
0 1 1 2 3 5 8 13 21 34 55 89
```

#### Mathematical Formula

\[
F(n)=F(n-1)+F(n-2)
\]

Where,

\[
F(0)=0,\quad F(1)=1
\]

| Position (zero-based) | Calculation | Value |
|---|---|---|
| 0 | Initial value | 0 |
| 1 | Initial value | 1 |
| 2 | 0 + 1 | 1 |
| 3 | 1 + 1 | 2 |
| 4 | 1 + 2 | 3 |
| 5 | 2 + 3 | 5 |
| 6 | 3 + 5 | 8 |

### 5.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of terms: ");
        int n = sc.nextInt();

        long first = 0;
        long second = 1;

        if (n < 0 || n > 93) {

            System.out.println("Enter 0 to 93 terms");

        } else {

            for (int i = 0; i < n; i++) {

                // Print current Fibonacci number
                System.out.print(first + " ");

                // Avoid calculating beyond long range
                if (i < n - 2) {

                    long next = first + second;

                    first = second;
                    second = next;

                } else {
                    first = second;
                }
            }
        }

        sc.close();
    }
}
```

### 5.3 Understand the Main Logic

The most important part of Fibonacci programming is updating the variables.

```java
long next = first + second;

first = second;

second = next;
```

Suppose,

```java
first = 2;
second = 3;
```

#### Step 1

```java
next = first + second;
```

```text
next = 2 + 3 = 5
```

#### Step 2

```java
first = second;
```

```text
first = 3
```

#### Step 3

```java
second = next;
```

```text
second = 5
```

Now the next iteration will calculate `3 + 5`.

### 5.4 Dry Run

Consider the first seven terms.

| Iteration | First | Second | Printed |
|---|---|---|---|
| 1 | 0 | 1 | 0 |
| 2 | 1 | 1 | 1 |
| 3 | 1 | 2 | 1 |
| 4 | 2 | 3 | 2 |
| 5 | 3 | 5 | 3 |
| 6 | 5 | 8 | 5 |
| 7 | 8 | 8 | 8 |

**Output**

```text
0 1 1 2 3 5 8
```

The final iteration only prints the remaining value.

### 5.5 Recursive Fibonacci

```java
public static long fibonacci(int n) {

    if (n < 0) {
        throw new IllegalArgumentException();
    }

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}
```

This version is useful for learning recursion. It repeats calculations and becomes very slow for larger inputs.

### 5.6 Complexity

| Approach | Time | Space |
|---|---|---|
| Iterative | O(n) | O(1) |
| Basic recursion | O(2ⁿ) upper bound | O(n) |
| Memoization | O(n) | O(n) |
| Fast doubling | O(log n) arithmetic steps | O(log n) recursive stack |

### 5.7 Practice Questions

- Find the Nth Fibonacci number.
- Find the sum of Fibonacci numbers.
- Print Fibonacci numbers within a range.
- Check whether a number belongs to the Fibonacci series.
- LeetCode 509 – Fibonacci Number.
- LeetCode 70 – Climbing Stairs.
