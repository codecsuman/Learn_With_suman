---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-if-else-statement",
  "slug": "if-else-statement",
  "title": "3. If-Else Statement",
  "order": 3,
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
## 3. If-Else Statement

### 3.1 What is if-else?

The `if-else` statement allows a program to choose between two alternative blocks of code.

- When the condition is true, the `if` block executes.
- When the condition is false, the `else` block executes.

### 3.2 Syntax

```java
if (condition) {
    // True block
} else {
    // False block
}
```

### 3.3 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B{Condition}
    B -->|True| C[Execute if block]
    B -->|False| D[Execute else block]
    C --> E[Next statement]
    D --> E
    E --> F([End])
```

### 3.4 Example — Even or Odd Number

```java
public class Main {
    public static void main(String[] args) {

        int number = 7;

        if (number % 2 == 0) {
            System.out.println("Even Number");
        } else {
            System.out.println("Odd Number");
        }
    }
}
```

#### Output

```text
Odd Number
```

#### Understanding the logic

The modulus operator `%` returns the remainder after division.

```java
7 % 2 = 1
8 % 2 = 0
9 % 2 = 1
10 % 2 = 0
```

An integer is even when its remainder after division by 2 is zero.

#### Dry Run

| Number | number % 2 | Condition | Output |
|---|---|---|---|
| 7 | 1 | false | Odd |
| 8 | 0 | true | Even |
| 10 | 0 | true | Even |
| 15 | 1 | false | Odd |
| 0 | 0 | true | Even |
| -3 | -1 | false | Odd |

### 3.5 Example — Taking User Input

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your marks: ");
        int marks = sc.nextInt();

        if (marks >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }

        sc.close();
    }
}
```

#### Input

```text
35
```

#### Output

```text
Fail
```
