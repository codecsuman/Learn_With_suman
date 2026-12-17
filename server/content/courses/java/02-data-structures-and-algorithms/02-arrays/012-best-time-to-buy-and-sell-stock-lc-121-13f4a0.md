---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-best-time-to-buy-and-sell-stock-lc-121-13f4a048f2",
  "slug": "best-time-to-buy-and-sell-stock-lc-121",
  "title": "Best Time to Buy and Sell Stock — LC 121",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 121,
  "difficulty": "easy",
  "sourceStartLine": 5419,
  "sourceEndLine": 5440,
  "sourceHeading": "Best Time to Buy and Sell Stock — LC 121"
}
---
### 2.12 Best Time to Buy and Sell Stock — LC 121

Approach: Track the minimum buying price encountered and highest possible profit.

```java
public int maxProfit(int[] prices) {

    int minPrice = Integer.MAX_VALUE;
    int profit = 0;

    for (int price : prices) {

        minPrice = Math.min(minPrice, price);

        profit = Math.max(profit, price - minPrice);
    }

    return profit;
}
```

For [7,1,5,3,6,4], buy at 1 and sell at 6.

Maximum profit: 5.

Time: O(n). Space: O(1).
Medium Array Problems
