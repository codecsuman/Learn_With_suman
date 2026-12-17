---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-coin-change-ii-lc-518-d8a76899a6",
  "slug": "coin-change-ii-lc-518",
  "title": "Coin Change II — LC 518",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Subsequence and Knapsack DP",
  "leetcode": 518,
  "sourceStartLine": 15399,
  "sourceEndLine": 15417,
  "sourceHeading": "Coin Change II — LC 518"
}
---
### 18.19 Coin Change II — LC 518

Count combinations instead of minimizing the number of coins.

```java
public int change(int amount, int[] coins) {

    int[] dp = new int[amount + 1];

    dp[0] = 1;

    for (int coin : coins) {

        for (int s = coin; s <= amount; s++) {

            dp[s] += dp[s-coin];
        }
    }

    return dp[amount];
}
```

Iterate over coins first so different orderings of the same combination are not counted separately.
