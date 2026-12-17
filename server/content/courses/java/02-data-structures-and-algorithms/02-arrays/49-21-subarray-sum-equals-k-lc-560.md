---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-21-subarray-sum-equals-k-lc-560",
  "slug": "21-subarray-sum-equals-k-lc-560",
  "title": "21. Subarray Sum Equals K — LC 560",
  "order": 49,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Medium",
  "difficulty": "medium"
}
---
## 21. Subarray Sum Equals K — LC 560

[Practice on LeetCode](https://leetcode.com/problems/subarray-sum-equals-k/)

```text
Input: [1,1,1]
k = 2

Output: 2
```

### Approach — Prefix sum and HashMap

If:

\[
currentPrefix-previousPrefix=k
\]

Then:

\[
previousPrefix=currentPrefix-k
\]

```java
public int subarraySum(int[] nums, int k) {

    Map<Integer, Integer> map = new HashMap<>();

    // Empty prefix has sum zero
    map.put(0, 1);

    int prefixSum = 0;
    int count = 0;

    for (int num : nums) {

        prefixSum += num;

        // Count matching previous prefixes
        count += map.getOrDefault(prefixSum - k, 0);

        // Store current prefix frequency
        map.put(
            prefixSum,
            map.getOrDefault(prefixSum, 0) + 1
        );
    }

    return count;
}
```

### Dry run

| Number | Prefix sum | Required prefix | Count |
|---:|---:|---:|---:|
| 1 | 1 | -1 | 0 |
| 1 | 2 | 0 | 1 |
| 1 | 3 | 1 | 2 |

**Important:** `map.put(0, 1)` allows subarrays starting at index zero to be counted.

**Time:** O(n) expected

**Space:** O(n)
