---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-while-loop",
  "slug": "while-loop",
  "title": "9. While Loop",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "beginner"
}
---
## 9. While Loop

### 9.1 What is a While Loop?

A `while` loop repeatedly executes a block of code as long as its condition remains true.

It is an **entry-controlled loop**, meaning the condition is checked before executing the loop body.

### 9.2 Syntax

```java
while (condition) {

    // Statements

}
```

### 9.3 Example — Print Numbers from 1 to 5

```java
public class Main {
    public static void main(String[] args) {

        int i = 1;

        while (i <= 5) {

            System.out.println(i);

            i++;
        }
    }
}
```

#### Output

```text
1
2
3
4
5
```

### 9.4 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Initialize variable]
    B --> C{Condition true?}
    C -->|Yes| D[Execute statements]
    D --> E[Update variable]
    E --> C
    C -->|No| F([End])
```

### 9.5 Dry Run

| Iteration | i | Condition | Output | Updated i |
|---|---|---|---|---|
| 1 | 1 | true | 1 | 2 |
| 2 | 2 | true | 2 | 3 |
| 3 | 3 | true | 3 | 4 |
| 4 | 4 | true | 4 | 5 |
| 5 | 5 | true | 5 | 6 |
| 6 | 6 | false | — | Stop |

### 9.6 Example — Reverse a Number

This is an important placement programming question.

#### Input

```text
1234
```

#### Output

```text
4321
```

#### Understanding the approach

To reverse a number, repeatedly perform three operations.

1. Extract the last digit.
2. Append the digit to the reversed number.
3. Remove the last digit from the original number.

#### Important mathematical operations

```java
1234 % 10
```

Result

```text
4
```

The modulus operator extracts the last digit for a positive integer.

```java
1234 / 10
```

Result

```text
123
```

Integer division removes the last digit.

#### Java Code

```java
public class Main {
    public static void main(String[] args) {

        int number = 1234;

        // Store the reversed number
        int reverse = 0;

        while (number > 0) {

            // Extract the last digit
            int digit = number % 10;

            // Append digit to reverse
            reverse = reverse * 10 + digit;

            // Remove the last digit
            number = number / 10;
        }

        System.out.println(reverse);
    }
}
```

#### Detailed Dry Run

| Iteration | Number | Digit | Reverse Calculation | Reverse | Remaining Number |
|---|---|---|---|---|---|
| 1 | 1234 | 4 | 0 × 10 + 4 | 4 | 123 |
| 2 | 123 | 3 | 4 × 10 + 3 | 43 | 12 |
| 3 | 12 | 2 | 43 × 10 + 2 | 432 | 1 |
| 4 | 1 | 1 | 432 × 10 + 1 | 4321 | 0 |

#### Why multiply reverse by 10?

Suppose the current value is `43` and the next digit is `2`.

```java
reverse = 43 * 10 + 2;
```

```java
reverse = 430 + 2;
```

```java
reverse = 432;
```

Multiplying by 10 creates space for the next decimal digit.

#### Complexity

- Time Complexity — O(log₁₀ n) for positive `n`
- Auxiliary Space Complexity — O(1)

This introductory implementation assumes a non-negative input whose reversed value fits within `int`.

### 9.7 Example — Sum of Digits

```java
public class Main {
    public static void main(String[] args) {

        int number = 12345;
        int sum = 0;

        while (number > 0) {

            int digit = number % 10;

            sum += digit;

            number /= 10;
        }

        System.out.println(sum);
    }
}
```

#### Output

```text
15
```

#### Dry Run

| Number | Digit | Sum | Remaining Number |
|---|---|---|---|
| 12345 | 5 | 5 | 1234 |
| 1234 | 4 | 9 | 123 |
| 123 | 3 | 12 | 12 |
| 12 | 2 | 14 | 1 |
| 1 | 1 | 15 | 0 |

### 9.8 Infinite While Loop

```java
int i = 1;

while (i <= 5) {

    System.out.println(i);
}
```

Here, the value of `i` never changes.

The condition remains true forever.

#### Correct implementation

```java
int i = 1;

while (i <= 5) {

    System.out.println(i);

    i++;
}
```
