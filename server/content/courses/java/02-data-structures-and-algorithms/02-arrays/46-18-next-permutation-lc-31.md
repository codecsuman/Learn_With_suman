---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-18-next-permutation-lc-31",
  "slug": "18-next-permutation-lc-31",
  "title": "18. Next Permutation — LC 31",
  "order": 46,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Medium",
  "difficulty": "medium"
}
---
## 18. Next Permutation — LC 31

[Practice on LeetCode](https://leetcode.com/problems/next-permutation/)

```text
Input: [1,2,3]
Output: [1,3,2]
```

### Approach

1. Find the first decreasing position while moving from right to left.
2. Find the rightmost number greater than the pivot.
3. Swap them.
4. Reverse the suffix.

```java
public void nextPermutation(int[] nums) {

    int i = nums.length - 2;

    // Find pivot
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;
    }

    if (i >= 0) {

        int j = nums.length - 1;

        // Find a slightly larger number
        while (nums[j] <= nums[i]) {
            j--;
        }

        int temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
    }

    // Reverse the suffix
    int left = i + 1;
    int right = nums.length - 1;

    while (left < right) {

        int temp = nums[left];
        nums[left++] = nums[right];
        nums[right--] = temp;
    }
}
```

Example:

```text
Original:       [1,3,5,4,2]
Pivot:          3
After swap:     [1,4,5,3,2]
After reversal: [1,4,2,3,5]
```

**Time:** O(n)

**Space:** O(1)
