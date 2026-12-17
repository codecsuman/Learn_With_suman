---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-8-2-fixed-size-sliding-window",
  "slug": "8-2-fixed-size-sliding-window",
  "title": "8.2 Fixed-Size Sliding Window",
  "order": 16,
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
## 8.2 Fixed-Size Sliding Window

The window size remains constant throughout the execution.

### Algorithm

1. Calculate the first window.
2. Add the incoming element.
3. Remove the outgoing element.
4. Update the answer.
5. Repeat until the array ends.

### Java implementation

```java
class Solution {

    public int maximumSum(int[] nums, int k) {

        int windowSum = 0;

        // Calculate the first window
        for (int i = 0; i < k; i++) {
            windowSum += nums[i];
        }

        int maxSum = windowSum;

        // Move the window forward
        for (int i = k; i < nums.length; i++) {

            // Add incoming element
            windowSum += nums[i];

            // Remove outgoing element
            windowSum -= nums[i - k];

            // Store maximum sum
            maxSum = Math.max(maxSum, windowSum);
        }

        return maxSum;
    }
}
```

Assume `1 <= k <= nums.length`.

### Dry run

Input: `[2,1,5,1,3,2]`, `k = 3`

| Step | Incoming | Outgoing | Sum | Maximum |
|---|---:|---:|---:|---:|
| Initial | — | — | 8 | 8 |
| 1 | 1 | 2 | 7 | 8 |
| 2 | 3 | 1 | 9 | 9 |
| 3 | 2 | 5 | 6 | 9 |

### Complexity

- Time — O(n)
- Space — O(1)
