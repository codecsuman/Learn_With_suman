---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-right-angled-triangle",
  "slug": "right-angled-triangle",
  "title": "4. Right-Angled Triangle",
  "order": 4,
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
## 4. Right-Angled Triangle

### Problem statement

Print a triangle where the number of stars increases by one in every row.

#### Output

```text
*
* *
* * *
* * * *
* * * * *
```

### Pattern observation

| Row | Stars |
|---:|---:|
| 1 | 1 |
| 2 | 2 |
| 3 | 3 |
| 4 | 4 |
| 5 | 5 |

#### Formula

```java
stars = i;
```

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Outer loop controls rows
        for (int i = 1; i <= n; i++) {

            // Print i stars
            for (int j = 1; j <= i; j++) {

                System.out.print("* ");
            }

            System.out.println();
        }
    }
}
```

### Most important line

```java
for (int j = 1; j <= i; j++)
```

The inner loop depends on the current row number.

When `i = 3`, the loop becomes

```java
for (int j = 1; j <= 3; j++)
```

Therefore, three stars are printed.

### Dry run

| i | Inner loop | Output |
|---:|---|---|
| 1 | `j <= 1` | `*` |
| 2 | `j <= 2` | `* *` |
| 3 | `j <= 3` | `* * *` |
| 4 | `j <= 4` | `* * * *` |
| 5 | `j <= 5` | `* * * * *` |

Total stars printed

\[
1+2+3+\cdots+n=\frac{n(n+1)}{2}
\]

### Complexity

- **Time:** O(n²)
- **Space:** O(1)
