---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-3-search-insert-position-lc-35",
  "slug": "5-3-search-insert-position-lc-35",
  "title": "5.3 Search Insert Position — LC 35",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "beginner"
}
---
## 5.3 Search Insert Position — LC 35

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/search-insert-position/)

### Problem statement

Return the target's index if it exists. Otherwise, return the position where it should be inserted to maintain sorted order.

```text
Input: nums = [1,3,5,6], target = 2
Output: 1
```

### Approach

Find the first element that is greater than or equal to the target.

### Java solution

```java
class Solution {
    public int searchInsert(int[] nums, int target) {

        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        // First valid insertion position
        return left;
    }
}
```

### Dry run

```text
nums = [1,3,5,6]
target = 2
```

| Left | Right | Mid | Value | Action |
|---:|---:|---:|---:|---|
| 0 | 3 | 1 | 3 | right = 0 |
| 0 | 0 | 0 | 1 | left = 1 |

The loop terminates because `left > right`.

**Output:** `1`

### Complexity

- Time — O(log n)
- Space — O(1)
