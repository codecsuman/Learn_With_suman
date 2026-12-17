---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-10-find-peak-element-lc-162",
  "slug": "5-10-find-peak-element-lc-162",
  "title": "5.10 Find Peak Element — LC 162",
  "order": 26,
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
## 5.10 Find Peak Element — LC 162

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/find-peak-element/)

### Problem statement

Find an index whose element is strictly greater than its adjacent elements. Outside array boundaries are considered negative infinity.

```text
Input: [1,2,3,1]
Output: 2
```

### Approach

Observe the direction of the slope.

- Ascending slope means a peak exists toward the right.
- Descending slope means a peak exists at the midpoint or toward the left.

The problem guarantees adjacent elements are different.

### Java solution

```java
class Solution {
    public int findPeakElement(int[] nums) {

        int left = 0;
        int right = nums.length - 1;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] < nums[mid + 1]) {

                // Ascending slope
                left = mid + 1;

            } else {

                // Descending slope
                right = mid;
            }
        }

        return left;
    }
}
```

### Complexity

- Time — O(log n)
- Space — O(1)
