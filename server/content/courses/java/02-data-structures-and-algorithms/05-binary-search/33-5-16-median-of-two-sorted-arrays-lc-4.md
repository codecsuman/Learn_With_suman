---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-16-median-of-two-sorted-arrays-lc-4",
  "slug": "5-16-median-of-two-sorted-arrays-lc-4",
  "title": "5.16 Median of Two Sorted Arrays — LC 4",
  "order": 33,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "advanced"
}
---
## 5.16 Median of Two Sorted Arrays — LC 4

**Difficulty:** Hard

[Practice on LeetCode](https://leetcode.com/problems/median-of-two-sorted-arrays/)

### Problem statement

Find the median of two sorted arrays efficiently.

```text
Input: nums1 = [1,3]
       nums2 = [2]

Output: 2.0
```

```text
Input: nums1 = [1,2]
       nums2 = [3,4]

Output: 2.5
```

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Merge and find median | O(m+n) | O(m+n) |
| Two pointers until middle | O(m+n) | O(1) |
| Binary Search partition | O(log(min(m,n)+1)) | O(1) |

### Optimal approach

Perform Binary Search on the smaller array and divide both arrays into left and right partitions.

A valid partition satisfies

\[
left1 \leq right2
\]

\[
left2 \leq right1
\]

### Java solution

```java
class Solution {

    public double findMedianSortedArrays(
            int[] nums1, int[] nums2) {

        // Always search the smaller array
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }

        int m = nums1.length;
        int n = nums2.length;

        int low = 0;
        int high = m;

        while (low <= high) {

            int cut1 = low + (high - low) / 2;
            int cut2 = (m + n + 1) / 2 - cut1;

            int left1 = cut1 == 0
                    ? Integer.MIN_VALUE
                    : nums1[cut1 - 1];

            int right1 = cut1 == m
                    ? Integer.MAX_VALUE
                    : nums1[cut1];

            int left2 = cut2 == 0
                    ? Integer.MIN_VALUE
                    : nums2[cut2 - 1];

            int right2 = cut2 == n
                    ? Integer.MAX_VALUE
                    : nums2[cut2];

            // Valid partition
            if (left1 <= right2 && left2 <= right1) {

                // Even number of elements
                if ((m + n) % 2 == 0) {

                    return ((long) Math.max(left1, left2)
                            + Math.min(right1, right2)) / 2.0;
                }

                // Odd number of elements
                return Math.max(left1, left2);

            } else if (left1 > right2) {

                high = cut1 - 1;

            } else {

                low = cut1 + 1;
            }
        }

        throw new IllegalArgumentException();
    }
}
```

### Dry run

```text
nums1 = [1,3]
nums2 = [2,4]
```

| Variable | Value |
|---|---:|
| cut1 | 1 |
| cut2 | 1 |
| left1 | 1 |
| right1 | 3 |
| left2 | 2 |
| right2 | 4 |

Both partition conditions are satisfied.

\[
Median=\frac{\max(1,2)+\min(3,4)}{2}
\]

\[
Median=\frac{2+3}{2}=2.5
\]

### Complexity

- Time — O(log(min(m,n)+1))
- Space — O(1)
