---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-cherry-pickup-ii-lc-1463-b1446dc754",
  "slug": "cherry-pickup-ii-lc-1463",
  "title": "Cherry Pickup II — LC 1463",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "2D and Grid DP",
  "leetcode": 1463,
  "sourceStartLine": 15265,
  "sourceEndLine": 15304,
  "sourceHeading": "Cherry Pickup II — LC 1463"
}
---
### 18.13 Cherry Pickup II — LC 1463

Two robots move through the grid simultaneously.


### State:

dp[row][col1][col2]
Each robot may move left, down or right in the next row, generating nine combinations.
int solve(int r, int c1, int c2, int[][] a,
          Integer[][][] memo) {


```java
    int n = a[0].length;

    if (c1 < 0 || c2 < 0 || c1 >= n || c2 >= n)
        return -1_000_000_000;

    if (r == a.length) return 0;

    if (memo[r][c1][c2] != null)
        return memo[r][c1][c2];

    int cherries = a[r][c1];

    if (c1 != c2) cherries += a[r][c2];

    int best = 0;

    for (int x = -1; x <= 1; x++) {

        for (int y = -1; y <= 1; y++) {

            best = Math.max(best,
                solve(r+1, c1+x, c2+y, a, memo));
        }
    }

    return memo[r][c1][c2] = cherries + best;
}
```

Call with (0,0,columns-1) and a memo array of dimensions rows × columns × columns.

Time: O(rows × columns²). Space: O(rows × columns²); tabulation can reduce memory to O(columns²).
Subsequence and Knapsack DP
