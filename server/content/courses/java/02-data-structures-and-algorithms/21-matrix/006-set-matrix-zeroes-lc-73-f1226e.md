---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-set-matrix-zeroes-lc-73-f1226e95a1",
  "slug": "set-matrix-zeroes-lc-73",
  "title": "Set Matrix Zeroes — LC 73",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 73,
  "sourceStartLine": 16641,
  "sourceEndLine": 16681,
  "sourceHeading": "Set Matrix Zeroes — LC 73"
}
---
### 21.6 Set Matrix Zeroes — LC 73

Use the first row and first column as markers to avoid additional arrays.

```java
public void setZeroes(int[][] a) {

    int m = a.length, n = a[0].length;

    boolean firstRow = false;
    boolean firstCol = false;

    for (int i = 0; i < m; i++) {

        for (int j = 0; j < n; j++) {

            if (a[i][j] == 0) {

                if (i == 0) firstRow = true;

                if (j == 0) firstCol = true;

                a[i][0] = 0;
                a[0][j] = 0;
            }
        }
    }

    for (int i = 1; i < m; i++) {

        for (int j = 1; j < n; j++) {

            if (a[i][0] == 0 || a[0][j] == 0)
                a[i][j] = 0;
        }
    }

    if (firstRow)
        Arrays.fill(a[0], 0);

    if (firstCol)
        for (int[] row : a) row[0] = 0;
}
```

Time: O(mn). Space: O(1).
