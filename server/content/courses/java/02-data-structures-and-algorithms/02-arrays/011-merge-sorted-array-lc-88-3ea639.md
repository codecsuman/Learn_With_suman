---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-merge-sorted-array-lc-88-3ea639c2c7",
  "slug": "merge-sorted-array-lc-88",
  "title": "Merge Sorted Array — LC 88",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 88,
  "difficulty": "easy",
  "sourceStartLine": 5392,
  "sourceEndLine": 5418,
  "sourceHeading": "Merge Sorted Array — LC 88"
}
---
### 2.11 Merge Sorted Array — LC 88

Approach: Merge from the end to avoid overwriting unprocessed elements.
public void merge(int[] nums1, int m,

```java
                  int[] nums2, int n) {

    int i = m - 1;
    int j = n - 1;
    int k = m + n - 1;

    while (j >= 0) {

        if (i >= 0 && nums1[i] > nums2[j]) {

            nums1[k--] = nums1[i--];

        } else {

            nums1[k--] = nums2[j--];
        }
    }
}
```


### Input:

nums1 = [1,2,3,0,0,0]
nums2 = [2,5,6]
Output: [1,2,2,3,5,6]

Time: O(m+n). Space: O(1).
