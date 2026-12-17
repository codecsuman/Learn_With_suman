---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-search-a-2d-matrix-lc-74-2fc17abcef",
  "slug": "search-a-2d-matrix-lc-74",
  "title": "Search a 2D Matrix — LC 74",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 74,
  "sourceStartLine": 16682,
  "sourceEndLine": 16705,
  "sourceHeading": "Search a 2D Matrix — LC 74"
}
---
### 21.7 Search a 2D Matrix — LC 74

When each row is sorted and begins after the previous row&#x27;s maximum, treat the matrix as a flattened sorted array.

```java
public boolean searchMatrix(int[][] matrix, int target) {

    int m = matrix.length, n = matrix[0].length;

    int l = 0, r = m*n-1;

    while (l <= r) {

        int mid = l + (r-l)/2;

        int value = matrix[mid/n][mid%n];

        if (value == target) return true;

        if (value < target) l = mid+1;

        else r = mid-1;
    }

    return false;
}
```

Time: O(log(mn)). Space: O(1).
