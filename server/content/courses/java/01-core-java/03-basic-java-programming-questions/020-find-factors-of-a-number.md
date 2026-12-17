---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-find-factors-of-a-number",
  "slug": "find-factors-of-a-number",
  "title": "19. Find Factors of a Number",
  "order": 20,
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
## 19. Find Factors of a Number

### 19.1 Concept

A factor is a number that divides another number completely without leaving a remainder.

#### Example

```text
Number = 12
```

Factors:

```text
1 2 3 4 6 12
```

### 19.2 Brute Force Approach

For positive integers,

```java
int num = 12;

for (long i = 1; i <= num; i++) {

    if (num % i == 0) {

        System.out.print(i + " ");
    }
}
```

Time Complexity – O(n)

### 19.3 Optimized Approach

Factors occur in pairs.

Consider `num = 36`.

| First Factor | Second Factor |
|---|---|
| 1 | 36 |
| 2 | 18 |
| 3 | 12 |
| 4 | 9 |
| 6 | 6 |

We can find all the factors by checking only up to √n.

### 19.4 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a positive number: ");
        int num = sc.nextInt();

        if (num <= 0) {

            System.out.println("Enter a positive integer");

            sc.close();
            return;
        }

        for (int i = 1; i <= num / i; i++) {

            if (num % i == 0) {

                // Print first factor
                System.out.print(i + " ");

                // Avoid duplicate square root
                if (i != num / i) {

                    // Print corresponding factor
                    System.out.print(num / i + " ");
                }
            }
        }

        sc.close();
    }
}
```

### 19.5 Code Explanation

```java
if (num % i == 0)
```

Checks whether `i` is a factor.

```java
num / i
```

Returns the corresponding factor.

For example,

```text
36 / 3 = 12
```

Therefore, both 3 and 12 are factors.

#### Why Check This Condition?

```java
if (i != num / i)
```

Consider,

```text
36 / 6 = 6
```

Both factors are the same.

Without this condition, 6 would be printed twice.

### 19.6 Dry Run

Consider `num = 36`.

| i | 36 % i | Corresponding Factor | Printed |
|---|---|---|---|
| 1 | 0 | 36 | 1, 36 |
| 2 | 0 | 18 | 2, 18 |
| 3 | 0 | 12 | 3, 12 |
| 4 | 0 | 9 | 4, 9 |
| 5 | 1 | — | — |
| 6 | 0 | 6 | 6 |

**Output**

```text
1 36 2 18 3 12 4 9 6
```

The optimized approach prints factors in pairs. For ascending order, store the factors and sort them or use two separate passes.

### 19.7 Complexity

| Approach | Time | Space |
|---|---|---|
| Brute force | O(n) | O(1) |
| Factor pairs | O(√n) | O(1) |

### 19.8 Practice Questions

- Count the factors of a number.
- Find the sum of factors.
- Find all prime factors.
- Find the largest prime factor.
- Find the Kth factor.
- LeetCode 1492 – The kth Factor of n.
