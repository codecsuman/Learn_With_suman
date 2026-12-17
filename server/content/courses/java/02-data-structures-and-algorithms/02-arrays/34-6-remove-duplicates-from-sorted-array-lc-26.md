---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-6-remove-duplicates-from-sorted-array-lc-26",
  "slug": "6-remove-duplicates-from-sorted-array-lc-26",
  "title": "6. Remove Duplicates from Sorted Array — LC 26",
  "order": 34,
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
## 6. Remove Duplicates from Sorted Array — LC 26

[Practice on LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

```text
Input: [1, 1, 2, 2, 3]

Output: 3
Valid prefix: [1, 2, 3]
```

### Approach

Use one pointer to read elements and another to track the next position for a unique element.

```java
public int removeDuplicates(int[] nums) {

    if (nums.length == 0) {
        return 0;
    }

    int write = 1;

    for (int read = 1; read < nums.length; read++) {

        if (nums[read] != nums[write - 1]) {

            nums[write] = nums[read];

            write++;
        }
    }

    return write;
}
```

The array is sorted, so equal elements appear together. Comparing with the last stored unique element is sufficient.

**Time:** O(n)

**Space:** O(1)
