---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-square-pattern",
  "slug": "square-pattern",
  "title": "2. Square Pattern",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Pattern Programming"
  ],
  "role": "lesson",
  "topicGroup": "Pattern Programming",
  "difficulty": "beginner"
}
---
## 2. Square Pattern

### Problem statement

Write a Java program to print a square pattern containing `n` rows and `n` columns.

#### Input

```text
n = 5
```

#### Output

```text
* * * * *
* * * * *
* * * * *
* * * * *
* * * * *
```

### Approach

- The outer loop executes `n` times.
- The inner loop executes `n` times for every row.
- Every position contains a star.
- Move to the next line after completing each row.

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Controls rows
        for (int i = 1; i <= n; i++) {

            // Controls columns
            for (int j = 1; j <= n; j++) {

                // Print star
                System.out.print("* ");
            }

            // Move to next row
            System.out.println();
        }
    }
}
```

### Code explanation

#### Outer loop

```java
for (int i = 1; i <= n; i++)
```

This loop controls how many rows will be printed.

For `n = 5`, the values of `i` are `1, 2, 3, 4, 5`.

#### Inner loop

```java
for (int j = 1; j <= n; j++)
```

This loop prints five stars in every row.

#### Printing stars

```java
System.out.print("* ");
```

Prints a star followed by a space on the same line.

#### Changing the line

```java
System.out.println();
```

Moves the cursor to the next row.

### Dry run

| Row `i` | Values of `j` | Output |
|---:|---|---|
| 1 | 1–5 | `* * * * *` |
| 2 | 1–5 | `* * * * *` |
| 3 | 1–5 | `* * * * *` |
| 4 | 1–5 | `* * * * *` |
| 5 | 1–5 | `* * * * *` |

### Complexity

- **Time complexity:** O(n²)
- **Auxiliary space:** O(1)
