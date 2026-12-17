---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-hollow-diamond-pattern",
  "slug": "hollow-diamond-pattern",
  "title": "9. Hollow Diamond Pattern",
  "order": 9,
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
## 9. Hollow Diamond Pattern

### Problem statement

Print a diamond where only the outer boundaries contain stars.

#### Output

```text
    *
   * *
  *   *
 *     *
*       *
 *     *
  *   *
   * *
    *
```

### Approach

Use the same logic as the diamond pattern.

Inside each row, print stars only at the first and last positions.

#### Boundary condition

```java
j == 1 || j == 2 * i - 1
```

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Upper half
        for (int i = 1; i <= n; i++) {

            // Leading spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print boundaries
            for (int j = 1; j <= 2 * i - 1; j++) {

                if (j == 1 || j == 2 * i - 1) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }

            System.out.println();
        }

        // Lower half
        for (int i = n - 1; i >= 1; i--) {

            // Leading spaces
            for (int j = 1; j <= n - i; j++) {
                System.out.print(" ");
            }

            // Print boundaries
            for (int j = 1; j <= 2 * i - 1; j++) {

                if (j == 1 || j == 2 * i - 1) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }

            System.out.println();
        }
    }
}
```

### Dry run for `i = 4`

```java
totalPositions = 2 * 4 - 1;
```

There are seven positions after the leading space.

| j | Condition | Output |
|---:|---|---|
| 1 | First position | Star |
| 2 | False | Space |
| 3 | False | Space |
| 4 | False | Space |
| 5 | False | Space |
| 6 | False | Space |
| 7 | Last position | Star |

```text
 *     *
```

### Complexity

- **Time:** O(n²)
- **Space:** O(1)
