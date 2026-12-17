---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-longest-palindromic-subsequence-lc-516-288c400af3",
  "slug": "longest-palindromic-subsequence-lc-516",
  "title": "Longest Palindromic Subsequence — LC 516",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 516,
  "sourceStartLine": 15541,
  "sourceEndLine": 15546,
  "sourceHeading": "Longest Palindromic Subsequence — LC 516"
}
---
### 18.24 Longest Palindromic Subsequence — LC 516

A convenient solution is LCS between the original string and its reverse.

```java
String reverse = new StringBuilder(s).reverse().toString();

return longestCommonSubsequence(s, reverse);
```

Time: O(n²). Space: O(n²), reducible to O(n) for length only.
