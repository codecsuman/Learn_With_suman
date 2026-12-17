---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-if-statement",
  "slug": "if-statement",
  "title": "2. If Statement",
  "order": 2,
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
## 2. If Statement

### 2.1 What is an if statement?

The `if` statement executes a block of code when a specified condition evaluates to `true`.

If the condition evaluates to `false`, Java skips that block.

### 2.2 Syntax

```java
if (condition) {
    // Code executed when condition is true
}
```

### 2.3 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B{Condition}
    B -->|True| C[Execute if block]
    B -->|False| D[Next statement]
    C --> D
    D --> E([End])
```

### 2.4 Example — Voting Eligibility

```java
public class Main {
    public static void main(String[] args) {

        int age = 20;

        if (age >= 18) {
            System.out.println("Eligible to vote");
        }

        System.out.println("Program completed");
    }
}
```

#### Output

```text
Eligible to vote
Program completed
```

#### Code explanation

**Step 1 — Declare a variable**

```java
int age = 20;
```

We create an integer variable named `age` and store the value `20`.

**Step 2 — Check the condition**

```java
if (age >= 18)
```

Java evaluates the expression.

```java
20 >= 18
```

Result is `true`.

**Step 3 — Execute the if block**

```java
System.out.println("Eligible to vote");
```

Since the condition is true, Java executes this statement.

**Step 4 — Continue execution**

```java
System.out.println("Program completed");
```

This statement is outside the `if` block, so it executes regardless of whether the condition is true or false.

#### Dry Run

| Age | Condition | Result | If Block Executed |
|---|---|---|---|
| 20 | 20 >= 18 | true | Yes |
| 15 | 15 >= 18 | false | No |
| 18 | 18 >= 18 | true | Yes |
| 10 | 10 >= 18 | false | No |

### 2.5 Multiple Conditions Using Logical Operators

| Operator | Name | Meaning |
|---|---|---|
| `&&` | Logical AND | Both conditions must be true |
| `\|\|` | Logical OR | At least one condition must be true |
| `!` | Logical NOT | Reverses a Boolean value |

#### Example — Placement Eligibility

```java
public class Main {
    public static void main(String[] args) {

        double cgpa = 8.2;
        int backlogs = 0;

        if (cgpa >= 7.0 && backlogs == 0) {
            System.out.println("Eligible for placement");
        }
    }
}
```

#### Output

```text
Eligible for placement
```

#### Internal evaluation

```java
cgpa >= 7.0 && backlogs == 0
```

```java
8.2 >= 7.0 && 0 == 0
```

```java
true && true
```

```java
true
```

#### Truth Table

| A | B | A && B | A \|\| B |
|---|---|---|---|---|
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

#### Short-Circuit Evaluation

Java can skip evaluating the second condition when the first condition already determines the result.

```java
int a = 10;
int b = 0;

if (b != 0 && a / b > 2) {
    System.out.println("Valid");
}
```

Here, `b != 0` is false. Java skips `a / b > 2`, preventing division by zero.

This is an important Java interview concept.
