---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-reverse-pairs-lc-493-266aaf723b",
  "slug": "reverse-pairs-lc-493",
  "title": "Reverse Pairs — LC 493",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Hard",
  "leetcode": 493,
  "difficulty": "hard",
  "sourceStartLine": 5938,
  "sourceEndLine": 5986,
  "sourceHeading": "Reverse Pairs — LC 493"
}
---
### 2.26 Reverse Pairs — LC 493

A reverse pair satisfies nums[i] &gt; 2L * nums[j], with i preceding j.

Use merge sort, counting reverse pairs across the sorted halves before merging.

```java
public int reversePairs(int[] nums) {

    return count(nums, new int[nums.length],
                 0, nums.length - 1);
}

private int count(int[] a, int[] temp, int l, int r) {

    if (l >= r) return 0;

    int m = l + (r - l) / 2;

    int ans = count(a, temp, l, m)
            + count(a, temp, m + 1, r);

    int j = m + 1;

    for (int i = l; i <= m; i++) {

        while (j <= r && a[i] > 2L * a[j]) {

            j++;
        }

        ans += j - (m + 1);
    }

    int i = l, k = l;
    j = m + 1;

    while (i <= m && j <= r) {

        temp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    }

    while (i <= m) temp[k++] = a[i++];
    while (j <= r) temp[k++] = a[j++];

    for (i = l; i <= r; i++) a[i] = temp[i];

    return ans;
}
```

Use 2L rather than 2 to prevent overflow during the comparison.

Time: O(n log n). Space: O(n).
