---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-for-loop",
  "slug": "for-loop",
  "title": "8. For Loop",
  "order": 8,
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
## 8. For Loop

### 8.1 What is a For Loop?

A `for` loop repeatedly executes a block of code while its condition remains true.

It is commonly used in DSA problems involving arrays, strings, searching, sorting and patterns.

### 8.2 Syntax

```java
for (initialization; condition; update) {

    // Loop body

}
```

### 8.3 Example — Print Numbers from 1 to 5

```java
public class Main {
    public static void main(String[] args) {

        for (int i = 1; i <= 5; i++) {

            System.out.println(i);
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

### 8.4 Understanding Every Part

```java
for (int i = 1; i <= 5; i++)
```

#### Part 1 — Initialization

```java
int i = 1;
```

- Creates an integer variable.
- Assigns the starting value.
- Executes only once.

#### Part 2 — Condition

```java
i <= 5;
```

- Evaluated before each iteration.
- If true, the loop body executes.
- If false, the loop terminates.

#### Part 3 — Update

```java
i++;
```

Increases the value of `i` by one.

Equivalent to the following for this integer variable.

```java
i = i + 1;
```

#### Part 4 — Loop Body

```java
System.out.println(i);
```

Prints the current value of `i`.

### 8.5 Execution Flow

```mermaid
flowchart TD
    A([Start]) --> B[Initialization]
    B --> C{Condition true?}
    C -->|Yes| D[Execute loop body]
    D --> E[Update variable]
    E --> C
    C -->|No| F([End])
```

### 8.6 Detailed Dry Run

```java
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}
```

| Iteration | i | Condition | Output | i After Update |
|---|---|---|---|---|
| 1 | 1 | 1 <= 5 → true | 1 | 2 |
| 2 | 2 | 2 <= 5 → true | 2 | 3 |
| 3 | 3 | 3 <= 5 → true | 3 | 4 |
| 4 | 4 | 4 <= 5 → true | 4 | 5 |
| 5 | 5 | 5 <= 5 → true | 5 | 6 |
| 6 | 6 | 6 <= 5 → false | — | Stop |

**Important interview point**

For this loop, the body executes 5 times, while the condition is checked 6 times.

---

### 8.7 Reverse For Loop

```java
for (int i = 5; i >= 1; i--) {
    System.out.println(i);
}
```

#### Output

```text
5
4
3
2
1
```

Here, `i--` decreases the value of `i` by one.

### 8.8 Print Even Numbers

```java
for (int i = 2; i <= 10; i += 2) {
    System.out.println(i);
}
```

#### Output

```text
2
4
6
8
10
```

### 8.9 Sum of First N Natural Numbers

#### Problem

Given a number `n`, calculate the sum of numbers from 1 to `n`.

#### Input

```text
n = 5
```

#### Expected calculation

```text
1 + 2 + 3 + 4 + 5 = 15
```

#### Java Code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Store the accumulated sum
        int sum = 0;

        // Traverse numbers from 1 to n
        for (int i = 1; i <= n; i++) {

            // Add current number to sum
            sum = sum + i;
        }

        System.out.println("Sum = " + sum);
    }
}
```

#### Dry Run

| i | Previous Sum | Calculation | New Sum |
|---|---|---|---|
| 1 | 0 | 0 + 1 | 1 |
| 2 | 1 | 1 + 2 | 3 |
| 3 | 3 | 3 + 3 | 6 |
| 4 | 6 | 6 + 4 | 10 |
| 5 | 10 | 10 + 5 | 15 |

#### Output

```text
Sum = 15
```

#### Complexity Analysis

- Time Complexity — O(n)
- Auxiliary Space Complexity — O(1)

#### Optimized Approach

```java
int n = 5;

long sum = (long) n * (n + 1L) / 2;

System.out.println(sum);
```

Mathematical formula

\[
Sum = \frac{n(n+1)}{2}
\]

- Time Complexity — O(1)
- Auxiliary Space Complexity — O(1)

### 8.10 Multiplication Table

```java
public class Main {
    public static void main(String[] args) {

        int number = 5;

        for (int i = 1; i <= 10; i++) {

            System.out.println(
                number + " x " + i + " = " + number * i
            );
        }
    }
}
```

#### Output

```text
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
```

### 8.11 Multiple Variables in a For Loop

```java
for (int i = 1, j = 5; i <= 5; i++, j--) {

    System.out.println(i + " " + j);
}
```

#### Output

```text
1 5
2 4
3 3
4 2
5 1
```

This concept is useful when learning the **Two Pointers Algorithm** in DSA.

### 8.12 Infinite For Loop

```java
for (;;) {
    System.out.println("Running");
}
```

All three parts of a basic `for` loop are optional.

An omitted condition behaves as `true`, so the above loop continues until something interrupts it.

#### Controlled infinite loop

```java
int i = 1;

for (;;) {

    if (i > 5) {
        break;
    }

    System.out.println(i);

    i++;
}
```

### 8.13 Scope of Loop Variables

```java
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}

// Compilation error
// System.out.println(i);
```

The variable `i` is declared inside the loop header and cannot be accessed after the loop.

To access it afterward, declare it outside.

```java
int i;

for (i = 1; i <= 5; i++) {
    System.out.println(i);
}

System.out.println("Final value: " + i);
```

#### Final output line

```text
Final value: 6
```
