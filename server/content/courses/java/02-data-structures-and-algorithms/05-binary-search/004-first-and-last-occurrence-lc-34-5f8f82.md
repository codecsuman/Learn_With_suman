---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-first-and-last-occurrence-lc-34-5f8f82fef5",
  "slug": "first-and-last-occurrence-lc-34",
  "title": "First and last occurrence — LC 34",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 34,
  "sourceStartLine": 7232,
  "sourceEndLine": 7252,
  "sourceHeading": "First and Last Occurrence — LC 34"
}
---
### 5.4 First and Last Occurrence — LC 34

Reuse lowerBound and upperBound.

```java
public int[] searchRange(int[] nums, int target) {

    int first = lowerBound(nums, target);

    if (first == nums.length ||
        nums[first] != target) {

        return new int[]{-1, -1};
    }

    int last = upperBound(nums, target) - 1;

    return new int[]{first, last};
}
```

Input: [5,7,7,8,8,10], target = 8.

Output: [3,4].

Time: O(log n). Space: O(1).
