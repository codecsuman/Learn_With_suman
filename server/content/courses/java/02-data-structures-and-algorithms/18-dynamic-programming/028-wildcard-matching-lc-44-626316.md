---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-wildcard-matching-lc-44-6263162c63",
  "slug": "wildcard-matching-lc-44",
  "title": "Wildcard Matching — LC 44",
  "order": 28,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 44,
  "sourceStartLine": 15604,
  "sourceEndLine": 15641,
  "sourceHeading": "Wildcard Matching — LC 44"
}
---
### 18.27 Wildcard Matching — LC 44

- ? matches one character.
- * matches any sequence, including empty.

```java
public boolean isMatch(String s, String p) {

    int n = s.length();
    int m = p.length();

    boolean[][] dp = new boolean[n+1][m+1];

    dp[0][0] = true;

    for (int j = 1; j <= m; j++) {

        dp[0][j] =
            p.charAt(j-1) == '*' && dp[0][j-1];
    }

    for (int i = 1; i <= n; i++) {

        for (int j = 1; j <= m; j++) {

            char c = p.charAt(j-1);

            if (c == '*') {

                dp[i][j] = dp[i][j-1] || dp[i-1][j];

            } else if (c == '?' || c == s.charAt(i-1)) {

                dp[i][j] = dp[i-1][j-1];
            }
        }
    }

    return dp[n][m];
}
```

Time: O(nm). Space: O(nm).
