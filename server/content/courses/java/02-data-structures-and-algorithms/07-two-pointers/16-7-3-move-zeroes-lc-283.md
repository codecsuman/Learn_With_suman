---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-3-move-zeroes-lc-283",
  "slug": "7-3-move-zeroes-lc-283",
  "title": "7.3 Move Zeroes — LC 283",
  "order": 16,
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
## 7.3 Move Zeroes — LC 283

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/move-zeroes/)

### Problem statement

Move all zeroes to the end of an array while maintaining the relative order of non-zero elements.

```text
Input: [0,1,0,3,12]
Output: [1,3,12,0,0]
```

### Approach

- `slow` represents the next position for a non-zero element.
- `fast` traverses the array.

### Java solution

```java
class Solution {

    public void moveZeroes(int[] nums) {

        int slow = 0;

        for (int fast = 0; fast < nums.length; fast++) {

            if (nums[fast] != 0) {

                // Swap current number into position
                int temp = nums[slow];

                nums[slow] = nums[fast];

                nums[fast] = temp;

                slow++;
            }
        }
    }
}
```

### Dry run

| Fast | Slow after step | Array |
|---:|---:|---|
| 0 | 0 | [0,1,0,3,12] |
| 1 | 1 | [1,0,0,3,12] |
| 2 | 1 | [1,0,0,3,12] |
| 3 | 2 | [1,3,0,0,12] |
| 4 | 3 | [1,3,12,0,0] |

### Complexity

- Time — O(n)
- Space — O(1)
