---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-find-minimum-in-rotated-sorted-array-lc-153-1df425d26d",
  "slug": "find-minimum-in-rotated-sorted-array-lc-153",
  "title": "Find Minimum in Rotated Sorted Array — LC 153",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 153,
  "sourceStartLine": 7338,
  "sourceEndLine": 7363,
  "sourceHeading": "Find Minimum in Rotated Sorted Array — LC 153"
}
---
### 5.7 Find Minimum in Rotated Sorted Array — LC 153

Compare the middle element with the rightmost element.

```java
public int findMin(int[] nums) {

    int l = 0;
    int r = nums.length - 1;

    while (l < r) {

        int m = l + (r - l) / 2;

        if (nums[m] > nums[r]) {

            l = m + 1;

        } else {

            r = m;
        }
    }

    return nums[l];
}
```

Under the distinct-element problem constraints, if middle is greater than the rightmost element, the minimum lies to its right.

Time: O(log n). Space: O(1).
