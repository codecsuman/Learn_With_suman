---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-diamond-pattern",
  "slug": "diamond-pattern",
  "title": "8. Diamond Pattern",
  "order": 8,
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
## 8. Diamond Pattern

### Problem statement

Print a diamond by combining a normal pyramid and an inverted pyramid.

#### Output

```text
    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *
```

### Approach

Divide the problem into two parts.

#### Upper half

```text
    *
   ***
  *****
 *******
*********
```

#### Lower half

```text
 *******
  *****
   ***
    *
```

The lower half starts from `n - 1` to avoid printing the middle row twice.

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Upper half
        for (int i = 1; i <= n; i++) {

            // Print spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print stars
            for (int j = 1; j <= 2 * i - 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }

        // Lower half
        for (int i = n - 1; i >= 1; i--) {

            // Print spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print stars
            for (int j = 1; j <= 2 * i - 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }
}
```

### Why start from `n - 1`?

```java
for (int i = n - 1; i >= 1; i--)
```

If we start from `n`, the middle row will appear twice.

```text
*********
*********
```

Starting from `n - 1` avoids this duplication.

### Dry run

| Row | Loop value `i` | Spaces | Stars |
|---:|---:|---:|---:|
| 1 | 1 | 4 | 1 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 2 | 5 |
| 4 | 4 | 1 | 7 |
| 5 | 5 | 0 | 9 |
| 6 | 4 | 1 | 7 |
| 7 | 3 | 2 | 5 |
| 8 | 2 | 3 | 3 |
| 9 | 1 | 4 | 1 |

Total number of rows

\[
2n-1
\]

### Complexity

- **Time:** O(n²)
- **Space:** O(1)
