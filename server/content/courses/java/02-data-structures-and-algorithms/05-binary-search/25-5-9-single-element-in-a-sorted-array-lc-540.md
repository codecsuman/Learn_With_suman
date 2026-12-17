---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-9-single-element-in-a-sorted-array-lc-540",
  "slug": "5-9-single-element-in-a-sorted-array-lc-540",
  "title": "5.9 Single Element in a Sorted Array — LC 540",
  "order": 25,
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
## 5.9 Single Element in a Sorted Array — LC 540

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/single-element-in-a-sorted-array/)

### Problem statement

Every element appears exactly twice except one element, which appears once.

```text
Input: [1,1,2,3,3,4,4,8,8]
Output: 2
```

### Key observation

Before the unique element, pairs start at even indices. After the unique element, pairs start at odd indices.

### Java solution

```java
class Solution {
    public int singleNonDuplicate(int[] nums) {

        int left = 0;
        int right = nums.length - 1;

        while (left < right) {

            int mid = left + (right - left) / 2;

            // Convert mid into an even index
            if (mid % 2 == 1) {
                mid--;
            }

            // Pair is correctly positioned
            if (nums[mid] == nums[mid + 1]) {

                left = mid + 2;

            } else {

                // Unique element is here or earlier
                right = mid;
            }
        }

        return nums[left];
    }
}
```

### Dry run

| Left | Right | Adjusted mid | Comparison | Action |
|---:|---:|---:|---|---|
| 0 | 8 | 4 | 3 != 4 | right = 4 |
| 0 | 4 | 2 | 2 != 3 | right = 2 |
| 0 | 2 | 0 | 1 == 1 | left = 2 |

**Output:** `2`

### Complexity

- Time — O(log n)
- Space — O(1)
