---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-inverted-triangle",
  "slug": "inverted-triangle",
  "title": "5. Inverted Triangle",
  "order": 5,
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
## 5. Inverted Triangle

### Problem statement

Print a triangle where the number of stars decreases by one in every row.

#### Output

```text
* * * * *
* * * *
* * *
* *
*
```

### Pattern observation

| Row `i` | Stars |
|---:|---:|
| 1 | 5 |
| 2 | 4 |
| 3 | 3 |
| 4 | 2 |
| 5 | 1 |

#### Formula

```java
stars = n - i + 1;
```

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            // Decrease stars after every row
            for (int j = 1; j <= n - i + 1; j++) {

                System.out.print("* ");
            }

            System.out.println();
        }
    }
}
```

### Why use `n - i + 1`?

For `n = 5`

| i | Calculation | Stars |
|---:|---|---:|
| 1 | 5 − 1 + 1 | 5 |
| 2 | 5 − 2 + 1 | 4 |
| 3 | 5 − 3 + 1 | 3 |
| 4 | 5 − 4 + 1 | 2 |
| 5 | 5 − 5 + 1 | 1 |

Without `+1`, the first row would contain four stars and the last row would be empty.

### Alternative approach using a reverse loop

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= i; j++) {
        System.out.print("* ");
    }

    System.out.println();
}
```

### Complexity

- **Time:** O(n²)
- **Space:** O(1)
