---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-7-unique-paths-lc-62",
  "slug": "18-7-unique-paths-lc-62",
  "title": "18.7 Unique Paths — LC 62",
  "order": 47,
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
## 18.7 Unique Paths — LC 62

A robot can move right or down.

\[
dp[i][j]=dp[i-1][j]+dp[i][j-1]
\]

```java
public int uniquePaths(int m, int n) {

    int[][] dp = new int[m][n];

    for (int i = 0; i < m; i++) {

        for (int j = 0; j < n; j++) {

            if (i == 0 || j == 0) {

                dp[i][j] = 1;

            } else {

                dp[i][j] =
                    dp[i - 1][j] + dp[i][j - 1];
            }
        }
    }

    return dp[m - 1][n - 1];
}
```

Time O(mn), space O(mn).

### Grid DP problems

| Problem | Core transition |
|---|---|
| LC 63 — Unique Paths II | Set obstacle states to zero |
| LC 64 — Minimum Path Sum | Current cost + minimum of top and left |
| LC 120 — Triangle | Current value + minimum of two reachable children |
| LC 931 — Minimum Falling Path Sum | Minimum of above-left, above and above-right |
| LC 1463 — Cherry Pickup II | Track row and both robots' columns |

Cherry Pickup II typically uses:

```java
dp[row][col1][col2]
```

If both robots occupy the same cell, count its cherries once.
