---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-pyramid-pattern",
  "slug": "pyramid-pattern",
  "title": "6. Pyramid Pattern",
  "order": 6,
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
## 6. Pyramid Pattern

### Problem statement

Print a centred pyramid using stars.

#### Output

```text
    *
   ***
  *****
 *******
*********
```

### Pattern observation

| Row `i` | Leading spaces | Stars |
|---:|---:|---:|
| 1 | 4 | 1 |
| 2 | 3 | 3 |
| 3 | 2 | 5 |
| 4 | 1 | 7 |
| 5 | 0 | 9 |

### Formulas

```java
spaces = n - i;
stars = 2 * i - 1;
```

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Controls rows
        for (int i = 1; i <= n; i++) {

            // Print leading spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print odd number of stars
            for (int j = 1; j <= 2 * i - 1; j++) {
                System.out.print("*");
            }

            // Move to next line
            System.out.println();
        }
    }
}
```

### Code explanation

#### Part 1 — Printing spaces

```java
for (int j = 1; j <= n - i; j++) {
    System.out.print(" ");
}
```

The number of spaces decreases as the row number increases.

This produces the centred alignment.

#### Part 2 — Printing stars

```java
for (int j = 1; j <= 2 * i - 1; j++) {
    System.out.print("*");
}
```

The stars follow an odd-number sequence.

```text
1, 3, 5, 7, 9
```

The mathematical formula for the `i`th positive odd number is

\[
2i-1
\]

### Dry run for row 3

```java
n = 5;
i = 3;
```

Spaces

```java
5 - 3 = 2
```

Stars

```java
2 * 3 - 1 = 5
```

Output

```text
  *****
```

### Complexity

- **Time:** O(n²)
- **Space:** O(1)

**Important interview point:** Two consecutive inner loops inside an outer loop still produce O(n²) complexity because their operations are added.
