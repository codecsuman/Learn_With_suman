---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-11-subarray-sum-equals-k-lc-560",
  "slug": "6-11-subarray-sum-equals-k-lc-560",
  "title": "6.11 Subarray Sum Equals K — LC 560",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "intermediate"
}
---
## 6.11 Subarray Sum Equals K — LC 560

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/subarray-sum-equals-k/)

### Problem statement

Find the total number of contiguous subarrays whose sum equals `k`.

```text
Input: nums = [1,1,1], k = 2
Output: 2
```

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Generate and sum every subarray | O(n³) | O(1) |
| Nested loops with running sum | O(n²) | O(1) |
| Prefix sum + HashMap | O(n) | O(n) |

### Mathematical logic

Suppose the current prefix sum is `sum`.

We need a previously encountered prefix sum such that

\[
sum-previousSum=k
\]

Rearranging,

\[
previousSum=sum-k
\]

### Java solution

```java
import java.util.*;

class Solution {

    public int subarraySum(int[] nums, int k) {

        HashMap<Integer, Integer> map = new HashMap<>();

        // Empty prefix has sum zero
        map.put(0, 1);

        int sum = 0;
        int count = 0;

        for (int num : nums) {

            // Calculate current prefix sum
            sum += num;

            // Required previous prefix sum
            int required = sum - k;

            // Add all matching previous prefixes
            count += map.getOrDefault(required, 0);

            // Store current prefix frequency
            map.put(sum, map.getOrDefault(sum, 0) + 1);
        }

        return count;
    }
}
```

### Dry run

```text
nums = [1,1,1]
k = 2
```

| Number | Prefix sum | Required | Count | HashMap after update |
|---:|---:|---:|---:|---|
| Initial | 0 | — | 0 | {0=1} |
| 1 | 1 | -1 | 0 | {0=1,1=1} |
| 1 | 2 | 0 | 1 | {0=1,1=1,2=1} |
| 1 | 3 | 1 | 2 | {0=1,1=1,2=1,3=1} |

### Why use `map.put(0, 1)`?

It represents the empty prefix before the array begins. This allows the algorithm to count valid subarrays starting at index `0`.

### Complexity

- Time — O(n)
- Space — O(n)

**Important:** This approach also works with negative numbers and zero.
