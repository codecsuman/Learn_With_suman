---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-coin-change-lc-322-7246e4b2fe",
  "slug": "coin-change-lc-322",
  "title": "Coin Change — LC 322",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Subsequence and Knapsack DP",
  "leetcode": 322,
  "sourceStartLine": 15378,
  "sourceEndLine": 15398,
  "sourceHeading": "Coin Change — LC 322"
}
---
### 18.18 Coin Change — LC 322

Find the minimum number of coins required to make the amount.

```java
public int coinChange(int[] coins, int amount) {

    int[] dp = new int[amount + 1];

    Arrays.fill(dp, amount + 1);

    dp[0] = 0;

    for (int coin : coins) {

        for (int s = coin; s <= amount; s++) {

            dp[s] = Math.min(dp[s], dp[s-coin] + 1);
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}
```

Time: O(n × amount). Space: O(amount).
