---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundamentals-1-7-best-average-and-worst-case-complexity",
  "slug": "1-7-best-average-and-worst-case-complexity",
  "title": "1.7 Best, Average and Worst-Case Complexity",
  "order": 910,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Algorithm Fundamentals",
  "difficulty": "beginner"
}
---
## 1.7 Best, Average and Worst-Case Complexity

Consider linear search.

```java
public static int linearSearch(int[] arr, int target) {

    for (int i = 0; i < arr.length; i++) {

        if (arr[i] == target) {
            return i;
        }
    }

    return -1;
}
```

Input:

```java
int[] arr = {10, 20, 30, 40, 50};
```

| Case | Target | Comparisons | Complexity |
|---|---:|---:|---|
| Best | 10 | 1 | Θ(1) |
| Typical middle example | 30 | 3 | Θ(n) for a middle position |
| Worst | 50 | 5 | Θ(n) |
| Missing element | 100 | 5 | Θ(n) |

If the target is present and equally likely to occur at any position, the expected number of comparisons is:

\[
\frac{n+1}{2}
\]

Average-case complexity is Θ(n) under that assumption.
