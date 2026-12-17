---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-prime-number",
  "slug": "prime-number",
  "title": "2. Prime Number",
  "order": 2,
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
## 2. Prime Number

### 2.1 Problem Statement

Write a Java program to check whether a given number is prime.

### 2.2 Concept

A prime number is a positive integer greater than 1 that has exactly two positive factors.

- 1
- The number itself

| Number | Factors | Result |
|---|---|---|
| 1 | 1 | Neither prime nor composite |
| 2 | 1, 2 | Prime |
| 3 | 1, 3 | Prime |
| 4 | 1, 2, 4 | Composite |
| 5 | 1, 5 | Prime |
| 7 | 1, 7 | Prime |
| 9 | 1, 3, 9 | Composite |
| 11 | 1, 11 | Prime |

**Important points**

- 2 is the smallest prime number.
- 2 is the only even prime number.
- 0 and 1 are not prime.
- Negative numbers are not prime.

### 2.3 Brute Force Approach

Check divisibility from 2 to `num - 1`.

```java
int num = 17;
boolean isPrime = num > 1;

for (int i = 2; i < num; i++) {

    if (num % i == 0) {
        isPrime = false;
        break;
    }
}

System.out.println(isPrime);
```

Time Complexity – **O(n)**

### 2.4 Optimal Approach

We only need to check divisibility up to the square root of the number.

#### Why square root?

Consider the number 36.

| First Factor | Second Factor |
|---|---|
| 1 | 36 |
| 2 | 18 |
| 3 | 12 |
| 4 | 9 |
| 6 | 6 |

After 6, the factor pairs repeat in reverse order.

\[
\sqrt{36}=6
\]

If a number is composite, at least one factor in a non-trivial factor pair must be less than or equal to its square root.

Therefore, checking up to the square root is sufficient.

### 2.5 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        // Initially assume the number is prime
        boolean isPrime = true;

        // Numbers less than 2 are not prime
        if (num <= 1) {
            isPrime = false;
        }

        // Check divisibility up to square root
        for (int i = 2; i <= num / i; i++) {

            // If a factor is found
            if (num % i == 0) {

                isPrime = false;

                // Stop checking further
                break;
            }
        }

        if (isPrime) {
            System.out.println("Prime Number");
        } else {
            System.out.println("Not a Prime Number");
        }

        sc.close();
    }
}
```

### 2.6 Code Explanation

#### Boolean Variable

```java
boolean isPrime = true;
```

We initially assume that the number is prime.

If we find any additional factor, we change the value to `false`.

#### Loop Condition

```java
for (int i = 2; i <= num / i; i++)
```

For positive numbers, this checks the same mathematical boundary as the following condition.

```java
i * i <= num
```

Using `i <= num / i` avoids integer overflow when multiplying large integers.

#### Divisibility Check

```java
if (num % i == 0)
```

If the remainder is zero, a factor has been found.

#### Break Statement

```java
break;
```

Once we find a factor, we already know the number is composite. Further iterations are unnecessary.

### 2.7 Dry Run

Consider `num = 17`.

| i | 17 / i | Loop Condition | 17 % i | isPrime |
|---|---|---|---|---|
| 2 | 8 | true | 1 | true |
| 3 | 5 | true | 2 | true |
| 4 | 4 | true | 1 | true |
| 5 | 3 | false | — | true |

**Output**

```text
Prime Number
```

Consider `num = 15`.

| i | 15 % i | Action |
|---|---|---|
| 2 | 1 | Continue |
| 3 | 0 | Set false and break |

**Output**

```text
Not a Prime Number
```

### 2.8 Complexity

| Approach | Time | Space |
|---|---|---|
| Brute force | O(n) | O(1) |
| Square root | O(√n) | O(1) |

### 2.9 Interview Questions

- Why is 1 not a prime number?
- Why do we check only up to √n?
- Why do we use `break`?
- Can we skip even divisors after checking 2?
- What is the Sieve of Eratosthenes?
