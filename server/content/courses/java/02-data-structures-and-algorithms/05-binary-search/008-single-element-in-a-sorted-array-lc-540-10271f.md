---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-single-element-in-a-sorted-array-lc-540-10271f30dc",
  "slug": "single-element-in-a-sorted-array-lc-540",
  "title": "Single Element in a Sorted Array — LC 540",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 540,
  "sourceStartLine": 7364,
  "sourceEndLine": 7398,
  "sourceHeading": "Single Element in a Sorted Array — LC 540"
}
---
### 5.8 Single Element in a Sorted Array — LC 540

Every element appears twice except one.

Before the single element, pairs start at even indices. After it, pairs start at odd indices.

```java
public int singleNonDuplicate(int[] nums) {

    int l = 0;
    int r = nums.length - 1;

    while (l < r) {

        int m = l + (r - l) / 2;

        if (m % 2 == 1) {

            m--;
        }

        if (nums[m] == nums[m + 1]) {

            l = m + 2;

        } else {

            r = m;
        }
    }

    return nums[l];
}
```

Input: [1,1,2,3,3,4,4,8,8]

Output: 2.

Time: O(log n). Space: O(1).
