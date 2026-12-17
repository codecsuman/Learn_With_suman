---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-largest-divisible-subset-lc-368-d98328cc6d",
  "slug": "largest-divisible-subset-lc-368",
  "title": "Largest Divisible Subset — LC 368",
  "order": 32,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "leetcode": 368,
  "sourceStartLine": 15744,
  "sourceEndLine": 15755,
  "sourceHeading": "Largest Divisible Subset — LC 368"
}
---
### 18.31 Largest Divisible Subset — LC 368

Sort positive distinct numbers, then use an LIS-like recurrence with divisibility replacing the ordinary increasing condition.
if (nums[i] % nums[j] == 0 &amp;&amp;
    dp[j] + 1 &gt; dp[i]) {


```java
    dp[i] = dp[j] + 1;

    parent[i] = j;
}
```

Initialize lengths to one and parent indices to -1. Find the best ending index and reconstruct the subset by following parents.

Time: O(n²). Space: O(n).
