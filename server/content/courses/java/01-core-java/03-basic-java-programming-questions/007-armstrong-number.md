---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-armstrong-number",
  "slug": "armstrong-number",
  "title": "6. Armstrong Number",
  "order": 7,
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
## 6. Armstrong Number

### 6.1 Concept

An Armstrong number is a non-negative integer that is equal to the sum of its digits, each raised to the power of the total number of digits.

#### Example 1 – 153

Total digits = 3.

\[
153=1^3+5^3+3^3
\]

\[
=1+125+27=153
\]

Therefore, 153 is an Armstrong number.

#### Example 2 – 9474

Total digits = 4.

\[
9^4+4^4+7^4+4^4
\]

\[
=6561+256+2401+256=9474
\]

#### Examples

```text
0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
153, 370, 371, 407, 1634, 8208, 9474
```

### 6.2 Algorithm

1. Store the original number.
2. Count the total digits.
3. Extract each digit.
4. Calculate the digit raised to the total digit count.
5. Add the result to a sum.
6. Compare the sum with the original number.

### 6.3 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        if (num < 0) {
            System.out.println("Not an Armstrong Number");
            sc.close();
            return;
        }

        int original = num;

        // Count digits
        int count = String.valueOf(num).length();

        long sum = 0;

        while (num > 0) {

            // Extract last digit
            int digit = num % 10;

            // Calculate digit raised to count
            long power = 1;

            for (int i = 1; i <= count; i++) {
                power *= digit;
            }

            // Add calculated power
            sum += power;

            // Remove last digit
            num /= 10;
        }

        // Compare original number with sum
        if (sum == original) {

            System.out.println("Armstrong Number");

        } else {

            System.out.println("Not an Armstrong Number");
        }

        sc.close();
    }
}
```

### 6.4 Code Explanation

```java
int original = num;
```

The value of `num` changes during the loop. We save its original value for the final comparison.

```java
int count = String.valueOf(num).length();
```

Converts the number into a string and calculates its length.

```java
long power = 1;
```

Stores the power of the current digit.

```java
power *= digit;
```

Repeated multiplication calculates the required power.

### 6.5 Dry Run

Consider `num = 153`.

| num | Digit | Power | Sum | Remaining num |
|---|---|---|---|---|
| 153 | 3 | 3³ = 27 | 27 | 15 |
| 15 | 5 | 5³ = 125 | 152 | 1 |
| 1 | 1 | 1³ = 1 | 153 | 0 |

```text
original = 153
sum = 153

Armstrong Number
```

### 6.6 Complexity

For `d` digits:

- Time Complexity – **O(d²)**
- Auxiliary Space – **O(d)** because of string conversion.

### 6.7 Practice Questions

- Print Armstrong numbers between 1 and 10000.
- Count Armstrong numbers within a range.
- Check Armstrong numbers without string conversion.
- Check Armstrong numbers using a separate power method.
