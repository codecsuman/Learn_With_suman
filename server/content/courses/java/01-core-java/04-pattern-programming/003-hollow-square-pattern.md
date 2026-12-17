---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-hollow-square-pattern",
  "slug": "hollow-square-pattern",
  "title": "3. Hollow Square Pattern",
  "order": 3,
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
## 3. Hollow Square Pattern

### Problem statement

Print a square where only the boundaries contain stars and the inside remains empty.

#### Output

```text
* * * * *
*       *
*       *
*       *
* * * * *
```

### Approach

A square has four boundaries.

| Boundary | Condition |
|---|---|
| First row | `i == 1` |
| Last row | `i == n` |
| First column | `j == 1` |
| Last column | `j == n` |

Whenever any of these conditions are true, print a star. Otherwise, print spaces.

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= n; j++) {

                // Check all four boundaries
                if (i == 1 || i == n ||
                    j == 1 || j == n) {

                    System.out.print("* ");

                } else {

                    // Empty inside area
                    System.out.print("  ");
                }
            }

            System.out.println();
        }
    }
}
```

### Important condition

```java
if (i == 1 || i == n || j == 1 || j == n)
```

Here, `||` represents the logical OR operator.

Only one condition needs to be true to print a star.

### Dry run for the third row

When `i = 3` and `n = 5`.

| i | j | Boundary condition | Result |
|---:|---:|---|---|
| 3 | 1 | First column | Star |
| 3 | 2 | False | Space |
| 3 | 3 | False | Space |
| 3 | 4 | False | Space |
| 3 | 5 | Last column | Star |

```text
*       *
```

### Complexity

- **Time:** O(n²)
- **Space:** O(1)
