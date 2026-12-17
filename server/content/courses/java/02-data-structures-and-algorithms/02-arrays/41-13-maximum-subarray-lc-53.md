---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-13-maximum-subarray-lc-53",
  "slug": "13-maximum-subarray-lc-53",
  "title": "13. Maximum Subarray — LC 53",
  "order": 41,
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
## 13. Maximum Subarray — LC 53

[Practice on LeetCode](https://leetcode.com/problems/maximum-subarray/)

### Problem

Find the contiguous subarray having the maximum sum.

```text
Input: [-2,1,-3,4,-1,2,1,-5,4]
Output: 6

Subarray: [4,-1,2,1]
```

### Approaches

| Approach | Time | Space |
|---|---|---|
| Generate and sum every subarray | O(n³) | O(1) |
| Maintain running sum | O(n²) | O(1) |
| Kadane's algorithm | O(n) | O(1) |

### Optimal approach — Kadane's algorithm

At every position, decide whether extending the previous subarray or starting a new subarray produces a greater sum.

```java
public int maxSubArray(int[] nums) {

    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.length; i++) {

        // Start fresh or extend the previous subarray
        currentSum = Math.max(
            nums[i],
            currentSum + nums[i]
        );

        // Update the overall maximum
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}
```

### Dry run

| Number | Current sum | Maximum sum |
|---:|---:|---:|
| -2 | -2 | -2 |
| 1 | 1 | 1 |
| -3 | -2 | 1 |
| 4 | 4 | 4 |
| -1 | 3 | 4 |
| 2 | 5 | 5 |
| 1 | 6 | 6 |
| -5 | 1 | 6 |
| 4 | 5 | 6 |

**Important:** Initializing with `nums[0]` handles arrays containing only negative numbers.
