---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-0-1-knapsack-8cd6b4fc13",
  "slug": "0-1-knapsack",
  "title": "0/1 Knapsack",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Subsequence and Knapsack DP",
  "sourceStartLine": 15339,
  "sourceEndLine": 15358,
  "sourceHeading": "0/1 Knapsack"
}
---
### 18.16 0/1 Knapsack

Each item can be selected zero or one time.

```java
static int knapsack(int[] weight, int[] value, int W) {

    int[] dp = new int[W + 1];

    for (int i = 0; i < weight.length; i++) {

        for (int w = W; w >= weight[i]; w--) {

            dp[w] = Math.max(
                dp[w],
                value[i] + dp[w-weight[i]]
            );
        }
    }

    return dp[W];
}
```

Time: O(nW). Space: O(W).
