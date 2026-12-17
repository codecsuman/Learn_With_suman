---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-unique-paths-ii-lc-63-68f6a701d3",
  "slug": "unique-paths-ii-lc-63",
  "title": "Unique Paths II — LC 63",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "2D and Grid DP",
  "leetcode": 63,
  "sourceStartLine": 15164,
  "sourceEndLine": 15186,
  "sourceHeading": "Unique Paths II — LC 63"
}
---
### 18.9 Unique Paths II — LC 63

Reset the state to zero whenever an obstacle is encountered.

```java
public int uniquePathsWithObstacles(int[][] grid) {

    int n = grid[0].length;

    int[] dp = new int[n];

    dp[0] = 1;

    for (int[] row : grid) {

        for (int j = 0; j < n; j++) {

            if (row[j] == 1) dp[j] = 0;

            else if (j > 0) dp[j] += dp[j-1];
        }
    }

    return dp[n-1];
}
```

Time: O(mn). Space: O(n).
