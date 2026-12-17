---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-strong-number",
  "slug": "strong-number",
  "title": "12. Strong Number",
  "order": 13,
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
## 12. Strong Number

### 12.1 Concept

A strong number is a non-negative integer equal to the sum of the factorials of its digits.

#### Example – 145

\[
145=1!+4!+5!
\]

\[
=1+24+120=145
\]

Therefore, 145 is a strong number.

#### Examples

```text
1, 2, 145, 40585
```

### 12.2 Java Program

```java
import java.util.Scanner;

public class Main {

    // Calculate factorial of a digit
    public static int factorial(int digit) {

        int fact = 1;

        for (int i = 1; i <= digit; i++) {

            fact *= i;
        }

        return fact;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        if (num < 0) {
            System.out.println("Not a Strong Number");
            sc.close();
            return;
        }

        int original = num;
        int sum = 0;

        do {

            // Extract last digit
            int digit = num % 10;

            // Add factorial of digit
            sum += factorial(digit);

            // Remove last digit
            num /= 10;

        } while (num > 0);

        if (sum == original) {

            System.out.println("Strong Number");

        } else {

            System.out.println("Not a Strong Number");
        }

        sc.close();
    }
}
```

### 12.3 Dry Run

Consider `num = 145`.

| num | Digit | Factorial | Sum |
|---|---|---|---|
| 145 | 5 | 120 | 120 |
| 14 | 4 | 24 | 144 |
| 1 | 1 | 1 | 145 |

**Output**

```text
Strong Number
```

### 12.4 Optimized Approach

There are only 10 possible decimal digits. We can store the factorials in an array.

```java
int[] fact = {
    1,       // 0!
    1,       // 1!
    2,       // 2!
    6,       // 3!
    24,      // 4!
    120,     // 5!
    720,     // 6!
    5040,    // 7!
    40320,   // 8!
    362880   // 9!
};
```

Then use

```java
sum += fact[digit];
```

This avoids recalculating factorials for repeated digits.

### 12.5 Complexity

- Time Complexity – **O(d)** because each digit is at most 9.
- Space Complexity – **O(1)**

### 12.6 Armstrong vs Perfect vs Strong Number

| Property | Armstrong | Perfect | Strong |
|---|---|---|---|
| Operation | Power | Factor sum | Factorial |
| Works with | Digits | Proper factors | Digits |
| Example | 153 | 6 | 145 |
| Calculation | 1³ + 5³ + 3³ | 1 + 2 + 3 | 1! + 4! + 5! |
