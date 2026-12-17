---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-9-5-subarray-sum-equals-k-lc-560",
  "slug": "9-5-subarray-sum-equals-k-lc-560",
  "title": "9.5 Subarray Sum Equals K — LC 560",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Prefix Sum",
  "difficulty": "intermediate"
}
---
## 9.5 Subarray Sum Equals K — LC 560

### Problem

Count the number of contiguous subarrays whose sum equals `k`.

```text
Input: nums = [1,1,1], k = 2
Output: 2
```

### Core logic

If the current prefix sum is `sum`, search for an earlier prefix sum equal to `sum - k`.

\[
currentPrefix-previousPrefix=k
\]

### Java solution

```java
import java.util.*;

class Solution {

    public int subarraySum(int[] nums, int k) {

        Map<Integer, Integer> map = new HashMap<>();

        // Empty prefix
        map.put(0, 1);

        int sum = 0;
        int count = 0;

        for (int num : nums) {

            sum += num;

            // Find valid earlier prefixes
            count += map.getOrDefault(sum - k, 0);

            // Store current prefix frequency
            map.put(
                sum,
                map.getOrDefault(sum, 0) + 1
            );
        }

        return count;
    }
}
```

### Dry run

| Number | Current sum | Required sum | Count |
|---:|---:|---:|---:|
| 1 | 1 | -1 | 0 |
| 1 | 2 | 0 | 1 |
| 1 | 3 | 1 | 2 |

### Why `map.put(0, 1)`?

It represents the empty prefix before the array begins.

Without it, valid subarrays starting at index zero can be missed.

Time O(n) expected, space O(n).
