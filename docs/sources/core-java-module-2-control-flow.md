# 1. Introduction to Control Flow

Control flow determines the order in which statements are executed in a Java program.

Normally, Java executes statements sequentially, from top to bottom. However, sometimes we need to make decisions, repeat operations, or skip certain statements based on conditions.

Control flow statements help us achieve this.

### Types of Control Flow Statements

| Category | Statements | Purpose |
|---|---|---|
| Decision Making | if, if-else, nested if, else-if, switch | Execute code based on conditions |
| Looping | for, while, do-while, enhanced for | Execute code repeatedly |
| Jump Statements | break, continue, return | Change the normal execution flow |

### Real-life example

Consider a student examination system.

- If marks are greater than or equal to 40, the student passes.
- Otherwise, the student fails.
- If marks are greater than or equal to 90, the student receives an A+ grade.
- Repeat this process for every student.

We can implement all these operations using control flow statements.

---

# 2. If Statement

## 2.1 What is an if statement?

The `if` statement executes a block of code when a specified condition evaluates to `true`.

If the condition evaluates to `false`, Java skips that block.

## 2.2 Syntax

```java
if (condition) {
    // Code executed when condition is true
}
```

## 2.3 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B{Condition}
    B -->|True| C[Execute if block]
    B -->|False| D[Next statement]
    C --> D
    D --> E([End])
```

## 2.4 Example — Voting Eligibility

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

### Output

```text
Eligible to vote
Program completed
```

### Code explanation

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

### Dry Run

| Age | Condition | Result | If Block Executed |
|---|---|---|---|
| 20 | 20 >= 18 | true | Yes |
| 15 | 15 >= 18 | false | No |
| 18 | 18 >= 18 | true | Yes |
| 10 | 10 >= 18 | false | No |

## 2.5 Multiple Conditions Using Logical Operators

| Operator | Name | Meaning |
|---|---|---|
| `&&` | Logical AND | Both conditions must be true |
| `\|\|` | Logical OR | At least one condition must be true |
| `!` | Logical NOT | Reverses a Boolean value |

### Example — Placement Eligibility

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

### Output

```text
Eligible for placement
```

### Internal evaluation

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

### Truth Table

| A | B | A && B | A \|\| B |
|---|---|---|---|---|
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

### Short-Circuit Evaluation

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

---

# 3. If-Else Statement

## 3.1 What is if-else?

The `if-else` statement allows a program to choose between two alternative blocks of code.

- When the condition is true, the `if` block executes.
- When the condition is false, the `else` block executes.

## 3.2 Syntax

```java
if (condition) {
    // True block
} else {
    // False block
}
```

## 3.3 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B{Condition}
    B -->|True| C[Execute if block]
    B -->|False| D[Execute else block]
    C --> E[Next statement]
    D --> E
    E --> F([End])
```

## 3.4 Example — Even or Odd Number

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

### Output

```text
Odd Number
```

### Understanding the logic

The modulus operator `%` returns the remainder after division.

```java
7 % 2 = 1
8 % 2 = 0
9 % 2 = 1
10 % 2 = 0
```

An integer is even when its remainder after division by 2 is zero.

### Dry Run

| Number | number % 2 | Condition | Output |
|---|---|---|---|
| 7 | 1 | false | Odd |
| 8 | 0 | true | Even |
| 10 | 0 | true | Even |
| 15 | 1 | false | Odd |
| 0 | 0 | true | Even |
| -3 | -1 | false | Odd |

## 3.5 Example — Taking User Input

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

### Input

```text
35
```

### Output

```text
Fail
```

---

# 4. If-Else-If Ladder

## 4.1 What is an else-if ladder?

An else-if ladder is used when we have multiple conditions and want to execute the first matching block.

Java checks conditions from top to bottom and stops checking once a condition becomes true.

## 4.2 Syntax

```java
if (condition1) {
    // Block 1
} else if (condition2) {
    // Block 2
} else if (condition3) {
    // Block 3
} else {
    // Default block
}
```

## 4.3 Example — Student Grade System

```java
public class Main {
    public static void main(String[] args) {

        int marks = 85;

        if (marks < 0 || marks > 100) {
            System.out.println("Invalid marks");
        } else if (marks >= 90) {
            System.out.println("Grade A+");
        } else if (marks >= 80) {
            System.out.println("Grade A");
        } else if (marks >= 70) {
            System.out.println("Grade B");
        } else if (marks >= 60) {
            System.out.println("Grade C");
        } else if (marks >= 40) {
            System.out.println("Grade D");
        } else {
            System.out.println("Fail");
        }
    }
}
```

### Output

```text
Grade A
```

### Dry Run

| Step | Condition | Result |
|---|---|---|
| 1 | 85 < 0 or 85 > 100 | false |
| 2 | 85 >= 90 | false |
| 3 | 85 >= 80 | true |
| 4 | Print Grade A | Executed |
| 5 | Remaining conditions | Skipped |

## 4.4 Multiple If vs Else-If

### Multiple independent if statements

```java
int marks = 95;

if (marks >= 90) {
    System.out.println("A+");
}

if (marks >= 80) {
    System.out.println("A");
}

if (marks >= 70) {
    System.out.println("B");
}
```

### Output

```text
A+
A
B
```

Every condition is checked independently.

### Else-if ladder

```java
int marks = 95;

if (marks >= 90) {
    System.out.println("A+");
} else if (marks >= 80) {
    System.out.println("A");
} else if (marks >= 70) {
    System.out.println("B");
}
```

### Output

```text
A+
```

Only the first matching block executes.

| Multiple If | Else-If Ladder |
|---|---|
| Every condition is evaluated independently | Conditions are evaluated until a match |
| Multiple blocks can execute | At most one block executes |
| Useful for independent checks | Useful for mutually exclusive decisions |
| Suitable for multiple validations | Suitable for grading systems |

---

# 5. Nested If Statement

## 5.1 What is nested if?

When an `if` statement is placed inside another `if` or `else` block, it is called a nested if statement.

It is useful when one decision depends on another decision.

## 5.2 Syntax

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

## 5.3 Example — ATM Withdrawal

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

### Output

```text
Withdrawal successful
Balance: 7000
```

### Flowchart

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

### Dry Run

| PIN | Balance | Withdrawal | Output |
|---|---|---|---|
| 1234 | 10000 | 3000 | Successful |
| 1234 | 10000 | 15000 | Insufficient balance |
| 1111 | 10000 | 3000 | Incorrect PIN |
| 1234 | 10000 | 10000 | Successful |
| 1234 | 10000 | -500 | Invalid amount |

## 5.4 Example — Largest of Three Numbers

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

### Output

```text
50
```

### Dry Run

| Step | Condition | Result |
|---|---|---|
| 1 | 30 >= 50 | false |
| 2 | Enter outer else block | Executed |
| 3 | 50 >= 20 | true |
| 4 | Print b | 50 |

### Advantages of Nested If

- Supports dependent conditions.
- Useful for hierarchical decision making.
- Helps implement complex business rules.

### Disadvantages

- Deep nesting makes code difficult to read.
- Debugging becomes harder.
- Complex conditions may require refactoring.

---

# 6. Switch Statement

## 6.1 What is a switch statement?

A switch statement selects a block of code based on the value of an expression.

It is particularly useful when comparing a variable against several predefined values.

Common applications include the following.

- Menu-driven applications
- Calculator programs
- Days of the week
- Traffic light systems
- Order status management
- User role management

## 6.2 Syntax

```java
switch (expression) {

    case value1:
        // Statements
        break;

    case value2:
        // Statements
        break;

    case value3:
        // Statements
        break;

    default:
        // Statements
}
```

### Important keywords

| Keyword | Purpose |
|---|---|
| `switch` | Evaluates the selector expression |
| `case` | Defines a possible matching value |
| `break` | Exits the switch statement |
| `default` | Executes when no case matches |

## 6.3 Example — Day of the Week

```java
public class Main {
    public static void main(String[] args) {

        int day = 3;

        switch (day) {

            case 1:
                System.out.println("Monday");
                break;

            case 2:
                System.out.println("Tuesday");
                break;

            case 3:
                System.out.println("Wednesday");
                break;

            case 4:
                System.out.println("Thursday");
                break;

            case 5:
                System.out.println("Friday");
                break;

            case 6:
                System.out.println("Saturday");
                break;

            case 7:
                System.out.println("Sunday");
                break;

            default:
                System.out.println("Invalid day");
        }
    }
}
```

### Output

```text
Wednesday
```

### Dry Run

| Operation | Result |
|---|---|
| Evaluate day | 3 |
| Matching case | case 3 |
| Execute statement | Wednesday |
| Execute break | Exit switch |

## 6.4 What Happens Without Break?

This is known as **fall-through**.

```java
public class Main {
    public static void main(String[] args) {

        int number = 2;

        switch (number) {

            case 1:
                System.out.println("One");

            case 2:
                System.out.println("Two");

            case 3:
                System.out.println("Three");

            default:
                System.out.println("Default");
        }
    }
}
```

### Output

```text
Two
Three
Default
```

### Why does this happen?

Java finds the matching `case 2` and starts executing statements from that position.

Since there is no `break`, execution continues through the following case blocks until the switch ends.

## 6.5 Grouping Multiple Cases

```java
int day = 6;

switch (day) {

    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        System.out.println("Weekday");
        break;

    case 6:
    case 7:
        System.out.println("Weekend");
        break;

    default:
        System.out.println("Invalid day");
}
```

### Output

```text
Weekend
```

## 6.6 Switch With String

```java
public class Main {
    public static void main(String[] args) {

        String role = "Admin";

        switch (role) {

            case "Admin":
                System.out.println("Full access");
                break;

            case "Manager":
                System.out.println("Management access");
                break;

            case "User":
                System.out.println("Limited access");
                break;

            default:
                System.out.println("Unknown role");
        }
    }
}
```

### Output

```text
Full access
```

String matching is case-sensitive.

```java
"Admin"
"admin"
"ADMIN"
```

All three are different String values.

## 6.7 Switch Supported Data Types

For traditional constant-based switch statements, commonly supported types include the following.

| Data Type | Supported |
|---|---|
| byte | Yes |
| short | Yes |
| int | Yes |
| char | Yes |
| String | Yes |
| enum | Yes |
| Integer | Yes |
| Character | Yes |
| Byte | Yes |
| Short | Yes |
| long | No in traditional Java switch |
| float | No in traditional Java switch |
| double | No in traditional Java switch |
| boolean | No in traditional Java switch |

Modern Java also supports pattern matching for switch. Some newer Java versions provide additional primitive support as a preview feature.

## 6.8 Modern Switch Expression — Java 14+

Modern switch expressions allow us to return a value directly.

```java
public class Main {
    public static void main(String[] args) {

        int day = 3;

        String result = switch (day) {

            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            case 4 -> "Thursday";
            case 5 -> "Friday";
            case 6 -> "Saturday";
            case 7 -> "Sunday";
            default -> "Invalid day";
        };

        System.out.println(result);
    }
}
```

### Output

```text
Wednesday
```

### Advantages

- Cleaner syntax.
- No explicit `break` required with arrow cases.
- Prevents accidental fall-through.
- Can directly assign a result to a variable.

### Multiple values in modern switch

```java
int day = 7;

String result = switch (day) {

    case 1, 2, 3, 4, 5 -> "Weekday";
    case 6, 7 -> "Weekend";
    default -> "Invalid";
};

System.out.println(result);
```

### Output

```text
Weekend
```

## 6.9 Yield Keyword

The `yield` keyword returns a value from a block inside a switch expression.

```java
int number = 2;

int result = switch (number) {

    case 1 -> 10;

    case 2 -> {
        int value = 20;
        yield value * 2;
    }

    default -> 0;
};

System.out.println(result);
```

### Output

```text
40
```

## 6.10 If-Else vs Switch

| Feature | If-Else | Switch |
|---|---|---|
| Range checking | Easy | Traditional cases use exact values |
| Multiple conditions | Supported | More limited with traditional cases |
| Logical operators | Supported | Available in modern guarded patterns |
| Exact value matching | Supported | Particularly suitable |
| Readability | Good for complex conditions | Good for predefined choices |
| Fall-through | No | Possible with traditional cases |
| Performance | Depends on conditions | Depends on implementation |

---

# 7. Introduction to Loops

## 7.1 What is a Loop?

A loop is a programming structure that repeatedly executes a block of code.

Suppose we want to print numbers from 1 to 5.

### Without a loop

```java
System.out.println(1);
System.out.println(2);
System.out.println(3);
System.out.println(4);
System.out.println(5);
```

Imagine printing numbers from 1 to 100000 using this approach.

### Using a loop

```java
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}
```

Loops reduce code repetition and simplify operations on large amounts of data.

## 7.2 Types of Loops

| Loop | Best Used When |
|---|---|
| for | Number of iterations is known |
| while | Repetition depends on a condition |
| do-while | Code must execute at least once |
| enhanced for | Traversing arrays and collections |

## 7.3 Important Loop Components

| Component | Purpose | Example |
|---|---|---|
| Initialization | Starting value | `int i = 1` |
| Condition | Determines whether to continue | `i <= 5` |
| Update | Changes the loop variable | `i++` |
| Body | Statements to repeat | `System.out.println(i)` |
| Iteration | One execution of the loop body | One cycle |

---

# 8. For Loop

## 8.1 What is a For Loop?

A `for` loop repeatedly executes a block of code while its condition remains true.

It is commonly used in DSA problems involving arrays, strings, searching, sorting and patterns.

## 8.2 Syntax

```java
for (initialization; condition; update) {

    // Loop body

}
```

## 8.3 Example — Print Numbers from 1 to 5

```java
public class Main {
    public static void main(String[] args) {

        for (int i = 1; i <= 5; i++) {

            System.out.println(i);
        }
    }
}
```

### Output

```text
1
2
3
4
5
```

## 8.4 Understanding Every Part

```java
for (int i = 1; i <= 5; i++)
```

### Part 1 — Initialization

```java
int i = 1;
```

- Creates an integer variable.
- Assigns the starting value.
- Executes only once.

### Part 2 — Condition

```java
i <= 5;
```

- Evaluated before each iteration.
- If true, the loop body executes.
- If false, the loop terminates.

### Part 3 — Update

```java
i++;
```

Increases the value of `i` by one.

Equivalent to the following for this integer variable.

```java
i = i + 1;
```

### Part 4 — Loop Body

```java
System.out.println(i);
```

Prints the current value of `i`.

## 8.5 Execution Flow

```mermaid
flowchart TD
    A([Start]) --> B[Initialization]
    B --> C{Condition true?}
    C -->|Yes| D[Execute loop body]
    D --> E[Update variable]
    E --> C
    C -->|No| F([End])
```

## 8.6 Detailed Dry Run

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

## 8.7 Reverse For Loop

```java
for (int i = 5; i >= 1; i--) {
    System.out.println(i);
}
```

### Output

```text
5
4
3
2
1
```

Here, `i--` decreases the value of `i` by one.

## 8.8 Print Even Numbers

```java
for (int i = 2; i <= 10; i += 2) {
    System.out.println(i);
}
```

### Output

```text
2
4
6
8
10
```

## 8.9 Sum of First N Natural Numbers

### Problem

Given a number `n`, calculate the sum of numbers from 1 to `n`.

### Input

```text
n = 5
```

### Expected calculation

```text
1 + 2 + 3 + 4 + 5 = 15
```

### Java Code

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

### Dry Run

| i | Previous Sum | Calculation | New Sum |
|---|---|---|---|
| 1 | 0 | 0 + 1 | 1 |
| 2 | 1 | 1 + 2 | 3 |
| 3 | 3 | 3 + 3 | 6 |
| 4 | 6 | 6 + 4 | 10 |
| 5 | 10 | 10 + 5 | 15 |

### Output

```text
Sum = 15
```

### Complexity Analysis

- Time Complexity — O(n)
- Auxiliary Space Complexity — O(1)

### Optimized Approach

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

## 8.10 Multiplication Table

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

### Output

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

## 8.11 Multiple Variables in a For Loop

```java
for (int i = 1, j = 5; i <= 5; i++, j--) {

    System.out.println(i + " " + j);
}
```

### Output

```text
1 5
2 4
3 3
4 2
5 1
```

This concept is useful when learning the **Two Pointers Algorithm** in DSA.

## 8.12 Infinite For Loop

```java
for (;;) {
    System.out.println("Running");
}
```

All three parts of a basic `for` loop are optional.

An omitted condition behaves as `true`, so the above loop continues until something interrupts it.

### Controlled infinite loop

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

## 8.13 Scope of Loop Variables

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

### Final output line

```text
Final value: 6
```

---

# 9. While Loop

## 9.1 What is a While Loop?

A `while` loop repeatedly executes a block of code as long as its condition remains true.

It is an **entry-controlled loop**, meaning the condition is checked before executing the loop body.

## 9.2 Syntax

```java
while (condition) {

    // Statements

}
```

## 9.3 Example — Print Numbers from 1 to 5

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

### Output

```text
1
2
3
4
5
```

## 9.4 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Initialize variable]
    B --> C{Condition true?}
    C -->|Yes| D[Execute statements]
    D --> E[Update variable]
    E --> C
    C -->|No| F([End])
```

## 9.5 Dry Run

| Iteration | i | Condition | Output | Updated i |
|---|---|---|---|---|
| 1 | 1 | true | 1 | 2 |
| 2 | 2 | true | 2 | 3 |
| 3 | 3 | true | 3 | 4 |
| 4 | 4 | true | 4 | 5 |
| 5 | 5 | true | 5 | 6 |
| 6 | 6 | false | — | Stop |

## 9.6 Example — Reverse a Number

This is an important placement programming question.

### Input

```text
1234
```

### Output

```text
4321
```

### Understanding the approach

To reverse a number, repeatedly perform three operations.

1. Extract the last digit.
2. Append the digit to the reversed number.
3. Remove the last digit from the original number.

### Important mathematical operations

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

### Java Code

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

### Detailed Dry Run

| Iteration | Number | Digit | Reverse Calculation | Reverse | Remaining Number |
|---|---|---|---|---|---|
| 1 | 1234 | 4 | 0 × 10 + 4 | 4 | 123 |
| 2 | 123 | 3 | 4 × 10 + 3 | 43 | 12 |
| 3 | 12 | 2 | 43 × 10 + 2 | 432 | 1 |
| 4 | 1 | 1 | 432 × 10 + 1 | 4321 | 0 |

### Why multiply reverse by 10?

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

### Complexity

- Time Complexity — O(log₁₀ n) for positive `n`
- Auxiliary Space Complexity — O(1)

This introductory implementation assumes a non-negative input whose reversed value fits within `int`.

## 9.7 Example — Sum of Digits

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

### Output

```text
15
```

### Dry Run

| Number | Digit | Sum | Remaining Number |
|---|---|---|---|
| 12345 | 5 | 5 | 1234 |
| 1234 | 4 | 9 | 123 |
| 123 | 3 | 12 | 12 |
| 12 | 2 | 14 | 1 |
| 1 | 1 | 15 | 0 |

## 9.8 Infinite While Loop

```java
int i = 1;

while (i <= 5) {

    System.out.println(i);
}
```

Here, the value of `i` never changes.

The condition remains true forever.

### Correct implementation

```java
int i = 1;

while (i <= 5) {

    System.out.println(i);

    i++;
}
```

---

# 10. Do-While Loop

## 10.1 What is a Do-While Loop?

A `do-while` loop executes the loop body first and checks the condition afterward.

It is an **exit-controlled loop**.

The loop body always executes at least once, even when the initial condition is false.

## 10.2 Syntax

```java
do {

    // Statements

} while (condition);
```

The semicolon after `while (condition)` is mandatory.

## 10.3 Example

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

### Output

```text
1
2
3
4
5
```

## 10.4 Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Initialize variable]
    B --> C[Execute loop body]
    C --> D[Update variable]
    D --> E{Condition true?}
    E -->|Yes| C
    E -->|No| F([End])
```

## 10.5 Difference Between While and Do-While

### While loop

```java
int i = 10;

while (i <= 5) {
    System.out.println(i);
}
```

### Output

```text
No output
```

### Do-while loop

```java
int i = 10;

do {
    System.out.println(i);
} while (i <= 5);
```

### Output

```text
10
```

The `do-while` loop executes its body before checking the condition.

## 10.6 Real-Life Example — Menu-Driven Application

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

### Why use do-while here?

- The menu should appear at least once.
- The user can perform multiple operations.
- The program should continue until the user selects Exit.

Notice that the `break` statements exit the switch. The `do-while` condition controls when the menu stops repeating.

---

# 11. Enhanced For Loop (For-Each Loop)

## 11.1 What is an Enhanced For Loop?

The enhanced for loop was introduced in Java 5.

It provides a simple way to traverse elements of arrays and objects implementing `Iterable`, including common Java collections.

## 11.2 Syntax

```java
for (dataType variable : arrayOrCollection) {

    // Use the current element

}
```

The `:` symbol can be understood as **in**.

```java
for (int num : numbers)
```

Read this as “For every integer `num` in `numbers`.”

## 11.3 Example — Traversing an Array

```java
public class Main {
    public static void main(String[] args) {

        int[] numbers = {10, 20, 30, 40, 50};

        for (int num : numbers) {

            System.out.println(num);
        }
    }
}
```

### Output

```text
10
20
30
40
50
```

### Dry Run

| Iteration | Current Element | num | Output |
|---|---|---|---|
| 1 | numbers[0] | 10 | 10 |
| 2 | numbers[1] | 20 | 20 |
| 3 | numbers[2] | 30 | 30 |
| 4 | numbers[3] | 40 | 40 |
| 5 | numbers[4] | 50 | 50 |

## 11.4 Traditional For vs Enhanced For

### Traditional for loop

```java
int[] arr = {10, 20, 30};

for (int i = 0; i < arr.length; i++) {

    System.out.println(arr[i]);
}
```

### Enhanced for loop

```java
int[] arr = {10, 20, 30};

for (int num : arr) {

    System.out.println(num);
}
```

Both produce the same output.

## 11.5 Sum of Array Elements

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {10, 20, 30, 40};

        int sum = 0;

        for (int num : arr) {

            sum += num;
        }

        System.out.println(sum);
    }
}
```

### Output

```text
100
```

### Dry Run

| num | Previous Sum | New Sum |
|---|---|---|
| 10 | 0 | 10 |
| 20 | 10 | 30 |
| 30 | 30 | 60 |
| 40 | 60 | 100 |

## 11.6 Find the Largest Element

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {12, 45, 7, 89, 34};

        // Assume array is non-empty
        int max = arr[0];

        for (int num : arr) {

            if (num > max) {
                max = num;
            }
        }

        System.out.println("Largest: " + max);
    }
}
```

### Output

```text
Largest: 89
```

### Dry Run

| num | Previous Max | Condition | New Max |
|---|---|---|---|
| 12 | 12 | 12 > 12 → false | 12 |
| 45 | 12 | 45 > 12 → true | 45 |
| 7 | 45 | 7 > 45 → false | 45 |
| 89 | 45 | 89 > 45 → true | 89 |
| 34 | 89 | 34 > 89 → false | 89 |

### Complexity

- Time Complexity — O(n)
- Auxiliary Space Complexity — O(1)

## 11.7 Enhanced For Loop With ArrayList

```java
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {

        ArrayList<String> names = new ArrayList<>();

        names.add("Rahul");
        names.add("Amit");
        names.add("Suman");

        for (String name : names) {

            System.out.println(name);
        }
    }
}
```

### Output

```text
Rahul
Amit
Suman
```

## 11.8 Can We Modify Array Elements Using Enhanced For?

Consider the following example.

```java
int[] arr = {10, 20, 30};

for (int num : arr) {

    num = num * 2;
}

for (int num : arr) {

    System.out.println(num);
}
```

### Output

```text
10
20
30
```

### Why?

The variable `num` receives a copy of each primitive value.

Changing `num` only changes the local variable.

To update the original array, use an index.

```java
int[] arr = {10, 20, 30};

for (int i = 0; i < arr.length; i++) {

    arr[i] = arr[i] * 2;
}

for (int num : arr) {

    System.out.println(num);
}
```

### Output

```text
20
40
60
```

For objects, the enhanced for loop copies the reference. You can modify a mutable object's internal state through that reference, but reassigning the loop variable does not replace the original element.

## 11.9 Traditional For vs Enhanced For Comparison

| Feature | Traditional For | Enhanced For |
|---|---|---|
| Index access | Yes | No built-in index |
| Reverse traversal | Easy | No direct reverse control |
| Replace array elements | Yes | No direct replacement |
| Custom step size | Yes | No |
| Readability | More syntax | Simpler |
| Array traversal | Yes | Yes |
| Collection traversal | Depends on collection | Yes for Iterable |
| Break and continue | Yes | Yes |

---

# 12. Break Statement

## 12.1 What is Break?

The `break` statement immediately terminates the nearest enclosing loop or switch statement when used without a label.

Execution continues with the next statement after that structure.

## 12.2 Syntax

```java
break;
```

## 12.3 Example

```java
public class Main {
    public static void main(String[] args) {

        for (int i = 1; i <= 10; i++) {

            if (i == 5) {
                break;
            }

            System.out.println(i);
        }

        System.out.println("Loop ended");
    }
}
```

### Output

```text
1
2
3
4
Loop ended
```

### Dry Run

| i | i == 5 | Action |
|---|---|---|
| 1 | false | Print 1 |
| 2 | false | Print 2 |
| 3 | false | Print 3 |
| 4 | false | Print 4 |
| 5 | true | Exit loop |

The remaining iterations are skipped entirely.

## 12.4 Real DSA Example — Linear Search

### Problem

Find whether a target element exists inside an array.

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {10, 20, 30, 40, 50};

        int target = 30;

        int index = -1;

        for (int i = 0; i < arr.length; i++) {

            if (arr[i] == target) {

                index = i;

                break;
            }
        }

        if (index != -1) {

            System.out.println("Found at index: " + index);

        } else {

            System.out.println("Not found");
        }
    }
}
```

### Output

```text
Found at index: 2
```

### Dry Run

| i | arr[i] | Target | Match | Action |
|---|---|---|---|---|
| 0 | 10 | 30 | No | Continue |
| 1 | 20 | 30 | No | Continue |
| 2 | 30 | 30 | Yes | Store index and break |

### Why use break?

Once we find the first matching element, further searching is unnecessary.

### Complexity

| Case | Complexity |
|---|---|
| Best Case | O(1) |
| Average Case | O(n) |
| Worst Case | O(n) |
| Auxiliary Space | O(1) |

---

# 13. Continue Statement

## 13.1 What is Continue?

The `continue` statement skips the remaining statements of the current loop iteration and proceeds toward the next iteration.

The loop remains active.

## 13.2 Syntax

```java
continue;
```

## 13.3 Example

```java
public class Main {
    public static void main(String[] args) {

        for (int i = 1; i <= 5; i++) {

            if (i == 3) {
                continue;
            }

            System.out.println(i);
        }
    }
}
```

### Output

```text
1
2
4
5
```

### Dry Run

| i | i == 3 | Action |
|---|---|---|
| 1 | false | Print 1 |
| 2 | false | Print 2 |
| 3 | true | Skip printing |
| 4 | false | Print 4 |
| 5 | false | Print 5 |

## 13.4 Print Only Odd Numbers

```java
for (int i = 1; i <= 10; i++) {

    if (i % 2 == 0) {
        continue;
    }

    System.out.println(i);
}
```

### Output

```text
1
3
5
7
9
```

## 13.5 Continue With While Loop — Important Mistake

### Incorrect code

```java
int i = 1;

while (i <= 5) {

    if (i == 3) {
        continue;
    }

    System.out.println(i);

    i++;
}
```

### What happens?

When `i` becomes 3, Java executes `continue`.

The statement `i++` is skipped.

Therefore, `i` remains 3 forever, creating an infinite loop.

### Correct code

```java
int i = 0;

while (i < 5) {

    i++;

    if (i == 3) {
        continue;
    }

    System.out.println(i);
}
```

### Output

```text
1
2
4
5
```

## 13.6 How Continue Works in Different Loops

| Loop | Where Continue Transfers Execution |
|---|---|
| for | Update expression, then condition |
| while | Condition checking |
| do-while | Condition checking |
| enhanced for | Next element, if available |

---

# 14. Break vs Continue vs Return

| Feature | Break | Continue | Return |
|---|---|---|---|
| Exits current loop | Yes | No | Yes, as part of exiting method |
| Skips current iteration | Ends the loop | Yes | Ends the method |
| Used in switch | Yes | Only when targeting an enclosing loop | Yes |
| Used in loops | Yes | Yes | Yes |
| Terminates method | No | No | Yes |
| Can return a value | No | No | Yes |

### Break Example

```java
for (int i = 1; i <= 5; i++) {

    if (i == 3) {
        break;
    }

    System.out.print(i + " ");
}
```

Output

```text
1 2
```

### Continue Example

```java
for (int i = 1; i <= 5; i++) {

    if (i == 3) {
        continue;
    }

    System.out.print(i + " ");
}
```

Output

```text
1 2 4 5
```

### Return Example

```java
public class Main {

    static void display() {

        for (int i = 1; i <= 5; i++) {

            if (i == 3) {
                return;
            }

            System.out.print(i + " ");
        }

        System.out.println("Loop finished");
    }

    public static void main(String[] args) {

        display();

        System.out.println("Main method continues");
    }
}
```

### Output

```text
1 2 Main method continues
```

The `return` statement exits the entire `display()` method.

---

# 15. Nested Loops

## 15.1 What is a Nested Loop?

A loop placed inside another loop is called a nested loop.

The outside loop is called the **outer loop**.

The inside loop is called the **inner loop**.

Nested loops are especially important for learning the following topics.

- Pattern programming
- Two-dimensional arrays
- Matrix operations
- Sorting algorithms
- Pair generation
- Brute-force DSA solutions
- Subarray generation

## 15.2 Syntax

```java
for (initialization; condition; update) {

    for (initialization; condition; update) {

        // Inner loop statements

    }
}
```

## 15.3 Basic Example

```java
public class Main {
    public static void main(String[] args) {

        for (int i = 1; i <= 3; i++) {

            for (int j = 1; j <= 3; j++) {

                System.out.println(
                    "i = " + i + ", j = " + j
                );
            }
        }
    }
}
```

### Output

```text
i = 1, j = 1
i = 1, j = 2
i = 1, j = 3
i = 2, j = 1
i = 2, j = 2
i = 2, j = 3
i = 3, j = 1
i = 3, j = 2
i = 3, j = 3
```

## 15.4 How Nested Loops Work Internally

```java
for (int i = 1; i <= 3; i++) {

    for (int j = 1; j <= 3; j++) {

        System.out.println(i + " " + j);
    }
}
```

### First outer iteration

```text
i = 1

j = 1 → Print 1 1
j = 2 → Print 1 2
j = 3 → Print 1 3
j = 4 → Inner loop stops
```

### Second outer iteration

```text
i = 2

j = 1 → Print 2 1
j = 2 → Print 2 2
j = 3 → Print 2 3
j = 4 → Inner loop stops
```

### Third outer iteration

```text
i = 3

j = 1 → Print 3 1
j = 2 → Print 3 2
j = 3 → Print 3 3
j = 4 → Inner loop stops
```

**Most important concept**

Every time the outer loop starts a new iteration, the inner loop's initialization executes again.

### Complete Dry Run

| Outer Loop i | Inner Loop j | Output |
|---|---|---|
| 1 | 1 | 1 1 |
| 1 | 2 | 1 2 |
| 1 | 3 | 1 3 |
| 2 | 1 | 2 1 |
| 2 | 2 | 2 2 |
| 2 | 3 | 2 3 |
| 3 | 1 | 3 1 |
| 3 | 2 | 3 2 |
| 3 | 3 | 3 3 |

Total inner loop executions

\[
3 \times 3 = 9
\]

---

# 16. Pattern Programming Using Nested Loops

## 16.1 Square Pattern

### Expected output

```text
* * * *
* * * *
* * * *
* * * *
```

### Java Code

```java
public class Main {
    public static void main(String[] args) {

        int n = 4;

        // Control rows
        for (int i = 1; i <= n; i++) {

            // Control columns
            for (int j = 1; j <= n; j++) {

                System.out.print("* ");
            }

            // Move to next line
            System.out.println();
        }
    }
}
```

### Understanding the logic

- Outer loop controls the number of rows.
- Inner loop controls the number of columns.
- `print()` prints on the same line.
- `println()` moves the cursor to the next line.

### Dry Run

| Row i | Inner Loop Values | Output |
|---|---|---|
| 1 | 1, 2, 3, 4 | `* * * *` |
| 2 | 1, 2, 3, 4 | `* * * *` |
| 3 | 1, 2, 3, 4 | `* * * *` |
| 4 | 1, 2, 3, 4 | `* * * *` |

### Complexity

- Time Complexity — O(n²)
- Auxiliary Space Complexity — O(1)

## 16.2 Right-Angled Triangle Pattern

### Expected output

```text
*
* *
* * *
* * * *
* * * * *
```

### Java Code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= i; j++) {

                System.out.print("* ");
            }

            System.out.println();
        }
    }
}
```

### Why use `j <= i`?

The number of stars depends on the current row number.

| Row i | Condition | Number of Stars |
|---|---|---|
| 1 | j <= 1 | 1 |
| 2 | j <= 2 | 2 |
| 3 | j <= 3 | 3 |
| 4 | j <= 4 | 4 |
| 5 | j <= 5 | 5 |

Total stars printed

\[
1+2+3+4+5=15
\]

General formula

\[
\frac{n(n+1)}{2}
\]

Time Complexity — O(n²)

## 16.3 Inverted Triangle Pattern

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= i; j++) {

        System.out.print("* ");
    }

    System.out.println();
}
```

### Output

```text
* * * * *
* * * *
* * *
* *
*
```

## 16.4 Number Pattern

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        System.out.print(j + " ");
    }

    System.out.println();
}
```

### Output

```text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

---

# 17. Nested Loops in DSA

## 17.1 Print All Unique Index Pairs

### Input

```java
int[] arr = {1, 2, 3, 4};
```

### Expected output

```text
1 2
1 3
1 4
2 3
2 4
3 4
```

### Java Code

```java
public class Main {
    public static void main(String[] args) {

        int[] arr = {1, 2, 3, 4};

        for (int i = 0; i < arr.length; i++) {

            for (int j = i + 1; j < arr.length; j++) {

                System.out.println(
                    arr[i] + " " + arr[j]
                );
            }
        }
    }
}
```

### Why start `j` from `i + 1`?

```java
int j = i + 1;
```

This prevents pairing an element with itself and avoids generating the same index pair in reverse order.

For example, after generating `(1, 2)`, we can skip `(2, 1)`.

### Dry Run

| i | j | arr[i] | arr[j] | Pair |
|---|---|---|---|---|
| 0 | 1 | 1 | 2 | (1, 2) |
| 0 | 2 | 1 | 3 | (1, 3) |
| 0 | 3 | 1 | 4 | (1, 4) |
| 1 | 2 | 2 | 3 | (2, 3) |
| 1 | 3 | 2 | 4 | (2, 4) |
| 2 | 3 | 3 | 4 | (3, 4) |

Total number of index pairs

\[
\frac{n(n-1)}{2}
\]

For `n = 4`

\[
\frac{4(4-1)}{2}=6
\]

## 17.2 Two Sum — Brute Force Approach (LeetCode 1)

### Problem

Given an integer array and a target, return the indices of two different elements whose sum equals the target.

### Input

```java
nums = [2, 7, 11, 15]
target = 9
```

### Output

```text
[0, 1]
```

### Java Code

```java
class Solution {

    public int[] twoSum(int[] nums, int target) {

        // Select first element
        for (int i = 0; i < nums.length; i++) {

            // Select second element
            for (int j = i + 1; j < nums.length; j++) {

                // Check the sum
                if (nums[i] + nums[j] == target) {

                    return new int[]{i, j};
                }
            }
        }

        // No valid pair found
        return new int[]{-1, -1};
    }
}
```

### Dry Run

| i | j | nums[i] | nums[j] | Sum | Target | Result |
|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 7 | 9 | 9 | Return [0, 1] |

### Complexity

- Worst-case Time Complexity — O(n²)
- Auxiliary Space Complexity — O(1)

Later, using a HashMap, we can improve the expected time complexity to O(n).

---

# 18. Break and Continue in Nested Loops

## 18.1 Break Inside Nested Loop

```java
for (int i = 1; i <= 3; i++) {

    for (int j = 1; j <= 5; j++) {

        if (j == 3) {
            break;
        }

        System.out.println(i + " " + j);
    }
}
```

### Output

```text
1 1
1 2
2 1
2 2
3 1
3 2
```

The `break` statement exits only the inner loop.

The outer loop continues normally.

## 18.2 Continue Inside Nested Loop

```java
for (int i = 1; i <= 2; i++) {

    for (int j = 1; j <= 4; j++) {

        if (j == 2) {
            continue;
        }

        System.out.println(i + " " + j);
    }
}
```

### Output

```text
1 1
1 3
1 4
2 1
2 3
2 4
```

Only the inner iterations where `j == 2` are skipped.

---

# 19. Labeled Break and Labeled Continue

Java allows us to assign labels to loops to control which loop should be exited or continued.

## 19.1 Labeled Break

```java
public class Main {
    public static void main(String[] args) {

        outer:

        for (int i = 1; i <= 3; i++) {

            for (int j = 1; j <= 3; j++) {

                if (i == 2 && j == 2) {

                    break outer;
                }

                System.out.println(i + " " + j);
            }
        }

        System.out.println("Finished");
    }
}
```

### Output

```text
1 1
1 2
1 3
2 1
Finished
```

When `i == 2` and `j == 2`, `break outer` exits the labeled outer loop, ending both loops.

## 19.2 Labeled Continue

```java
public class Main {
    public static void main(String[] args) {

        outer:

        for (int i = 1; i <= 3; i++) {

            for (int j = 1; j <= 3; j++) {

                if (j == 2) {

                    continue outer;
                }

                System.out.println(i + " " + j);
            }
        }
    }
}
```

### Output

```text
1 1
2 1
3 1
```

When `j` becomes 2, Java skips the remaining inner loop operations and proceeds to the outer loop's update expression.

---

# 20. Time Complexity of Different Loops

This section is particularly important for DSA and placement interviews.

## 20.1 Constant Time — O(1)

```java
for (int i = 0; i < 10; i++) {

    System.out.println(i);
}
```

The loop always executes 10 times, independent of input size.

## 20.2 Linear Time — O(n)

```java
for (int i = 0; i < n; i++) {

    System.out.println(i);
}
```

| n | Iterations |
|---|---|
| 5 | 5 |
| 10 | 10 |
| 100 | 100 |
| 1000 | 1000 |

## 20.3 Logarithmic Time — O(log n)

```java
for (long i = 1; i <= n; i *= 2) {

    System.out.println(i);
}
```

For an `int n = 16`, the output is

```text
1
2
4
8
16
```

The value doubles after every iteration.

This concept is used in binary search.

## 20.4 Quadratic Time — O(n²)

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < n; j++) {

        System.out.println(i + " " + j);
    }
}
```

Total executions

\[
n \times n = n^2
\]

| n | Inner Body Executions |
|---|---|
| 5 | 25 |
| 10 | 100 |
| 100 | 10,000 |
| 1000 | 1,000,000 |

## 20.5 Cubic Time — O(n³)

```java
for (int i = 0; i < n; i++) {

    for (int j = 0; j < n; j++) {

        for (int k = 0; k < n; k++) {

            System.out.println(i + " " + j + " " + k);
        }
    }
}
```

Total executions

\[
n \times n \times n = n^3
\]

## 20.6 Linearithmic Time — O(n log n)

```java
for (int i = 0; i < n; i++) {

    for (long j = 1; j <= n; j *= 2) {

        System.out.println(j);
    }
}
```

- Outer loop executes n times.
- Inner loop executes approximately log₂ n times.

Total complexity

\[
O(n\log n)
\]

## 20.7 Two Separate Loops

```java
for (int i = 0; i < n; i++) {
    System.out.println(i);
}

for (int j = 0; j < n; j++) {
    System.out.println(j);
}
```

Total operations

\[
O(n)+O(n)=O(2n)=O(n)
\]

### Complexity Cheat Sheet

| Loop Structure | Complexity |
|---|---|
| Fixed 10 iterations | O(1) |
| `i++` up to n | O(n) |
| `i += 2` up to n | O(n) |
| `i *= 2` up to n | O(log n) |
| `i /= 2` until zero | O(log n) |
| Two sequential linear loops | O(n) |
| Two nested linear loops | O(n²) |
| Three nested linear loops | O(n³) |
| Outer n, inner m | O(n × m) |
| Outer n, inner log n | O(n log n) |
| Inner loop runs up to i | O(n²) |
| Loop up to √n | O(√n) |

These estimates assume constant work per iteration and no arithmetic overflow affecting termination.

**Important:** Nested loops do not always have O(n²) complexity. You must calculate how many times the inner body actually executes.

---

# 21. Comparison of All Loops

| Feature | For | While | Do-While | Enhanced For |
|---|---|---|---|---|
| Control Type | Entry | Entry | Exit | Element-based |
| Minimum Executions | 0 | 0 | 1 | 0 |
| Initialization | In header | Usually outside | Usually outside | Automatic element assignment |
| Condition Checking | Before body | Before body | After body | Based on available elements |
| Update | Usually in header | Usually in body | Usually in body | Automatic |
| Index Access | Yes | Possible | Possible | No built-in index |
| Reverse Traversal | Yes | Yes | Yes | No direct control |
| Array Traversal | Yes | Yes | Yes | Yes |
| Infinite Loop Possible | Yes | Yes | Yes | Possible with infinite Iterable |
| Best Use | Counter-based operations | Condition-based operations | Menus and input validation | Reading elements |

---

# 22. Common Programming Mistakes

## Mistake 1 — Using Assignment Instead of Comparison

### Incorrect

```java
int a = 10;

if (a = 10) {

    System.out.println("Equal");
}
```

This produces a compilation error because the assignment expression returns an integer, while `if` requires a Boolean condition.

### Correct

```java
if (a == 10) {

    System.out.println("Equal");
}
```

## Mistake 2 — Semicolon After If

### Incorrect

```java
int age = 10;

if (age >= 18);

{
    System.out.println("Eligible");
}
```

### Output

```text
Eligible
```

The semicolon creates an empty `if` body. The following block executes independently.

### Correct

```java
if (age >= 18) {

    System.out.println("Eligible");
}
```

## Mistake 3 — Semicolon After For Loop

```java
for (int i = 1; i <= 5; i++);

{
    System.out.println("Hello");
}
```

### Output

```text
Hello
```

The loop executes an empty statement five times, and the following block executes once.

## Mistake 4 — Array Index Out of Bounds

### Incorrect

```java
int[] arr = {10, 20, 30};

for (int i = 0; i <= arr.length; i++) {

    System.out.println(arr[i]);
}
```

Valid indexes are `0`, `1`, and `2`.

When `i` becomes 3, Java throws `ArrayIndexOutOfBoundsException`.

### Correct

```java
for (int i = 0; i < arr.length; i++) {

    System.out.println(arr[i]);
}
```

## Mistake 5 — Comparing Strings With ==

### Incorrect for content comparison

```java
String name = new String("Java");

if (name == "Java") {

    System.out.println("Equal");
}
```

`==` compares object references.

### Correct

```java
if ("Java".equals(name)) {

    System.out.println("Equal");
}
```

## Mistake 6 — Forgetting Break in Traditional Switch

```java
int x = 1;

switch (x) {

    case 1:
        System.out.println("One");

    case 2:
        System.out.println("Two");
}
```

### Output

```text
One
Two
```

Use `break` when fall-through is unintended.

## Mistake 7 — Incorrect Loop Update

```java
for (int i = 1; i <= 5; i--) {

    System.out.println(i);
}
```

The variable decreases even though the intended direction is increasing. With Java's `int` arithmetic, this can run for billions of iterations before integer overflow changes the result.

---

# 23. Frequently Asked Java Interview Questions

### Q1. What is control flow in Java?

Control flow is the order in which statements are executed in a Java program. It includes decision-making, looping and jump statements.

### Q2. What is the difference between if and if-else?

An `if` statement executes code when a condition is true. An `if-else` statement provides an alternative block when the condition is false.

### Q3. Can we use an integer directly as an if condition in Java?

No.

```java
if (1) {
    System.out.println("Hello");
}
```

This causes a compilation error. Java requires a `boolean` expression or a `Boolean` value that can be unboxed.

### Q4. What is a nested if?

An `if` statement placed inside another conditional block is called a nested if.

### Q5. Is the else block mandatory?

No. An `if` statement can exist independently.

### Q6. What is fall-through in switch?

Fall-through occurs when execution continues into subsequent case blocks because the current traditional case ends without transferring control.

### Q7. Is default mandatory in switch?

A conventional switch statement can omit `default`. Switch expressions must be exhaustive, which often requires a `default` case.

### Q8. Can we use String in switch?

Yes. Java supports String switch statements starting from Java 7.

### Q9. Can we use duplicate case values?

No. Duplicate case constants cause a compilation error.

### Q10. What is the difference between while and do-while?

A `while` loop checks its condition before execution. A `do-while` loop checks its condition after execution.

### Q11. Which loop executes at least once?

The `do-while` loop.

### Q12. Can a for loop run without initialization?

Yes.

```java
int i = 1;

for (; i <= 5; i++) {
    System.out.println(i);
}
```

### Q13. Can we create an infinite for loop?

Yes.

```java
for (;;) {
    // Repeated execution
}
```

### Q14. What is the difference between break and continue?

`break` terminates the nearest enclosing loop or switch. `continue` skips the remainder of the current loop iteration.

### Q15. Can break terminate multiple nested loops?

An ordinary `break` exits the nearest enclosing loop or switch. A labeled `break` can exit an enclosing outer loop.

### Q16. Can continue be used inside a switch?

Yes, when the switch is inside a loop and `continue` targets that loop. A standalone switch cannot be the target of `continue`.

### Q17. Can an enhanced for loop traverse an empty array?

Yes. It executes zero iterations.

### Q18. What happens when an enhanced for loop receives a null array?

It throws `NullPointerException`.

### Q19. Are nested loops always O(n²)?

No. Their complexity depends on how many iterations each loop performs and how their variables interact.

### Q20. Which loop is fastest in Java?

There is no universally fastest loop. Performance depends on the operation, data structure, traversal method and JVM optimizations.

### Q21. What is an entry-controlled loop?

A loop that evaluates its condition before executing its body. Examples include `for` and `while`.

### Q22. What is an exit-controlled loop?

A loop that evaluates its condition after executing its body. The `do-while` loop is an example.

### Q23. What is the difference between i++ and ++i?

Both increment a variable by one.

- `i++` returns the previous value before incrementing.
- `++i` returns the incremented value.

```java
int i = 5;

System.out.println(i++); // 5
System.out.println(i);   // 6

System.out.println(++i); // 7
```

When used independently as the update expression of a basic for loop, both give the same iteration behavior.

### Q24. What is the dangling else problem?

An `else` is associated with the nearest unmatched `if` when braces are omitted.

```java
int a = 10;
int b = 5;

if (a > 5)
    if (b > 10)
        System.out.println("A");
    else
        System.out.println("B");
```

Output

```text
B
```

Using braces makes the intended structure clearer.

### Q25. Can we use floating-point values in if conditions?

Yes, through a Boolean comparison.

```java
double salary = 25000.50;

if (salary > 20000) {

    System.out.println("Eligible");
}
```

---

# 24. Output-Based Interview Questions

Try solving these questions manually before checking the answers.

## Question 1

```java
int x = 10;

if (x > 5)
    System.out.println("A");
else
    System.out.println("B");

System.out.println("C");
```

**Answer**

```text
A
C
```

## Question 2

```java
for (int i = 1; i <= 5; i += 2) {

    System.out.print(i + " ");
}
```

**Answer**

```text
1 3 5
```

## Question 3

```java
int i = 5;

while (i-- > 0) {

    System.out.print(i + " ");
}
```

**Answer**

```text
4 3 2 1 0
```

The comparison uses the previous value of `i`. The decrement occurs before the loop body executes.

## Question 4

```java
int i = 10;

do {

    System.out.println(i);

    i++;

} while (i < 5);
```

**Answer**

```text
10
```

## Question 5

```java
for (int i = 1; i <= 5; i++) {

    if (i == 2) {
        continue;
    }

    if (i == 4) {
        break;
    }

    System.out.print(i + " ");
}
```

**Answer**

```text
1 3
```

## Question 6

```java
int count = 0;

for (int i = 1; i <= 3; i++) {

    for (int j = 1; j <= 4; j++) {

        count++;
    }
}

System.out.println(count);
```

**Answer**

```text
12
```

## Question 7

```java
int count = 0;

for (int i = 1; i <= 4; i++) {

    for (int j = 1; j <= i; j++) {

        count++;
    }
}

System.out.println(count);
```

**Answer**

```text
10
```

Calculation

\[
1+2+3+4=10
\]

## Question 8

```java
int x = 2;

switch (x) {

    case 1:
        System.out.print("A");

    case 2:
        System.out.print("B");

    case 3:
        System.out.print("C");

    default:
        System.out.print("D");
}
```

**Answer**

```text
BCD
```

## Question 9

```java
int[] arr = {1, 2, 3};

for (int x : arr) {

    x = x + 10;
}

System.out.println(arr[0]);
```

**Answer**

```text
1
```

## Question 10

```java
int i = 1;

while (i <= 10) {

    System.out.print(i + " ");

    i *= 2;
}
```

**Answer**

```text
1 2 4 8
```

---

# 25. Placement Practice Programming Questions

## Level 1 — Basic Decision Making

| No. | Programming Question | Concept |
|---|---|---|
| 1 | Check whether a number is positive, negative or zero | Else-if |
| 2 | Check whether a number is even or odd | If-else |
| 3 | Find the largest of two numbers | If-else |
| 4 | Find the largest of three numbers | Nested if |
| 5 | Find the smallest of three numbers | Nested if |
| 6 | Check voting eligibility | If-else |
| 7 | Check whether a year is a leap year | Logical operators |
| 8 | Check whether a character is a vowel or consonant | Switch |
| 9 | Check divisibility by 5 and 11 | Logical AND |
| 10 | Calculate student grades | Else-if |
| 11 | Check whether a character is uppercase or lowercase | Conditions |
| 12 | Check whether a character is an alphabet, digit or special character | Else-if |
| 13 | Check whether three sides form a valid triangle | Conditions |
| 14 | Determine the type of triangle | Nested conditions |
| 15 | Calculate profit or loss | If-else |

## Level 2 — Switch Programming

| No. | Programming Question |
|---|---|
| 16 | Create a basic calculator |
| 17 | Print the day of the week |
| 18 | Print the month name |
| 19 | Find the number of days in a month |
| 20 | Create a menu-driven ATM simulation |
| 21 | Create a unit converter |
| 22 | Create a traffic light simulator |
| 23 | Create a restaurant ordering menu |
| 24 | Determine weekdays and weekends |
| 25 | Create a role-based menu |

## Level 3 — Loop Programming

| No. | Programming Question |
|---|---|
| 26 | Print numbers from 1 to N |
| 27 | Print numbers from N to 1 |
| 28 | Print even numbers from 1 to N |
| 29 | Print odd numbers from 1 to N |
| 30 | Calculate the sum of natural numbers |
| 31 | Calculate the sum of even numbers |
| 32 | Calculate the sum of odd numbers |
| 33 | Print a multiplication table |
| 34 | Find the factorial of a number |
| 35 | Reverse a number |
| 36 | Find the sum of digits |
| 37 | Find the product of digits |
| 38 | Count digits in a number |
| 39 | Check whether a number is a palindrome |
| 40 | Check whether a number is prime |
| 41 | Print prime numbers in a range |
| 42 | Print the Fibonacci series |
| 43 | Calculate the power of a number |
| 44 | Find the GCD of two numbers |
| 45 | Find the LCM of two numbers |
| 46 | Check whether a number is an Armstrong number |
| 47 | Check whether a number is a perfect number |
| 48 | Find all factors of a number |
| 49 | Convert decimal to binary |
| 50 | Convert binary to decimal |

## Level 4 — Nested Loop Programming

| No. | Programming Question |
|---|---|
| 51 | Print a square star pattern |
| 52 | Print a hollow square |
| 53 | Print a right-angled triangle |
| 54 | Print an inverted triangle |
| 55 | Print a pyramid |
| 56 | Print an inverted pyramid |
| 57 | Print a diamond pattern |
| 58 | Print a number triangle |
| 59 | Print a Floyd's triangle |
| 60 | Print an alphabet pattern |
| 61 | Print all pairs of array elements |
| 62 | Print all contiguous subarrays |
| 63 | Traverse a two-dimensional array |
| 64 | Add two matrices |
| 65 | Multiply two matrices |
| 66 | Find duplicate elements using nested loops |
| 67 | Implement Bubble Sort |
| 68 | Implement Selection Sort |
| 69 | Find Two Sum using brute force |
| 70 | Print multiplication tables from 1 to 10 |

---

# 26. Recommended LeetCode Practice

| LeetCode No. | Problem | Concept | Difficulty |
|---|---|---|---|
| 412 | Fizz Buzz | Conditions and loops | Easy |
| 9 | Palindrome Number | While loop | Easy |
| 7 | Reverse Integer | While loop and overflow | Medium |
| 258 | Add Digits | Nested loops | Easy |
| 1281 | Subtract the Product and Sum of Digits | While loop | Easy |
| 1342 | Number of Steps to Reduce a Number to Zero | Conditions | Easy |
| 1480 | Running Sum of 1d Array | For loop | Easy |
| 1672 | Richest Customer Wealth | Nested loops | Easy |
| 1920 | Build Array from Permutation | For loop | Easy |
| 1929 | Concatenation of Array | For loop | Easy |
| 2235 | Add Two Integers | Basic Java | Easy |
| 2413 | Smallest Even Multiple | If-else | Easy |
| 2520 | Count the Digits That Divide a Number | While loop | Easy |
| 2652 | Sum Multiples | Logical operators | Easy |
| 2894 | Divisible and Non-divisible Sums Difference | For loop | Easy |
| 1 | Two Sum | Nested loops | Easy |
| 217 | Contains Duplicate | Nested loops | Easy |
| 121 | Best Time to Buy and Sell Stock | Loop optimization | Easy |

---

# 27. Module 2 Completion Checklist

### Decision Making

- [ ] Understand control flow in Java.
- [ ] Understand Boolean expressions.
- [ ] Understand logical operators.
- [ ] Understand short-circuit evaluation.
- [ ] Implement if statements.
- [ ] Implement if-else statements.
- [ ] Implement else-if ladders.
- [ ] Implement nested if statements.
- [ ] Understand multiple if vs else-if.

### Switch Statements

- [ ] Understand traditional switch.
- [ ] Understand case and default.
- [ ] Understand fall-through.
- [ ] Understand switch with String.
- [ ] Understand grouped cases.
- [ ] Understand modern switch expressions.
- [ ] Understand the yield keyword.

### Loops

- [ ] Understand initialization, condition and update.
- [ ] Implement a for loop.
- [ ] Implement a reverse for loop.
- [ ] Implement a while loop.
- [ ] Implement a do-while loop.
- [ ] Implement an enhanced for loop.
- [ ] Understand infinite loops.
- [ ] Understand loop variable scope.
- [ ] Traverse arrays and collections.

### Jump Statements

- [ ] Understand break.
- [ ] Understand continue.
- [ ] Understand return.
- [ ] Understand labeled break.
- [ ] Understand labeled continue.

### Nested Loops and DSA

- [ ] Understand outer and inner loops.
- [ ] Perform manual dry runs.
- [ ] Calculate the number of iterations.
- [ ] Print basic star patterns.
- [ ] Generate array pairs.
- [ ] Traverse two-dimensional arrays.
- [ ] Calculate loop time complexity.
- [ ] Identify and fix common loop mistakes.

### Placement Preparation

- [ ] Revise 25 interview questions.
- [ ] Solve 10 output-based questions.
- [ ] Practice 70 programming questions.
- [ ] Practice recommended LeetCode problems.
- [ ] Explain solutions without looking at code.
- [ ] Explain time and space complexity.

---

**Next Module — Module 3: Basic Java Programming Questions**

It will cover prime numbers, factorial, Fibonacci, Armstrong numbers, palindrome numbers, reverse numbers, perfect numbers, strong numbers, GCD, LCM, number conversions and other important placement programs with detailed logic, commented Java code, dry runs, edge cases and complexity analysis.
