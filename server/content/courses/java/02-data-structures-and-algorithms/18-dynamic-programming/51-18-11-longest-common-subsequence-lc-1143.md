---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-11-longest-common-subsequence-lc-1143",
  "slug": "18-11-longest-common-subsequence-lc-1143",
  "title": "18.11 Longest Common Subsequence — LC 1143",
  "order": 51,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Dynamic Programming",
  "difficulty": "intermediate"
}
---
## 18.11 Longest Common Subsequence — LC 1143

Find the longest sequence appearing in both strings in the same relative order.

```text
text1 = "abcde"
text2 = "ace"

Output = 3
```

### Java solution

```java
public int longestCommonSubsequence(
    String text1, String text2
) {

    int m = text1.length();

    int n = text2.length();

    int[][] dp = new int[m + 1][n + 1];

    for (int i = 1; i <= m; i++) {

        for (int j = 1; j <= n; j++) {

            if (text1.charAt(i - 1)
                    == text2.charAt(j - 1)) {

                dp[i][j] = 1 + dp[i - 1][j - 1];

            } else {

                dp[i][j] = Math.max(

                    dp[i - 1][j],

                    dp[i][j - 1]
                );
            }
        }
    }

    return dp[m][n];
}
```

Time O(mn), space O(mn).

### String DP problems

| Problem | Main concept |
|---|---|
| Longest Common Substring | Reset matching length to zero on mismatch |
| LC 516 — Longest Palindromic Subsequence | Interval DP or LCS with reversed string |
| LC 72 — Edit Distance | Insert, delete and replace |
| LC 115 — Distinct Subsequences | Count matching and skipping possibilities |
| LC 44 — Wildcard Matching | Handle `?` and `*` transitions |
| LC 1092 — Shortest Common Supersequence | Reconstruct merged string using LCS |
