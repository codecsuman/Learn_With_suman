---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-stock-buy-and-sell-series-c9d668e2bc",
  "slug": "stock-buy-and-sell-series",
  "title": "Stock Buy and Sell series",
  "order": 33,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "sourceStartLine": 15756,
  "sourceEndLine": 15810,
  "sourceHeading": "Stock Buy and Sell Series"
}
---
### 18.32 Stock Buy and Sell Series

These problems follow a state-machine approach.

| Problem | DP state or approach |
| --- | --- |
| LC 121 — One transaction | Track minimum buying price |
| LC 122 — Unlimited transactions | Buy/sell state or sum positive price differences |
| LC 123 — At most two transactions | Day, holding state, transactions left |
| LC 188 — At most k transactions | Day, holding state, transactions left |
| LC 309 — Cooldown | Holding, sold, resting states |
| LC 714 — Transaction fee | Holding and cash states with selling fee |

General k-transactions implementation

```java
public int maxProfit(int k, int[] prices) {

    if (prices.length == 0 || k == 0) return 0;

    if (k >= prices.length / 2) {

        int ans = 0;

        for (int i = 1; i < prices.length; i++)
            ans += Math.max(0, prices[i]-prices[i-1]);

        return ans;
    }

    int[] buy = new int[k+1];
    int[] sell = new int[k+1];

    Arrays.fill(buy, Integer.MIN_VALUE);

    for (int p : prices) {

        for (int t = k; t >= 1; t--) {

            sell[t] = Math.max(sell[t], buy[t] + p);

            buy[t] = Math.max(buy[t], sell[t-1] - p);
        }
    }

    return sell[k];
}
```

Time: O(nk). Space: O(k).
Transaction fee variant

```java
int cash = 0;
int hold = -prices[0];

for (int i = 1; i < prices.length; i++) {

    int oldCash = cash;

    cash = Math.max(cash, hold + prices[i] - fee);

    hold = Math.max(hold, oldCash - prices[i]);
}
```

Return cash.
