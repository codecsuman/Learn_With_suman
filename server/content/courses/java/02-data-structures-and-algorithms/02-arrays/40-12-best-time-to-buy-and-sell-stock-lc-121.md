---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-12-best-time-to-buy-and-sell-stock-lc-121",
  "slug": "12-best-time-to-buy-and-sell-stock-lc-121",
  "title": "12. Best Time to Buy and Sell Stock — LC 121",
  "order": 40,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Easy",
  "difficulty": "easy"
}
---
## 12. Best Time to Buy and Sell Stock — LC 121

[Practice on LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

```text
Input: [7, 1, 5, 3, 6, 4]
Output: 5
```

Buy at 1 and sell later at 6.

```java
public int maxProfit(int[] prices) {

    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;

    for (int price : prices) {

        // Lowest buying price encountered
        minPrice = Math.min(minPrice, price);

        // Best profit if we sell today
        int profit = price - minPrice;

        maxProfit = Math.max(maxProfit, profit);
    }

    return maxProfit;
}
```

### Dry run

| Price | Minimum price | Current profit | Maximum profit |
|---:|---:|---:|---:|
| 7 | 7 | 0 | 0 |
| 1 | 1 | 0 | 0 |
| 5 | 1 | 4 | 4 |
| 3 | 1 | 2 | 4 |
| 6 | 1 | 5 | 5 |
| 4 | 1 | 3 | 5 |

**Time:** O(n)

**Space:** O(1)
