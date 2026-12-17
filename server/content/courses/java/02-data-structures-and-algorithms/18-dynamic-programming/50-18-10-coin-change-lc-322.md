---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-10-coin-change-lc-322",
  "slug": "18-10-coin-change-lc-322",
  "title": "18.10 Coin Change — LC 322",
  "order": 50,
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
## 18.10 Coin Change — LC 322

Find the minimum number of coins required.

```java
public int coinChange(int[] coins, int amount) {

    int[] dp = new int[amount + 1];

    Arrays.fill(dp, amount + 1);

    dp[0] = 0;

    for (int coin : coins) {

        for (int i = coin; i <= amount; i++) {

            dp[i] = Math.min(

                dp[i],

                1 + dp[i - coin]
            );
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}
```

### Remaining knapsack problems

| Problem | Approach |
|---|---|
| LC 416 — Partition Equal Subset Sum | Subset sum with target `total / 2` |
| Unbounded Knapsack | Forward capacity iteration |
| LC 518 — Coin Change II | Count combinations with coin loop outside |
| LC 494 — Target Sum | Signed-state DP or subset-sum transformation |
| Rod Cutting | Unbounded knapsack maximizing revenue |
