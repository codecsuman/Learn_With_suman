---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-bitmask-dp-264f48246f",
  "slug": "bitmask-dp",
  "title": "Bitmask DP",
  "order": 38,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "sourceStartLine": 15943,
  "sourceEndLine": 15979,
  "sourceHeading": "Bitmask DP"
}
---
### 18.37 Bitmask DP

Bitmask DP represents a subset of selected or visited items using binary bits.

Example: Traveling Salesman Problem.


### State:

dp[mask][last]
Minimum cost to visit the subset represented by mask, ending at vertex last.


### Transition:


```java
if ((mask & (1 << next)) == 0) {

    int newMask = mask | (1 << next);

    dp[newMask][next] = Math.min(
        dp[newMask][next],
        dp[mask][last] + cost[last][next]
    );
}
```

Initialize the starting state with cost zero and all other states with infinity. Iterate over masks, then current last vertex, then each unvisited next vertex. For a tour, add the cost of returning to the start.

Time: O(n² × 2ⁿ). Space: O(n × 2ⁿ).

Practical for relatively small n, not large arrays.
DP Pattern Recognition Cheat Sheet

| Category | State definition | Main recurrence |
| --- | --- | --- |
| 1D DP | Position i | Previous states |
| Grid DP | Row and column | Neighboring cells |
| Two-robot DP | Row, col1, col2 | Nine movement combinations |
| Subset Sum | Index and target | Choose or skip |
| Knapsack | Item and capacity | Take or not take |
| String DP | Two prefix lengths | Match or skip |
| LIS | Ending index / subsequence length | Extend earlier sequence |
| Stock DP | Day, holding, transactions | Buy, sell, skip |
| Interval DP | Left and right boundaries | Try partition points |
| Bitmask DP | Visited set and last item | Visit another item |

For placements, mastering the state definitions is more important than memorizing dozens of DP formulas independently.
