---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-shortest-common-supersequence-lc-1092-db5a6ee626",
  "slug": "shortest-common-supersequence-lc-1092",
  "title": "Shortest Common Supersequence — LC 1092",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 1092,
  "sourceStartLine": 15642,
  "sourceEndLine": 15670,
  "sourceHeading": "Shortest Common Supersequence — LC 1092"
}
---
### 18.28 Shortest Common Supersequence — LC 1092

A shortest string containing both input strings as subsequences.


### First compute the LCS table, then reconstruct backwards:


```java
while (i > 0 && j > 0) {

    if (a.charAt(i-1) == b.charAt(j-1)) {

        ans.append(a.charAt(i-1));
        i--;
        j--;

    } else if (dp[i-1][j] >= dp[i][j-1]) {

        ans.append(a.charAt(--i));

    } else {

        ans.append(b.charAt(--j));
    }
}
```

Append remaining characters of both strings and reverse the result.


### The shortest possible length is:


```text
\[
|a|+|b|-LCS(a,b)
\]
```

Time: O(mn). Space: O(mn).
Advanced Dynamic Programming
