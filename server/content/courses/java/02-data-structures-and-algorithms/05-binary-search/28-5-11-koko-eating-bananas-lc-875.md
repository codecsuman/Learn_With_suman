---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-11-koko-eating-bananas-lc-875",
  "slug": "5-11-koko-eating-bananas-lc-875",
  "title": "5.11 Koko Eating Bananas — LC 875",
  "order": 28,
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
## 5.11 Koko Eating Bananas — LC 875

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/koko-eating-bananas/)

### Problem statement

Koko has several piles of bananas. She eats `k` bananas per hour from one pile at a time.

Find the minimum eating speed required to finish all piles within `h` hours.

```text
Input: piles = [3,6,7,11], h = 8
Output: 4
```

### Approach

- Minimum speed = 1
- Maximum speed = largest pile
- Calculate the total hours required for each candidate speed.

### Formula

\[
Hours=\sum\left\lceil\frac{pile}{speed}\right\rceil
\]

### Java solution

```java
class Solution {

    public int minEatingSpeed(int[] piles, int h) {

        int left = 1;
        int right = 0;

        // Find maximum possible speed needed
        for (int pile : piles) {
            right = Math.max(right, pile);
        }

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (canFinish(piles, mid, h)) {

                // Try a smaller speed
                right = mid;

            } else {

                // Increase eating speed
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canFinish(int[] piles,
                              int speed,
                              int h) {

        long hours = 0;

        for (int pile : piles) {

            // Integer ceiling division
            hours += (pile + (long) speed - 1) / speed;
        }

        return hours <= h;
    }
}
```

### Dry run

| Speed | Hours required | Possible |
|---:|---:|---|
| 6 | 6 | Yes |
| 3 | 10 | No |
| 5 | 8 | Yes |
| 4 | 8 | Yes |

For speed `4`,

```text
3 bananas  → 1 hour
6 bananas  → 2 hours
7 bananas  → 2 hours
11 bananas → 3 hours

Total = 8 hours
```

### Complexity

- Time — O(n log M), where M is the largest pile
- Space — O(1)
