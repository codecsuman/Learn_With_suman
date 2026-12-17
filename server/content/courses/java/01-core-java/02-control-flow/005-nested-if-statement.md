---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-nested-if-statement",
  "slug": "nested-if-statement",
  "title": "5. Nested If Statement",
  "order": 5,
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
## 5. Nested If Statement

### 5.1 What is nested if?

When an `if` statement is placed inside another `if` or `else` block, it is called a nested if statement.

It is useful when one decision depends on another decision.

### 5.2 Syntax

```java
if (condition1) {

    if (condition2) {
        // Both conditions are true
    } else {
        // Only condition1 is true
    }

} else {
    // Condition1 is false
}
```

### 5.3 Example — ATM Withdrawal

```java
public class Main {
    public static void main(String[] args) {

        int pin = 1234;
        int enteredPin = 1234;

        int balance = 10000;
        int withdrawal = 3000;

        if (enteredPin == pin) {

            if (withdrawal <= 0) {
                System.out.println("Invalid amount");

            } else if (withdrawal <= balance) {

                balance = balance - withdrawal;

                System.out.println("Withdrawal successful");
                System.out.println("Balance: " + balance);

            } else {
                System.out.println("Insufficient balance");
            }

        } else {
            System.out.println("Incorrect PIN");
        }
    }
}
```

#### Output

```text
Withdrawal successful
Balance: 7000
```

#### Flowchart

```mermaid
flowchart TD
    A([Start]) --> B{Correct PIN?}
    B -->|No| C[Incorrect PIN]
    B -->|Yes| D{Positive amount?}
    D -->|No| E[Invalid amount]
    D -->|Yes| F{Enough balance?}
    F -->|Yes| G[Deduct money]
    F -->|No| H[Insufficient balance]
    G --> I([End])
    H --> I
    C --> I
    E --> I
```

#### Dry Run

| PIN | Balance | Withdrawal | Output |
|---|---|---|---|
| 1234 | 10000 | 3000 | Successful |
| 1234 | 10000 | 15000 | Insufficient balance |
| 1111 | 10000 | 3000 | Incorrect PIN |
| 1234 | 10000 | 10000 | Successful |
| 1234 | 10000 | -500 | Invalid amount |

### 5.4 Example — Largest of Three Numbers

```java
public class Main {
    public static void main(String[] args) {

        int a = 30;
        int b = 50;
        int c = 20;

        if (a >= b) {

            if (a >= c) {
                System.out.println(a);
            } else {
                System.out.println(c);
            }

        } else {

            if (b >= c) {
                System.out.println(b);
            } else {
                System.out.println(c);
            }
        }
    }
}
```

#### Output

```text
50
```

#### Dry Run

| Step | Condition | Result |
|---|---|---|
| 1 | 30 >= 50 | false |
| 2 | Enter outer else block | Executed |
| 3 | 50 >= 20 | true |
| 4 | Print b | 50 |

#### Advantages of Nested If

- Supports dependent conditions.
- Useful for hierarchical decision making.
- Helps implement complex business rules.

#### Disadvantages

- Deep nesting makes code difficult to read.
- Debugging becomes harder.
- Complex conditions may require refactoring.
