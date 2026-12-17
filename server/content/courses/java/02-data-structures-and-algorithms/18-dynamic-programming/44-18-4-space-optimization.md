---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-4-space-optimization",
  "slug": "18-4-space-optimization",
  "title": "18.4 Space Optimization",
  "order": 44,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Dynamic Programming",
  "difficulty": "beginner"
}
---
## 18.4 Space Optimization

Only the previous two Fibonacci values are required.

```java
public int fib(int n) {

    if (n <= 1) return n;

    int prev2 = 0;
    int prev1 = 1;

    for (int i = 2; i <= n; i++) {

        int current = prev1 + prev2;

        prev2 = prev1;

        prev1 = current;
    }

    return prev1;
}
```

### Comparison

| Approach | Time | Space |
|---|---|---|
| Recursion | O(2ⁿ) upper bound | O(n) |
| Memoization | O(n) | O(n) |
| Tabulation | O(n) | O(n) |
| Space optimized | O(n) | O(1) |
