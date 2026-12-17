---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-7-move-zeroes-lc-283",
  "slug": "7-move-zeroes-lc-283",
  "title": "7. Move Zeroes — LC 283",
  "order": 35,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Easy",
  "difficulty": "easy"
}
---
## 7. Move Zeroes — LC 283

[Practice on LeetCode](https://leetcode.com/problems/move-zeroes/)

```text
Input: [0, 1, 0, 3, 12]
Output: [1, 3, 12, 0, 0]
```

### Approach

Move all nonzero elements to the beginning while preserving their original order. Fill the remaining positions with zeroes.

```java
public void moveZeroes(int[] nums) {

    int index = 0;

    // Collect nonzero elements
    for (int num : nums) {

        if (num != 0) {
            nums[index++] = num;
        }
    }

    // Fill remaining positions
    while (index < nums.length) {
        nums[index++] = 0;
    }
}
```

### Dry run

| Current number | Valid nonzero prefix |
|---:|---|
| 0 | `[]` |
| 1 | `[1]` |
| 0 | `[1]` |
| 3 | `[1,3]` |
| 12 | `[1,3,12]` |

Final array is `[1,3,12,0,0]`.

**Time:** O(n)

**Space:** O(1)
