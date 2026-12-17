---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-rotate-array-lc-189-cdb6b482d5",
  "slug": "rotate-array-lc-189",
  "title": "Rotate Array — LC 189",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 189,
  "difficulty": "medium",
  "sourceStartLine": 5474,
  "sourceEndLine": 5502,
  "sourceHeading": "Rotate Array — LC 189"
}
---
### 2.14 Rotate Array — LC 189

Approach: Three reversals.

```java
public void rotate(int[] nums, int k) {

    int n = nums.length;

    if (n == 0) return;

    k %= n;

    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
}

private void reverse(int[] nums, int l, int r) {

    while (l < r) {

        int temp = nums[l];
        nums[l++] = nums[r];
        nums[r--] = temp;
    }
}
```

Input [1,2,3,4,5,6,7], k = 3.
Reverse all:      [7,6,5,4,3,2,1]
Reverse first 3:  [5,6,7,4,3,2,1]
Reverse rest:     [5,6,7,1,2,3,4]
Time: O(n). Space: O(1).
