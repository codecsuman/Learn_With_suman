---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-sum-of-digits",
  "slug": "sum-of-digits",
  "title": "9. Sum of Digits",
  "order": 10,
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
## 9. Sum of Digits

### 9.1 Problem Statement

Calculate the sum of all digits of an integer.

**Input**

```text
12345
```

**Calculation**

```text
1 + 2 + 3 + 4 + 5 = 15
```

### 9.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int input = sc.nextInt();

        // Convert to positive long safely
        long num = Math.abs((long) input);

        int sum = 0;

        while (num > 0) {

            // Extract last digit
            int digit = (int) (num % 10);

            // Add digit to sum
            sum = sum + digit;

            // Remove last digit
            num /= 10;
        }

        System.out.println("Sum of digits = " + sum);

        sc.close();
    }
}
```

### 9.3 Code Explanation

```java
int sum = 0;
```

Addition starts from zero because adding zero preserves the existing number.

```java
sum = sum + digit;
```

Adds the extracted digit to the previous sum.

```java
long num = Math.abs((long) input);
```

Handles negative integers, including `Integer.MIN_VALUE`, by converting to `long` before taking the absolute value.

### 9.4 Dry Run

Consider `num = 12345`.

| num | Digit | Previous Sum | Updated Sum |
|---|---|---|---|
| 12345 | 5 | 0 | 5 |
| 1234 | 4 | 5 | 9 |
| 123 | 3 | 9 | 12 |
| 12 | 2 | 12 | 14 |
| 1 | 1 | 14 | 15 |

**Output**

```text
Sum of digits = 15
```

### 9.5 Complexity

- Time Complexity – **O(d)**
- Space Complexity – **O(1)**

### 9.6 Practice Questions

- Find the product of digits.
- Find the sum of even digits.
- Find the sum of odd digits.
- Find the difference between even and odd digit sums.
- Repeatedly calculate the sum until a single digit remains.
- LeetCode 258 – Add Digits.
