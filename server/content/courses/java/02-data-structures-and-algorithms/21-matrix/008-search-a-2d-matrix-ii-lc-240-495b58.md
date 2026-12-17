---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-search-a-2d-matrix-ii-lc-240-495b58ac08",
  "slug": "search-a-2d-matrix-ii-lc-240",
  "title": "Search a 2D Matrix II — LC 240",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 240,
  "sourceStartLine": 16706,
  "sourceEndLine": 16723,
  "sourceHeading": "Search a 2D Matrix II — LC 240"
}
---
### 21.8 Search a 2D Matrix II — LC 240

Rows and columns are sorted independently. Start at the top-right corner.

```java
public boolean searchMatrix(int[][] a, int target) {

    int r = 0, c = a[0].length-1;

    while (r < a.length && c >= 0) {

        if (a[r][c] == target) return true;

        if (a[r][c] > target) c--;

        else r++;
    }

    return false;
}
```

Time: O(m+n). Space: O(1).
