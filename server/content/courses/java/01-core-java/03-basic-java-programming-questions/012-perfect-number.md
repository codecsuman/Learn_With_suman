---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-perfect-number",
  "slug": "perfect-number",
  "title": "11. Perfect Number",
  "order": 12,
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
## 11. Perfect Number

### 11.1 Concept

A perfect number is a positive integer equal to the sum of its positive factors excluding itself.

#### Example 1 – 6

Factors of 6:

```text
1, 2, 3, 6
```

Exclude 6.

```text
1 + 2 + 3 = 6
```

Therefore, 6 is a perfect number.

#### Example 2 – 28

```text
1 + 2 + 4 + 7 + 14 = 28
```

#### Examples of Perfect Numbers

```text
6, 28, 496, 8128
```

### 11.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        long sum = 0;

        // Check factors excluding the number itself
        for (int i = 1; i <= num / 2; i++) {

            if (num % i == 0) {

                // Add proper factor
                sum += i;
            }
        }

        if (num > 0 && sum == num) {

            System.out.println("Perfect Number");

        } else {

            System.out.println("Not a Perfect Number");
        }

        sc.close();
    }
}
```

### 11.3 Why Check Until `num / 2`?

For any positive integer greater than 1, its largest proper positive factor cannot exceed half of the number.

For example,

```text
Number = 28

Largest proper factor = 14
```

Therefore, checking beyond 14 is unnecessary.

### 11.4 Dry Run

Consider `num = 6`.

| i | 6 % i | Factor? | Sum |
|---|---|---|---|
| 1 | 0 | Yes | 1 |
| 2 | 0 | Yes | 3 |
| 3 | 0 | Yes | 6 |

```text
sum == num
6 == 6

Perfect Number
```

### 11.5 Optimized Approach

```java
public static boolean isPerfect(int num) {

    if (num <= 1) {
        return false;
    }

    long sum = 1;

    for (int i = 2; i <= num / i; i++) {

        if (num % i == 0) {

            sum += i;

            // Add corresponding factor
            if (i != num / i) {
                sum += num / i;
            }
        }
    }

    return sum == num;
}
```

The second condition prevents counting the square root twice.

### 11.6 Complexity

| Approach | Time | Space |
|---|---|---|
| Basic | O(n) | O(1) |
| Optimized | O(√n) | O(1) |

**Related problem:** LeetCode 507 – Perfect Number.
