---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-remove-duplicates-from-sorted-array-lc-26-8847d58ef3",
  "slug": "remove-duplicates-from-sorted-array-lc-26",
  "title": "Remove Duplicates from Sorted Array — LC 26",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 26,
  "difficulty": "easy",
  "sourceStartLine": 5300,
  "sourceEndLine": 5326,
  "sourceHeading": "Remove Duplicates from Sorted Array — LC 26"
}
---
### 2.6 Remove Duplicates from Sorted Array — LC 26

Approach: Two pointers. One pointer identifies the next position for a unique element.

```java
public int removeDuplicates(int[] nums) {

    if (nums.length == 0) {
        return 0;
    }

    int k = 1;

    for (int i = 1; i < nums.length; i++) {

        if (nums[i] != nums[k - 1]) {

            nums[k] = nums[i];

            k++;
        }
    }

    return k;
}
```


### Example:

Input:  [1, 1, 2, 2, 3]
Output: k = 3
First k positions: [1, 2, 3]
Time: O(n). Space: O(1).
