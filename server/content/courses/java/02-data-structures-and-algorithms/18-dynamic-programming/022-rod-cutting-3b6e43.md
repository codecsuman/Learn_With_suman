---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-rod-cutting-3b6e4387db",
  "slug": "rod-cutting",
  "title": "Rod Cutting",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Subsequence and Knapsack DP",
  "sourceStartLine": 15459,
  "sourceEndLine": 15476,
  "sourceHeading": "Rod Cutting"
}
---
### 18.21 Rod Cutting

Equivalent to unbounded knapsack with piece lengths as weights and piece prices as values.


### For a rod of length n:


```java
for (int length = 1; length <= n; length++) {

    for (int size = length; size <= n; size++) {

        dp[size] = Math.max(
            dp[size],
            price[length-1] + dp[size-length]
        );
    }
}
```

For the standard problem with nonnegative prices and available lengths 1 through n, return dp[n].

Time: O(n²). Space: O(n).
String Dynamic Programming
