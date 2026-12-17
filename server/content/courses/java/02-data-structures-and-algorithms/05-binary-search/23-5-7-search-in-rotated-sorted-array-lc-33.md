---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-7-search-in-rotated-sorted-array-lc-33",
  "slug": "5-7-search-in-rotated-sorted-array-lc-33",
  "title": "5.7 Search in Rotated Sorted Array — LC 33",
  "order": 23,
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
## 5.7 Search in Rotated Sorted Array — LC 33

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/)

### Problem statement

Search for a target in a rotated sorted array containing distinct elements.

```text
Original = [0,1,2,4,5,6,7]
Rotated  = [4,5,6,7,0,1,2]

Target = 0
Output = 4
```

### Key observation

At least one half of the current search range is sorted.

### Approach

1. Calculate the middle index.
2. Identify the sorted half.
3. Check whether the target belongs to that half.
4. Eliminate the unnecessary half.

### Java solution

```java
class Solution {
    public int search(int[] nums, int target) {

        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {
                return mid;
            }

            // Left half is sorted
            if (nums[left] <= nums[mid]) {

                if (nums[left] <= target &&
                    target < nums[mid]) {

                    right = mid - 1;

                } else {
                    left = mid + 1;
                }

            } else {

                // Right half is sorted
                if (nums[mid] < target &&
                    target <= nums[right]) {

                    left = mid + 1;

                } else {
                    right = mid - 1;
                }
            }
        }

        return -1;
    }
}
```

### Dry run

```text
nums = [4,5,6,7,0,1,2]
target = 0
```

| Left | Right | Mid | Value | Action |
|---:|---:|---:|---:|---|
| 0 | 6 | 3 | 7 | Search right |
| 4 | 6 | 5 | 1 | Search left |
| 4 | 4 | 4 | 0 | Found |

### Complexity

- Time — O(log n)
- Space — O(1)
