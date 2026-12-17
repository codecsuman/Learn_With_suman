---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-unique-paths-lc-62-eed8838964",
  "slug": "unique-paths-lc-62",
  "title": "Unique Paths — LC 62",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "2D and Grid DP",
  "leetcode": 62,
  "sourceStartLine": 15129,
  "sourceEndLine": 15163,
  "sourceHeading": "Unique Paths — LC 62"
}
---
### 18.8 Unique Paths — LC 62

A robot can move right or down.

```text
\[
dp[i][j]=dp[i-1][j]+dp[i][j-1]
\]
```


```java
public int uniquePaths(int m, int n) {

    int[] dp = new int[n];

    Arrays.fill(dp, 1);

    for (int i = 1; i < m; i++) {

        for (int j = 1; j < n; j++) {

            dp[j] += dp[j - 1];
        }
    }

    return dp[n - 1];
}
```

DP table for a 3 × 4 grid1
1
1
1
1
2
3
4
1
3
6
10
Destination count = 6 + 4 = 10 unique paths.
Time: O(mn). Space: O(n).
