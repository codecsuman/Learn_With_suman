---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-do-while-loop",
  "slug": "do-while-loop",
  "title": "10. Do-While Loop",
  "order": 10,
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
## 10. Do-While Loop

### 10.1 What is a Do-While Loop?

A `do-while` loop executes the loop body first and checks the condition afterward.

It is an **exit-controlled loop**.

The loop body always executes at least once, even when the initial condition is false.

### 10.2 Syntax

```java
do {

    // Statements

} while (condition);
```

The semicolon after `while (condition)` is mandatory.

### 10.3 Example

```java
public class Main {
    public static void main(String[] args) {

        int i = 1;

        do {

            System.out.println(i);

            i++;

        } while (i <= 5);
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

### 10.4 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Initialize variable]
    B --> C[Execute loop body]
    C --> D[Update variable]
    D --> E{Condition true?}
    E -->|Yes| C
    E -->|No| F([End])
```

### 10.5 Difference Between While and Do-While

#### While loop

```java
int i = 10;

while (i <= 5) {
    System.out.println(i);
}
```

#### Output

```text
No output
```

#### Do-while loop

```java
int i = 10;

do {
    System.out.println(i);
} while (i <= 5);
```

#### Output

```text
10
```

The `do-while` loop executes its body before checking the condition.

### 10.6 Real-Life Example — Menu-Driven Application

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int choice;

        do {

            System.out.println("1. Check Balance");
            System.out.println("2. Deposit");
            System.out.println("3. Withdraw");
            System.out.println("4. Exit");

            System.out.print("Enter choice: ");

            choice = sc.nextInt();

            switch (choice) {

                case 1:
                    System.out.println("Check balance selected");
                    break;

                case 2:
                    System.out.println("Deposit selected");
                    break;

                case 3:
                    System.out.println("Withdraw selected");
                    break;

                case 4:
                    System.out.println("Thank you");
                    break;

                default:
                    System.out.println("Invalid choice");
            }

        } while (choice != 4);

        sc.close();
    }
}
```

#### Why use do-while here?

- The menu should appear at least once.
- The user can perform multiple operations.
- The program should continue until the user selects Exit.

Notice that the `break` statements exit the switch. The `do-while` condition controls when the menu stops repeating.
