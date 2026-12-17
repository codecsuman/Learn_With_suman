---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-11-merge-sorted-array-lc-88",
  "slug": "11-merge-sorted-array-lc-88",
  "title": "11. Merge Sorted Array — LC 88",
  "order": 39,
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
## 11. Merge Sorted Array — LC 88

[Practice on LeetCode](https://leetcode.com/problems/merge-sorted-array/)

```text
nums1 = [1,2,3,0,0,0]
m = 3

nums2 = [2,5,6]
n = 3

Output: [1,2,2,3,5,6]
```

### Approach — Three pointers

Start filling `nums1` from the end to avoid overwriting unread elements.

```java
public void merge(int[] nums1, int m,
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

**Time:** O(m + n)

**Space:** O(1)
