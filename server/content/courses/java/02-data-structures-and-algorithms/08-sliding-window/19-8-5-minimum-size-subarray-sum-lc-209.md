---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-8-5-minimum-size-subarray-sum-lc-209",
  "slug": "8-5-minimum-size-subarray-sum-lc-209",
  "title": "8.5 Minimum Size Subarray Sum — LC 209",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sliding Window",
  "difficulty": "intermediate"
}
---
## 8.5 Minimum Size Subarray Sum — LC 209

**Difficulty:** Medium

### Problem

Find the minimum length of a contiguous subarray whose sum is greater than or equal to the target.

```text
Input: target = 7
nums = [2,3,1,2,4,3]

Output: 2
```

The smallest valid subarray is `[4,3]`.

### Java solution

```java
class Solution {

    public int minSubArrayLen(int target, int[] nums) {

        int left = 0;
        long sum = 0;

        int minLength = Integer.MAX_VALUE;

        for (int right = 0; right < nums.length; right++) {

            // Expand window
            sum += nums[right];

            // Shrink valid window
            while (sum >= target) {

                minLength = Math.min(
                    minLength,
                    right - left + 1
                );

                sum -= nums[left];

                left++;
            }
        }

        // No valid subarray found
        return minLength == Integer.MAX_VALUE
               ? 0 : minLength;
    }
}
```

### Dry run

| Right | Window before shrinking | Sum | Best length so far |
|---:|---|---:|---:|
| 0 | [2] | 2 | — |
| 1 | [2,3] | 5 | — |
| 2 | [2,3,1] | 6 | — |
| 3 | [2,3,1,2] | 8 | 4 |
| 4 | [3,1,2,4] | 10 | 3 |
| 5 | [2,4,3] | 9 | 2 |

**Important:** This sliding window approach depends on the positive-number constraint. Negative numbers can invalidate the shrinking logic.

**Time:** O(n)  
**Space:** O(1)
