---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-search-in-rotated-sorted-array-lc-33-0494aab58f",
  "slug": "search-in-rotated-sorted-array-lc-33",
  "title": "Search in Rotated Sorted Array — LC 33",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 33,
  "sourceStartLine": 7289,
  "sourceEndLine": 7337,
  "sourceHeading": "Search in Rotated Sorted Array — LC 33"
}
---
### 5.6 Search in Rotated Sorted Array — LC 33

At least one half of the current search range is sorted when the original array contains distinct elements.

```java
public int search(int[] nums, int target) {

    int l = 0;
    int r = nums.length - 1;

    while (l <= r) {

        int m = l + (r - l) / 2;

        if (nums[m] == target) {

            return m;
        }

        if (nums[l] <= nums[m]) {

            // Left side is sorted
            if (nums[l] <= target &&
                target < nums[m]) {

                r = m - 1;

            } else {

                l = m + 1;
            }

        } else {

            // Right side is sorted
            if (nums[m] < target &&
                target <= nums[r]) {

                l = m + 1;

            } else {

                r = m - 1;
            }
        }
    }

    return -1;
}
```

Example: [4,5,6,7,0,1,2], target = 0.
The left portion is sorted, but the target lies outside its value range. Search the right portion.
Time: O(log n). Space: O(1).
