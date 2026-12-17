---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-2-factorial-using-recursion",
  "slug": "12-2-factorial-using-recursion",
  "title": "12.2 Factorial Using Recursion",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Recursion and Backtracking",
  "difficulty": "beginner"
}
---
## 12.2 Factorial Using Recursion

\[
n!=n\times(n-1)!
\]

```java
static long factorial(int n) {

    if (n < 0 || n > 20) {
        throw new IllegalArgumentException();
    }

    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
```

### Dry run

```text
factorial(5)
= 5 × factorial(4)
= 5 × 4 × factorial(3)
= 5 × 4 × 3 × factorial(2)
= 5 × 4 × 3 × 2 × 1
= 120
```

Time O(n), recursion space O(n).
