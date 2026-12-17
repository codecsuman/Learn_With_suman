---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-2-memoization",
  "slug": "18-2-memoization",
  "title": "18.2 Memoization",
  "order": 42,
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
## 18.2 Memoization

Top-down recursion with stored answers.

```java
class Solution {

    public int fib(int n) {

        int[] dp = new int[n + 1];

        Arrays.fill(dp, -1);

        return solve(n, dp);
    }

    private int solve(int n, int[] dp) {

        if (n <= 1) {
            return n;
        }

        if (dp[n] != -1) {

            return dp[n];
        }

        dp[n] = solve(n - 1, dp)
              + solve(n - 2, dp);

        return dp[n];
    }
}
```

Time O(n), space O(n).
