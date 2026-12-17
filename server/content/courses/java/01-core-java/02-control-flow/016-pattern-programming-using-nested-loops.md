---
{
  "schemaVersion": 1,
  "id": "java-core-java-control-flow-pattern-programming-using-nested-loops",
  "slug": "pattern-programming-using-nested-loops",
  "title": "16. Pattern Programming Using Nested Loops",
  "order": 16,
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
## 16. Pattern Programming Using Nested Loops

### 16.1 Square Pattern

#### Expected output

```text
* * * *
* * * *
* * * *
* * * *
```

#### Java Code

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

#### Understanding the logic

- Outer loop controls the number of rows.
- Inner loop controls the number of columns.
- `print()` prints on the same line.
- `println()` moves the cursor to the next line.

#### Dry Run

| Row i | Inner Loop Values | Output |
|---|---|---|
| 1 | 1, 2, 3, 4 | `* * * *` |
| 2 | 1, 2, 3, 4 | `* * * *` |
| 3 | 1, 2, 3, 4 | `* * * *` |
| 4 | 1, 2, 3, 4 | `* * * *` |

#### Complexity

- Time Complexity — O(n²)
- Auxiliary Space Complexity — O(1)

### 16.2 Right-Angled Triangle Pattern

#### Expected output

```text
*
* *
* * *
* * * *
* * * * *
```

#### Java Code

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

#### Why use `j <= i`?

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

### 16.3 Inverted Triangle Pattern

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= i; j++) {

        System.out.print("* ");
    }

    System.out.println();
}
```

#### Output

```text
* * * * *
* * * *
* * *
* *
*
```

### 16.4 Number Pattern

```java
int n = 5;

for (int i = 1; i <= n; i++) {

    for (int j = 1; j <= i; j++) {

        System.out.print(j + " ");
    }

    System.out.println();
}
```

#### Output

```text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```
