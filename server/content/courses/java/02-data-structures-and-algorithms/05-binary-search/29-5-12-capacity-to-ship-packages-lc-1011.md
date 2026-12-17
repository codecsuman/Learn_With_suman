---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-12-capacity-to-ship-packages-lc-1011",
  "slug": "5-12-capacity-to-ship-packages-lc-1011",
  "title": "5.12 Capacity to Ship Packages — LC 1011",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "intermediate"
}
---
## 5.12 Capacity to Ship Packages — LC 1011

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/)

### Problem statement

Find the minimum ship capacity required to deliver all packages within a given number of days while maintaining their original order.

```text
Input: weights = [1,2,3,4,5,6,7,8,9,10]
days = 5

Output: 15
```

### Search boundaries

- Minimum capacity = maximum package weight.
- Maximum capacity = sum of all package weights.

### Java solution

```java
class Solution {

    public int shipWithinDays(int[] weights, int days) {

        int left = 0;
        int right = 0;

        for (int weight : weights) {

            left = Math.max(left, weight);
            right += weight;
        }

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (canShip(weights, mid, days)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canShip(int[] weights,
                            int capacity,
                            int days) {

        int requiredDays = 1;
        int currentLoad = 0;

        for (int weight : weights) {

            if (currentLoad + weight > capacity) {

                requiredDays++;
                currentLoad = 0;
            }

            currentLoad += weight;
        }

        return requiredDays <= days;
    }
}
```

### Example distribution

| Day | Packages | Weight |
|---|---|---:|
| 1 | 1, 2, 3, 4, 5 | 15 |
| 2 | 6, 7 | 13 |
| 3 | 8 | 8 |
| 4 | 9 | 9 |
| 5 | 10 | 10 |

### Complexity

- Time — O(n log S), where S is the total weight
- Space — O(1)
