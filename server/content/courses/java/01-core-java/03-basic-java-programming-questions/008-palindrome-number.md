---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-palindrome-number",
  "slug": "palindrome-number",
  "title": "7. Palindrome Number",
  "order": 8,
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
## 7. Palindrome Number

### 7.1 Concept

A palindrome number remains the same when its digits are reversed.

| Original | Reverse | Result |
|---|---|---|
| 121 | 121 | Palindrome |
| 123 | 321 | Not palindrome |
| 1221 | 1221 | Palindrome |
| 1001 | 1001 | Palindrome |
| 10 | 1 | Not palindrome |
| -121 | — | Not palindrome |

### 7.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        // Preserve original number
        int original = num;

        long reverse = 0;

        while (num > 0) {

            // Extract last digit
            int digit = num % 10;

            // Append digit to reverse
            reverse = reverse * 10 + digit;

            // Remove last digit
            num /= 10;
        }

        // Compare reversed and original number
        if (original == reverse) {

            System.out.println("Palindrome Number");

        } else {

            System.out.println("Not a Palindrome Number");
        }

        sc.close();
    }
}
```

### 7.3 Most Important Logic

```java
reverse = reverse * 10 + digit;
```

Suppose,

```java
reverse = 12;
digit = 3;
```

We want to create `123`.

```text
12 × 10 = 120

120 + 3 = 123
```

Multiplying by 10 creates space for the next digit.

### 7.4 Dry Run

Consider `num = 121`.

| num | Digit | Previous Reverse | Calculation | New Reverse |
|---|---|---|---|---|
| 121 | 1 | 0 | 0 × 10 + 1 | 1 |
| 12 | 2 | 1 | 1 × 10 + 2 | 12 |
| 1 | 1 | 12 | 12 × 10 + 1 | 121 |

```text
Original = 121
Reverse = 121

Palindrome Number
```

### 7.5 Complexity

- Time Complexity – **O(d)**
- Space Complexity – **O(1)**

Here `d` represents the number of digits.

### 7.6 Practice Questions

- LeetCode 9 – Palindrome Number.
- Check palindrome without converting to a string.
- Check palindrome by reversing only half of the number.
- Print palindrome numbers within a range.
- Check whether a string is a palindrome.
