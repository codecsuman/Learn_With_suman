---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-butterfly-pattern",
  "slug": "butterfly-pattern",
  "title": "10. Butterfly Pattern",
  "order": 10,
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
## 10. Butterfly Pattern

### Problem statement

Print a butterfly-shaped pattern using stars and middle spaces.

#### Input

```text
n = 5
```

#### Output

```text
*        *
**      **
***    ***
****  ****
**********
****  ****
***    ***
**      **
*        *
```

### Approach

Every row contains three sections.

1. Left-side stars.
2. Middle spaces.
3. Right-side stars.

### Pattern observation

| Row | Left stars | Middle spaces | Right stars |
|---:|---:|---:|---:|
| 1 | 1 | 8 | 1 |
| 2 | 2 | 6 | 2 |
| 3 | 3 | 4 | 3 |
| 4 | 4 | 2 | 4 |
| 5 | 5 | 0 | 5 |

### Formulas

```java
leftStars = i;
spaces = 2 * (n - i);
rightStars = i;
```

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Upper half
        for (int i = 1; i <= n; i++) {

            // Left stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            // Middle spaces
            for (int j = 1; j <= 2 * (n - i); j++) {
                System.out.print(" ");
            }

            // Right stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            System.out.println();
        }

        // Lower half
        for (int i = n - 1; i >= 1; i--) {

            // Left stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            // Middle spaces
            for (int j = 1; j <= 2 * (n - i); j++) {
                System.out.print(" ");
            }

            // Right stars
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }
}
```

### Why multiply spaces by 2?

The total width of every row is `2 * n`.

Both sides contain `i` stars.

Therefore,

\[
\text{Spaces}=2n-i-i
\]

\[
\text{Spaces}=2(n-i)
\]

For `n = 5` and `i = 3`

```java
2 * (5 - 3) = 4
```

Output

```text
***    ***
```

### Complexity

- **Time:** O(n²)
- **Space:** O(1)
