---
{
  "schemaVersion": 1,
  "id": "java-core-java-basic-java-programming-questions-count-digits",
  "slug": "count-digits",
  "title": "10. Count Digits",
  "order": 11,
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
## 10. Count Digits

### 10.1 Problem Statement

Count the total number of digits in an integer.

| Input | Output |
|---|---|
| 12345 | 5 |
| 100 | 3 |
| 7 | 1 |
| 0 | 1 |
| -1234 | 4 |

### 10.2 Java Program

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        int count = 0;

        do {

            // Increase digit count
            count++;

            // Remove last digit
            num /= 10;

        } while (num != 0);

        System.out.println("Total digits = " + count);

        sc.close();
    }
}
```

### 10.3 Why Use a Do-While Loop?

Consider the input `0`.

With a normal while loop,

```java
while (num != 0)
```

The loop would never execute, and the count would remain zero.

However, `0` contains one digit.

A do-while loop executes at least once, which handles this case automatically.

### 10.4 Dry Run

Consider `num = 1234`.

| Iteration | num | count | Updated num |
|---|---|---|---|
| 1 | 1234 | 1 | 123 |
| 2 | 123 | 2 | 12 |
| 3 | 12 | 3 | 1 |
| 4 | 1 | 4 | 0 |

### 10.5 Alternative Approach – String Conversion

```java
int num = -12345;

int count = String.valueOf(Math.abs((long) num)).length();

System.out.println(count);
```

### 10.6 Alternative Approach – Logarithm

For positive integers,

\[
Digits=\lfloor\log_{10}(n)\rfloor+1
\]

```java
int num = 12345;

int count = (int) Math.log10(num) + 1;

System.out.println(count);
```

Handle zero and negative numbers separately when using this approach. Floating-point precision also makes the division approach preferable for general integer counting.

### 10.7 Complexity

| Approach | Time | Space |
|---|---|---|
| Division | O(d) | O(1) |
| String conversion | O(d) | O(d) |
| Logarithm for fixed-width integers | O(1) | O(1) |
