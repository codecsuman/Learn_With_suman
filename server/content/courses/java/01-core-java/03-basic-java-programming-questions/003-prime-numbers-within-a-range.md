---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-prime-numbers-within-a-range",
  "slug": "prime-numbers-within-a-range",
  "title": "3. Prime Numbers Within a Range",
  "order": 3,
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
## 3. Prime Numbers Within a Range

### 3.1 Problem Statement

Print all prime numbers between two given integers, including both endpoints.

**Input**

```text
Start = 10
End = 30
```

**Output**

```text
11 13 17 19 23 29
```

### 3.2 Approach

- Take the starting and ending numbers.
- Visit every number within the range.
- Check whether each number is prime.
- Print the number if it is prime.

### 3.3 Java Program

```java
import java.util.Scanner;

public class Main {

    // Method to check prime number
    public static boolean isPrime(int num) {

        if (num <= 1) {
            return false;
        }

        for (int i = 2; i <= num / i; i++) {

            if (num % i == 0) {
                return false;
            }
        }

        return true;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter starting number: ");
        int start = sc.nextInt();

        System.out.print("Enter ending number: ");
        int end = sc.nextInt();

        // Check every number in the range
        for (long i = start; i <= end; i++) {

            if (isPrime((int) i)) {

                System.out.print(i + " ");
            }
        }

        sc.close();
    }
}
```

### 3.4 Code Explanation

```java
public static boolean isPrime(int num)
```

This method receives an integer and returns a boolean value.

- `true` means prime.
- `false` means not prime.

```java
if (isPrime((int) i))
```

The current number is passed to the method. If it returns `true`, the number is printed.

The outer counter uses `long` so that incrementing beyond `Integer.MAX_VALUE` safely terminates the loop.

### 3.5 Dry Run

Consider the range 10 to 15.

| Number | isPrime() | Action |
|---|---|---|
| 10 | false | Skip |
| 11 | true | Print |
| 12 | false | Skip |
| 13 | true | Print |
| 14 | false | Skip |
| 15 | false | Skip |

**Output**

```text
11 13
```

### 3.6 Complexity

For a range containing `k` numbers with a positive upper bound `R`.

- Time Complexity – **O(k√R)**
- Space Complexity – **O(1)**

#### Advanced Approach

For finding all primes from 1 to a large number N, learn the **Sieve of Eratosthenes**.

- Time Complexity – O(n log log n)
- Space Complexity – O(n)

### 3.7 Practice Questions

- Count prime numbers within a range.
- Find the sum of prime numbers.
- Find the first N prime numbers.
- Find the Nth prime number.
- Find twin prime numbers.
- LeetCode 204 – Count Primes.
