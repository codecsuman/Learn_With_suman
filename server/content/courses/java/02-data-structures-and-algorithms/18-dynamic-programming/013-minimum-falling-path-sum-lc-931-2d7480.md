---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-minimum-falling-path-sum-lc-931-2d74801371",
  "slug": "minimum-falling-path-sum-lc-931",
  "title": "Minimum Falling Path Sum — LC 931",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "2D and Grid DP",
  "leetcode": 931,
  "sourceStartLine": 15231,
  "sourceEndLine": 15264,
  "sourceHeading": "Minimum Falling Path Sum — LC 931"
}
---
### 18.12 Minimum Falling Path Sum — LC 931


### At each cell, choose from three possible previous-row positions:

- Above-left.
- Above.
- Above-right.

```java
public int minFallingPathSum(int[][] a) {

    int n = a.length;

    int[] dp = a[0].clone();

    for (int i = 1; i < n; i++) {

        int[] next = new int[n];

        for (int j = 0; j < n; j++) {

            int best = dp[j];

            if (j > 0)
                best = Math.min(best, dp[j-1]);

            if (j+1 < n)
                best = Math.min(best, dp[j+1]);

            next[j] = a[i][j] + best;
        }

        dp = next;
    }

    return Arrays.stream(dp).min().getAsInt();
}
```

Time: O(n²). Space: O(n).
