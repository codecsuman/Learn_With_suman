---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-floyd-s-triangle",
  "slug": "floyd-s-triangle",
  "title": "12. Floyd's Triangle",
  "order": 12,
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
## 12. Floyd's Triangle

### Problem statement

Print consecutive natural numbers in a triangular structure.

#### Output

```text
1
2 3
4 5 6
7 8 9 10
11 12 13 14 15
```

### Approach

- Create a variable `num` starting from `1`.
- Print `i` numbers in every row.
- Increment `num` after printing each number.
- Continue counting across rows.

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        // Starting number
        int num = 1;

        for (int i = 1; i <= n; i++) {

            for (int j = 1; j <= i; j++) {

                // Print current number
                System.out.print(num + " ");

                // Increase number
                num++;
            }

            System.out.println();
        }
    }
}
```

### Why declare `num` outside the loop?

```java
int num = 1;
```

The value must continue from the previous row.

If we declare it inside the outer loop, it will reset to `1` every time.

That would produce

```text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

### Dry run

| Row | Starting number | Printed numbers | Next number |
|---:|---:|---|---:|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 2 3 | 4 |
| 3 | 4 | 4 5 6 | 7 |
| 4 | 7 | 7 8 9 10 | 11 |
| 5 | 11 | 11 12 13 14 15 | 16 |

### Complexity

- **Time:** O(n²) numbers printed.
- **Space:** O(1)
