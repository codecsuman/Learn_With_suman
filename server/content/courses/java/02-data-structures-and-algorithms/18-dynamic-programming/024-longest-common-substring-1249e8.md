---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-longest-common-substring-1249e8806f",
  "slug": "longest-common-substring",
  "title": "Longest Common Substring",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "sourceStartLine": 15526,
  "sourceEndLine": 15540,
  "sourceHeading": "Longest Common Substring"
}
---
### 18.23 Longest Common Substring

Unlike a subsequence, a substring must be contiguous.

Use the same DP matrix, but reset to zero when characters do not match.

```java
if (a.charAt(i-1) == b.charAt(j-1)) {

    dp[i][j] = 1 + dp[i-1][j-1];

    best = Math.max(best, dp[i][j]);

} else {

    dp[i][j] = 0;
}
```

Time: O(mn).
