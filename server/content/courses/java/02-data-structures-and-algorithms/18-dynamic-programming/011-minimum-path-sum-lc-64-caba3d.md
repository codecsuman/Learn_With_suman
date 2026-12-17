---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-minimum-path-sum-lc-64-caba3de7f5",
  "slug": "minimum-path-sum-lc-64",
  "title": "Minimum Path Sum — LC 64",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "2D and Grid DP",
  "leetcode": 64,
  "sourceStartLine": 15187,
  "sourceEndLine": 15210,
  "sourceHeading": "Minimum Path Sum — LC 64"
}
---
### 18.10 Minimum Path Sum — LC 64

At each cell, select the minimum cost from above or from the left.

```java
public int minPathSum(int[][] grid) {

    int m = grid.length;
    int n = grid[0].length;

    for (int i = 0; i < m; i++) {

        for (int j = 0; j < n; j++) {

            if (i == 0 && j == 0) continue;

            int up = i == 0 ? Integer.MAX_VALUE : grid[i-1][j];

            int left = j == 0 ? Integer.MAX_VALUE : grid[i][j-1];

            grid[i][j] += Math.min(up, left);
        }
    }

    return grid[m-1][n-1];
}
```

Time: O(mn). Space: O(1), modifying input.
