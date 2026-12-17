---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-nested-loops",
  "slug": "nested-loops",
  "title": "15. Nested Loops",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Control Flow"
  ],
  "role": "lesson",
  "topicGroup": "Control Flow",
  "difficulty": "intermediate"
}
---
## 15. Nested Loops

### 15.1 What is a Nested Loop?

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

### 15.2 Syntax

```java
for (initialization; condition; update) {

    for (initialization; condition; update) {

        // Inner loop statements

    }
}
```

### 15.3 Basic Example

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

#### Output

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

### 15.4 How Nested Loops Work Internally

```java
for (int i = 1; i <= 3; i++) {

    for (int j = 1; j <= 3; j++) {

        System.out.println(i + " " + j);
    }
}
```

#### First outer iteration

```text
i = 1

j = 1 → Print 1 1
j = 2 → Print 1 2
j = 3 → Print 1 3
j = 4 → Inner loop stops
```

#### Second outer iteration

```text
i = 2

j = 1 → Print 2 1
j = 2 → Print 2 2
j = 3 → Print 2 3
j = 4 → Inner loop stops
```

#### Third outer iteration

```text
i = 3

j = 1 → Print 3 1
j = 2 → Print 3 2
j = 3 → Print 3 3
j = 4 → Inner loop stops
```

**Most important concept**

Every time the outer loop starts a new iteration, the inner loop's initialization executes again.

#### Complete Dry Run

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
