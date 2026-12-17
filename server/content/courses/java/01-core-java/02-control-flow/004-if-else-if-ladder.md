---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-if-else-if-ladder",
  "slug": "if-else-if-ladder",
  "title": "4. If-Else-If Ladder",
  "order": 4,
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
## 4. If-Else-If Ladder

### 4.1 What is an else-if ladder?

An else-if ladder is used when we have multiple conditions and want to execute the first matching block.

Java checks conditions from top to bottom and stops checking once a condition becomes true.

### 4.2 Syntax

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

### 4.3 Example — Student Grade System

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

#### Output

```text
Grade A
```

#### Dry Run

| Step | Condition | Result |
|---|---|---|
| 1 | 85 < 0 or 85 > 100 | false |
| 2 | 85 >= 90 | false |
| 3 | 85 >= 80 | true |
| 4 | Print Grade A | Executed |
| 5 | Remaining conditions | Skipped |

### 4.4 Multiple If vs Else-If

#### Multiple independent if statements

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

#### Output

```text
A+
A
B
```

Every condition is checked independently.

#### Else-if ladder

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

#### Output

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
