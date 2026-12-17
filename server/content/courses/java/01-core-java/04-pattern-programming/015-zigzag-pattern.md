---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-zigzag-pattern",
  "slug": "zigzag-pattern",
  "title": "15. Zigzag Pattern",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Pattern Programming"
  ],
  "role": "lesson",
  "topicGroup": "Pattern Programming",
  "difficulty": "intermediate"
}
---
## 15. Zigzag Pattern

### Problem statement

Print a zigzag structure using stars and spaces.

#### Input

```text
n = 13
```

#### Output

```text
  *   *   *
 * * * * * *
*   *   *   *
```

### Approach

The traditional three-row zigzag pattern uses modular arithmetic to determine where stars should appear.

#### Star positions

| Row | Column positions |
|---:|---|
| 1 | 3, 7, 11 |
| 2 | 2, 4, 6, 8, 10, 12 |
| 3 | 1, 5, 9, 13 |

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 13;

        // Fixed three rows
        for (int i = 1; i <= 3; i++) {

            for (int j = 1; j <= n; j++) {

                // Check zigzag positions
                if ((i + j) % 4 == 0 ||
                    (i == 2 && j % 4 == 0)) {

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

### Understanding the condition

#### First condition

```java
(i + j) % 4 == 0
```

This creates one set of diagonal star positions.

| i | j | i + j | Remainder | Print |
|---:|---:|---:|---:|---|
| 1 | 3 | 4 | 0 | Star |
| 1 | 7 | 8 | 0 | Star |
| 2 | 2 | 4 | 0 | Star |
| 3 | 1 | 4 | 0 | Star |
| 3 | 5 | 8 | 0 | Star |

#### Second condition

```java
i == 2 && j % 4 == 0
```

This prints the additional middle-row stars at columns `4, 8, 12`.

Together, the conditions complete the zigzag shape.

### Complexity

- **Time:** O(n), because the number of rows is fixed at three.
- **Space:** O(1)
