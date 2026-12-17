---
{
  "schemaVersion": 1,
  "id": "java-core-java-pattern-programming-inverted-pyramid",
  "slug": "inverted-pyramid",
  "title": "7. Inverted Pyramid",
  "order": 7,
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
## 7. Inverted Pyramid

### Problem statement

Print a pyramid in reverse order.

#### Output

```text
*********
 *******
  *****
   ***
    *
```

### Pattern observation

| Row | Spaces | Stars |
|---:|---:|---:|
| 1 | 0 | 9 |
| 2 | 1 | 7 |
| 3 | 2 | 5 |
| 4 | 3 | 3 |
| 5 | 4 | 1 |

### Formulas

```java
spaces = i - 1;
stars = 2 * (n - i) + 1;
```

### Java code

```java
public class Main {
    public static void main(String[] args) {

        int n = 5;

        for (int i = 1; i <= n; i++) {

            // Increase spaces
            for (int j = 1; j <= i - 1; j++) {
                System.out.print(" ");
            }

            // Decrease stars
            for (int j = 1; j <= 2 * (n - i) + 1; j++) {
                System.out.print("*");
            }

            System.out.println();
        }
    }
}
```

### Alternative approach

Reverse the outer loop of the normal pyramid.

```java
int n = 5;

for (int i = n; i >= 1; i--) {

    for (int j = 1; j <= n - i; j++) {
        System.out.print(" ");
    }

    for (int j = 1; j <= 2 * i - 1; j++) {
        System.out.print("*");
    }

    System.out.println();
}
```

### Complexity

- **Time:** O(n²)
- **Space:** O(1)
