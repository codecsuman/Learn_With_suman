---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-8-find-minimum-in-rotated-sorted-array-lc-153",
  "slug": "5-8-find-minimum-in-rotated-sorted-array-lc-153",
  "title": "5.8 Find Minimum in Rotated Sorted Array — LC 153",
  "order": 24,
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
## 5.8 Find Minimum in Rotated Sorted Array — LC 153

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

### Example

```text
Input: [3,4,5,1,2]
Output: 1
```

### Approach

Compare the middle element with the rightmost element.

- If `nums[mid] > nums[right]`, the minimum exists after `mid`.
- Otherwise, the minimum exists at `mid` or before it.

### Java solution

```java
class Solution {
    public int findMin(int[] nums) {

        int left = 0;
        int right = nums.length - 1;

        while (left < right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] > nums[right]) {

                left = mid + 1;

            } else {

                // Mid itself could be the minimum
                right = mid;
            }
        }

        return nums[left];
    }
}
```

### Why use `right = mid`?

The middle element could itself be the minimum. Using `mid - 1` could eliminate the correct answer.

### Complexity

- Time — O(log n)
- Space — O(1)
