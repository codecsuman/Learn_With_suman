---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-reverse-a-number",
  "slug": "reverse-a-number",
  "title": "8. Reverse a Number",
  "order": 9,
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
## 8. Reverse a Number

### 8.1 Problem Statement

Reverse the digits of a given integer.

| Input | Output |
|---|---|
| 1234 | 4321 |
| 9876 | 6789 |
| 1200 | 21 |
| -123 | -321 |
| 0 | 0 |

### 8.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        long reverse = 0;

        while (num != 0) {

            // Extract last digit
            int digit = num % 10;

            // Add digit to reversed number
            reverse = reverse * 10 + digit;

            // Remove last digit
            num /= 10;
        }

        System.out.println("Reversed Number = " + reverse);

        sc.close();
    }
}
```

### 8.3 Why Use `num != 0`?

```java
while (num != 0)
```

This condition supports both positive and negative integers.

For example,

```java
-123 % 10 = -3
-123 / 10 = -12
```

The negative sign is preserved automatically.

### 8.4 Dry Run

Consider `num = 1234`.

| Iteration | num | Digit | Reverse | Updated num |
|---|---|---|---|---|
| 1 | 1234 | 4 | 4 | 123 |
| 2 | 123 | 3 | 43 | 12 |
| 3 | 12 | 2 | 432 | 1 |
| 4 | 1 | 1 | 4321 | 0 |

**Output**

```text
Reversed Number = 4321
```

### 8.5 Integer Overflow

Reversing an integer can produce a result larger than the maximum `int` value.

For example,

```text
1534236469 → 9646324351
```

The program uses `long` to safely store the reversed value of any Java `int`.

### 8.6 Complexity

- Time Complexity – **O(d)**
- Space Complexity – **O(1)**

### 8.7 Practice Questions

- LeetCode 7 – Reverse Integer.
- Reverse a number using recursion.
- Reverse a number using StringBuilder.
- Reverse a number with overflow checking.
