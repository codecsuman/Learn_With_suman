---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-3-tabulation",
  "slug": "18-3-tabulation",
  "title": "18.3 Tabulation",
  "order": 43,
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
## 18.3 Tabulation

Build answers from smaller states.

```java
public int fib(int n) {

    if (n <= 1) return n;

    int[] dp = new int[n + 1];

    dp[0] = 0;
    dp[1] = 1;

    for (int i = 2; i <= n; i++) {

        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}
```
