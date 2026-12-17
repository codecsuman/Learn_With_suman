---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-continue-statement",
  "slug": "continue-statement",
  "title": "13. Continue Statement",
  "order": 13,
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
## 13. Continue Statement

### 13.1 What is Continue?

The `continue` statement skips the remaining statements of the current loop iteration and proceeds toward the next iteration.

The loop remains active.

### 13.2 Syntax

```java
continue;
```

### 13.3 Example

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

#### Output

```text
1
2
4
5
```

#### Dry Run

| i | i == 3 | Action |
|---|---|---|
| 1 | false | Print 1 |
| 2 | false | Print 2 |
| 3 | true | Skip printing |
| 4 | false | Print 4 |
| 5 | false | Print 5 |

### 13.4 Print Only Odd Numbers

```java
for (int i = 1; i <= 10; i++) {

    if (i % 2 == 0) {
        continue;
    }

    System.out.println(i);
}
```

#### Output

```text
1
3
5
7
9
```

### 13.5 Continue With While Loop — Important Mistake

#### Incorrect code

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

#### What happens?

When `i` becomes 3, Java executes `continue`.

The statement `i++` is skipped.

Therefore, `i` remains 3 forever, creating an infinite loop.

#### Correct code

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

#### Output

```text
1
2
4
5
```

### 13.6 How Continue Works in Different Loops

| Loop | Where Continue Transfers Execution |
|---|---|
| for | Update expression, then condition |
| while | Condition checking |
| do-while | Condition checking |
| enhanced for | Next element, if available |
