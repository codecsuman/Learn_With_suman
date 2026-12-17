---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-15-split-array-largest-sum-lc-410",
  "slug": "5-15-split-array-largest-sum-lc-410",
  "title": "5.15 Split Array Largest Sum — LC 410",
  "order": 32,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "advanced"
}
---
## 5.15 Split Array Largest Sum — LC 410

**Difficulty:** Hard

[Practice on LeetCode](https://leetcode.com/problems/split-array-largest-sum/)

### Problem statement

Split an array of non-negative integers into exactly `k` non-empty contiguous subarrays while minimizing the largest subarray sum.

```text
Input: nums = [7,2,5,10,8], k = 2
Output: 18
```

### Explanation

```text
Subarray 1 = [7,2,5] → 14
Subarray 2 = [10,8]  → 18

Maximum sum = 18
```

### Java solution

```java
class Solution {

    public int splitArray(int[] nums, int k) {

        int left = 0;
        int right = 0;

        for (int num : nums) {

            left = Math.max(left, num);
            right += num;
        }

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (canSplit(nums, k, mid)) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }

    private boolean canSplit(int[] nums,
                             int k,
                             int maxSum) {

        int partitions = 1;
        int sum = 0;

        for (int num : nums) {

            if (sum + num > maxSum) {

                partitions++;
                sum = 0;
            }

            sum += num;
        }

        return partitions <= k;
    }
}
```

### Complexity

- Time — O(n log S)
- Space — O(1)

### Related problems

| Problem | Minimize |
|---|---|
| Book Allocation | Maximum pages |
| Ship Packages | Maximum daily weight |
| Split Array | Maximum subarray sum |
| Painter's Partition | Maximum assigned workload |

All four use the same fundamental Binary Search on Answer pattern under their standard non-negative input assumptions.
