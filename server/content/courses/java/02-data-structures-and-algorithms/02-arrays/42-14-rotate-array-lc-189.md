---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-14-rotate-array-lc-189",
  "slug": "14-rotate-array-lc-189",
  "title": "14. Rotate Array — LC 189",
  "order": 42,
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
## 14. Rotate Array — LC 189

[Practice on LeetCode](https://leetcode.com/problems/rotate-array/)

```text
Input: [1,2,3,4,5,6,7]
k = 3

Output: [5,6,7,1,2,3,4]
```

### Optimal approach — Reversal algorithm

1. Reverse the complete array.
2. Reverse the first `k` elements.
3. Reverse the remaining elements.

```java
public void rotate(int[] nums, int k) {

    int n = nums.length;

    if (n == 0) return;

    k = k % n;

    reverseRange(nums, 0, n - 1);
    reverseRange(nums, 0, k - 1);
    reverseRange(nums, k, n - 1);
}

private void reverseRange(int[] nums, int left, int right) {

    while (left < right) {

        int temp = nums[left];

        nums[left++] = nums[right];

        nums[right--] = temp;
    }
}
```

### Dry run

| Operation | Array |
|---|---|
| Original | `[1,2,3,4,5,6,7]` |
| Reverse all | `[7,6,5,4,3,2,1]` |
| Reverse first 3 | `[5,6,7,4,3,2,1]` |
| Reverse remaining | `[5,6,7,1,2,3,4]` |

**Time:** O(n)

**Space:** O(1)
