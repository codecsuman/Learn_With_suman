---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-5-climbing-stairs-lc-70",
  "slug": "18-5-climbing-stairs-lc-70",
  "title": "18.5 Climbing Stairs — LC 70",
  "order": 45,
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
## 18.5 Climbing Stairs — LC 70

You can climb one or two steps at a time.

\[
dp[i]=dp[i-1]+dp[i-2]
\]

```java
public int climbStairs(int n) {

    int prev2 = 1;
    int prev1 = 1;

    for (int i = 2; i <= n; i++) {

        int current = prev1 + prev2;

        prev2 = prev1;

        prev1 = current;
    }

    return prev1;
}
```
