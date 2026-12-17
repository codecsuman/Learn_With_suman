---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-search-insert-position-lc-35-2486ed6f06",
  "slug": "search-insert-position-lc-35",
  "title": "Search Insert Position — LC 35",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 35,
  "sourceStartLine": 7142,
  "sourceEndLine": 7169,
  "sourceHeading": "Search Insert Position — LC 35"
}
---
### 5.2 Search Insert Position — LC 35

Find the target index if present, otherwise the position where it should be inserted.

```java
public int searchInsert(int[] nums, int target) {

    int low = 0;
    int high = nums.length;

    while (low < high) {

        int mid = low + (high - low) / 2;

        if (nums[mid] < target) {

            low = mid + 1;

        } else {

            high = mid;
        }
    }

    return low;
}
```

Input: [1,3,5,6].
- Target 5 → index 2.
- Target 2 → index 1.
- Target 7 → index 4.
Time: O(log n). Space: O(1).
