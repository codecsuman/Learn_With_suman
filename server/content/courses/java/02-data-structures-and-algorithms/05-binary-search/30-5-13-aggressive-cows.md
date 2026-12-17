---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-13-aggressive-cows",
  "slug": "5-13-aggressive-cows",
  "title": "5.13 Aggressive Cows",
  "order": 30,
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
## 5.13 Aggressive Cows

**Difficulty:** Medium

### Problem statement

Given stall positions and `k` cows, place the cows so that the minimum distance between any two cows is maximized.

```text
Input: stalls = [1,2,4,8,9]
k = 3

Output: 3
```

### Explanation

Place cows at positions `1`, `4` and `8`.

```text
Distance between 1 and 4 = 3
Distance between 4 and 8 = 4

Minimum distance = 3
```

### Approach

1. Sort the stall positions.
2. Binary search the possible minimum distance.
3. Greedily place cows at the earliest eligible stalls.
4. Maximize the valid distance.

### Java solution

```java
import java.util.Arrays;

class Solution {

    public int aggressiveCows(int[] stalls, int k) {

        if (k < 2 || k > stalls.length) {
            return -1;
        }

        Arrays.sort(stalls);

        int left = 0;
        int right = stalls[stalls.length - 1] - stalls[0];

        int answer = 0;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (canPlace(stalls, k, mid)) {

                answer = mid;

                // Try maximizing the distance
                if (mid == right) {
                    break;
                }

                left = mid + 1;

            } else {
                right = mid - 1;
            }
        }

        return answer;
    }

    private boolean canPlace(int[] stalls,
                             int k,
                             int distance) {

        int cows = 1;
        int lastPosition = stalls[0];

        for (int i = 1; i < stalls.length; i++) {

            if (stalls[i] - lastPosition >= distance) {

                cows++;
                lastPosition = stalls[i];

                if (cows >= k) {
                    return true;
                }
            }
        }

        return false;
    }
}
```

This implementation assumes the difference between stall coordinates fits in an `int`.

### Complexity

- Time — O(n log n + n log(D + 1))
- Auxiliary space — O(log n) for typical Java primitive-array sorting
- D represents the distance between extreme stalls.
