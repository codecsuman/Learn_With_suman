---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-23-first-missing-positive-lc-41",
  "slug": "23-first-missing-positive-lc-41",
  "title": "23. First Missing Positive — LC 41",
  "order": 51,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hard",
  "difficulty": "hard"
}
---
## 23. First Missing Positive — LC 41

[Practice on LeetCode](https://leetcode.com/problems/first-missing-positive/)

```text
Input: [3,4,-1,1]
Output: 2
```

### Approach — Cyclic placement

For an array of length `n`, the first missing positive must be between `1` and `n + 1`.

Place each valid number `x` at index `x - 1`.

```java
public int firstMissingPositive(int[] nums) {

    int n = nums.length;

    for (int i = 0; i < n; i++) {

        while (nums[i] > 0 &&
               nums[i] <= n &&
               nums[i] != nums[nums[i] - 1]) {

            int correct = nums[i] - 1;

            int temp = nums[i];
            nums[i] = nums[correct];
            nums[correct] = temp;
        }
    }

    // Find the first incorrect position
    for (int i = 0; i < n; i++) {

        if (nums[i] != i + 1) {
            return i + 1;
        }
    }

    return n + 1;
}
```

### Dry run

| Operation | Array |
|---|---|
| Original | `[3,4,-1,1]` |
| Place 3 | `[-1,4,3,1]` |
| Place 4 | `[-1,1,3,4]` |
| Place 1 | `[1,-1,3,4]` |

Index 1 should contain 2. Therefore, the answer is 2.

**Time:** O(n)

**Space:** O(1)
