---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-edit-distance-lc-72-3cbcd2737e",
  "slug": "edit-distance-lc-72",
  "title": "Edit Distance — LC 72",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 72,
  "sourceStartLine": 15547,
  "sourceEndLine": 15579,
  "sourceHeading": "Edit Distance — LC 72"
}
---
### 18.25 Edit Distance — LC 72

Find the minimum insertions, deletions and replacements required to transform one string into another.

```java
public int minDistance(String a, String b) {

    int m = a.length(), n = b.length();

    int[][] dp = new int[m+1][n+1];

    for (int i = 0; i <= m; i++) dp[i][0] = i;

    for (int j = 0; j <= n; j++) dp[0][j] = j;

    for (int i = 1; i <= m; i++) {

        for (int j = 1; j <= n; j++) {

            if (a.charAt(i-1) == b.charAt(j-1)) {

                dp[i][j] = dp[i-1][j-1];

            } else {

                dp[i][j] = 1 + Math.min(
                    dp[i-1][j-1],
                    Math.min(dp[i-1][j], dp[i][j-1])
                );
            }
        }
    }

    return dp[m][n];
}
```

Time: O(mn). Space: O(mn).
