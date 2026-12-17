---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-introduction-to-loops",
  "slug": "introduction-to-loops",
  "title": "7. Introduction to Loops",
  "order": 7,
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
## 7. Introduction to Loops

### 7.1 What is a Loop?

A loop is a programming structure that repeatedly executes a block of code.

Suppose we want to print numbers from 1 to 5.

#### Without a loop

```java
System.out.println(1);
System.out.println(2);
System.out.println(3);
System.out.println(4);
System.out.println(5);
```

Imagine printing numbers from 1 to 100000 using this approach.

#### Using a loop

```java
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}
```

Loops reduce code repetition and simplify operations on large amounts of data.

### 7.2 Types of Loops

| Loop | Best Used When |
|---|---|
| for | Number of iterations is known |
| while | Repetition depends on a condition |
| do-while | Code must execute at least once |
| enhanced for | Traversing arrays and collections |

### 7.3 Important Loop Components

| Component | Purpose | Example |
|---|---|---|
| Initialization | Starting value | `int i = 1` |
| Condition | Determines whether to continue | `i <= 5` |
| Update | Changes the loop variable | `i++` |
| Body | Statements to repeat | `System.out.println(i)` |
| Iteration | One execution of the loop body | One cycle |
