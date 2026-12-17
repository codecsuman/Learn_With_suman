---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-median-of-two-sorted-arrays-lc-4-f62c7e3762",
  "slug": "median-of-two-sorted-arrays-lc-4",
  "title": "Median of Two Sorted Arrays — LC 4",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 4,
  "sourceStartLine": 7715,
  "sourceEndLine": 7792,
  "sourceHeading": "Median of Two Sorted Arrays — LC 4"
}
---
### 5.15 Median of Two Sorted Arrays — LC 4

Hard — Binary Search Partition
The brute force approach merges both arrays and finds the median in O(n+m) time.

The optimal technique binary-searches a partition of the smaller array.


### A correct partition ensures:

- Every element on the left side is at most every element on the right side.
- Left and right partitions have appropriate sizes.
Example: A = [1,3,8], B = [2,7,10,11]Left half

A: 1, 3

B: 2, 7
max = 7
Right half

A: 8

B: 10, 11
min = 8
Total elements = 7, so the median is the largest value in the left half: 7.

```java
public double findMedianSortedArrays(int[] a, int[] b) {

    if (a.length > b.length) {

        return findMedianSortedArrays(b, a);
    }

    int n = a.length;
    int m = b.length;

    int l = 0;
    int r = n;

    while (l <= r) {

        int cut1 = l + (r - l) / 2;

        int cut2 = (n + m + 1) / 2 - cut1;

        int left1 = cut1 == 0
            ? Integer.MIN_VALUE : a[cut1 - 1];

        int right1 = cut1 == n
            ? Integer.MAX_VALUE : a[cut1];

        int left2 = cut2 == 0
            ? Integer.MIN_VALUE : b[cut2 - 1];

        int right2 = cut2 == m
            ? Integer.MAX_VALUE : b[cut2];

        if (left1 <= right2 && left2 <= right1) {

            if ((n + m) % 2 == 0) {

                return ((double) Math.max(left1, left2)
                    + Math.min(right1, right2)) / 2;
            }

            return Math.max(left1, left2);

        } else if (left1 > right2) {

            r = cut1 - 1;

        } else {

            l = cut1 + 1;
        }
    }

    throw new IllegalArgumentException("Invalid input");
}
```

Time: O(log(min(n,m)+1)). Space: O(1).

The algorithm assumes sorted arrays with at least one total element.
