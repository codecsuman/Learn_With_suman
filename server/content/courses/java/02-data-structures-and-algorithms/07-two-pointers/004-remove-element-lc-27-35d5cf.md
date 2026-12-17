---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-remove-element-lc-27-35d5cf0e70",
  "slug": "remove-element-lc-27",
  "title": "Remove Element — LC 27",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 27,
  "sourceStartLine": 8643,
  "sourceEndLine": 8665,
  "sourceHeading": "Remove Element — LC 27"
}
---
### 7.5 Remove Element — LC 27

Remove all occurrences of a specified value in-place and return the number of remaining elements.

```java
public int removeElement(int[] nums, int val) {

    int k = 0;

    for (int i = 0; i < nums.length; i++) {

        if (nums[i] != val) {

            nums[k] = nums[i];

            k++;
        }
    }

    return k;
}
```

Input: [3,2,2,3], val = 3.

Output: k = 2, first two positions [2,2].

Time: O(n). Space: O(1).
