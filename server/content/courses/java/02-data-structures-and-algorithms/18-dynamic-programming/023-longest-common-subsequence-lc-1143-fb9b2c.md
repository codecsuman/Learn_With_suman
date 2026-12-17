---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-longest-common-subsequence-lc-1143-fb9b2c67c5",
  "slug": "longest-common-subsequence-lc-1143",
  "title": "Longest Common Subsequence — LC 1143",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 1143,
  "sourceStartLine": 15477,
  "sourceEndLine": 15525,
  "sourceHeading": "Longest Common Subsequence — LC 1143"
}
---
### 18.22 Longest Common Subsequence — LC 1143

A subsequence does not require contiguous characters.

Define dp[i][j] as the LCS length of the first i characters of s and first j characters of t.


### If characters match:


```text
\[
dp[i][j]=1+dp[i-1][j-1]
\]
```


### Otherwise:


```text
\[
dp[i][j]=\max(dp[i-1][j],dp[i][j-1])
\]
```


```java
public int longestCommonSubsequence(String a, String b) {

    int m = a.length(), n = b.length();

    int[][] dp = new int[m+1][n+1];

    for (int i = 1; i <= m; i++) {

        for (int j = 1; j <= n; j++) {

            if (a.charAt(i-1) == b.charAt(j-1)) {

                dp[i][j] = 1 + dp[i-1][j-1];

            } else {

                dp[i][j] = Math.max(
                    dp[i-1][j], dp[i][j-1]
                );
            }
        }
    }

    return dp[m][n];
}
```

LCS DP table

| String 1 = abcde, String 2 = ace | ∅ | a | c | e |
| --- | --- | --- | --- | --- |
| ∅ | 0 | 0 | 0 | 0 |
| a | 0 | 1 | 1 | 1 |
| b | 0 | 1 | 1 | 1 |
| c | 0 | 1 | 2 | 2 |
| d | 0 | 1 | 2 | 2 |
| e | 0 | 1 | 2 | 3 |

Characters match: c. Add 1 to the diagonal state 1.
Final LCS length3
Time: O(mn). Space: O(mn), optimizable to O(min(m,n)) for length only.
