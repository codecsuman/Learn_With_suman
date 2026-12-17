---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-unbounded-knapsack-928e499278",
  "slug": "unbounded-knapsack",
  "title": "Unbounded Knapsack",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Subsequence and Knapsack DP",
  "sourceStartLine": 15359,
  "sourceEndLine": 15377,
  "sourceHeading": "Unbounded Knapsack"
}
---
### 18.17 Unbounded Knapsack

Each item can be selected repeatedly.


### Change the capacity-loop direction:


```java
for (int i = 0; i < weight.length; i++) {

    for (int w = weight[i]; w <= W; w++) {

        dp[w] = Math.max(
            dp[w],
            value[i] + dp[w-weight[i]]
        );
    }
}
```

0/1 vs Unbounded

| 0/1 Knapsack | Unbounded Knapsack |
| --- | --- |
| Select at most once | Unlimited selections |
| Descending capacity loop | Ascending capacity loop |
| Reads previous item&#x27;s states | Can reuse current item&#x27;s states |
