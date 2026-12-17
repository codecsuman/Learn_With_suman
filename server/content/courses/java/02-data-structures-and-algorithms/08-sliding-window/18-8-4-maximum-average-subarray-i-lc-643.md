---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-8-4-maximum-average-subarray-i-lc-643",
  "slug": "8-4-maximum-average-subarray-i-lc-643",
  "title": "8.4 Maximum Average Subarray I — LC 643",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sliding Window",
  "difficulty": "beginner"
}
---
## 8.4 Maximum Average Subarray I — LC 643

**Difficulty:** Easy

### Problem

Find the maximum average of any contiguous subarray containing exactly `k` elements.

```text
Input: nums = [1,12,-5,-6,50,3], k = 4
Output: 12.75
```

The best subarray is `[12,-5,-6,50]`.

### Java solution

```java
class Solution {

    public double findMaxAverage(int[] nums, int k) {

        long sum = 0;

        // First window
        for (int i = 0; i < k; i++) {
            sum += nums[i];
        }

        long maxSum = sum;

        for (int i = k; i < nums.length; i++) {

            sum += nums[i];

            sum -= nums[i - k];

            maxSum = Math.max(maxSum, sum);
        }

        // Convert to double to preserve decimal values
        return (double) maxSum / k;
    }
}
```

**Time:** O(n)  
**Space:** O(1)
