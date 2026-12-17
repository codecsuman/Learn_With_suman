---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-5-remove-element-lc-27",
  "slug": "7-5-remove-element-lc-27",
  "title": "7.5 Remove Element — LC 27",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Two Pointers",
  "difficulty": "beginner"
}
---
## 7.5 Remove Element — LC 27

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/remove-element/)

### Problem statement

Remove every occurrence of a given value in place and return the number of remaining elements.

```text
Input: nums = [3,2,2,3], val = 3
Output: 2

Valid prefix = [2,2]
```

### Java solution

```java
class Solution {

    public int removeElement(int[] nums, int val) {

        int slow = 0;

        for (int fast = 0; fast < nums.length; fast++) {

            // Keep only required elements
            if (nums[fast] != val) {

                nums[slow] = nums[fast];

                slow++;
            }
        }

        return slow;
    }
}
```

### Dry run

| Fast | Value | Slow after step | Valid prefix |
|---:|---:|---:|---|
| 0 | 3 | 0 | [] |
| 1 | 2 | 1 | [2] |
| 2 | 2 | 2 | [2,2] |
| 3 | 3 | 2 | [2,2] |

The remaining positions beyond the returned length can contain any values.

### Complexity

- Time — O(n)
- Space — O(1)
