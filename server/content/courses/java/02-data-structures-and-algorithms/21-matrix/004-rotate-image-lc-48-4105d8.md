---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-rotate-image-lc-48-4105d8c908",
  "slug": "rotate-image-lc-48",
  "title": "Rotate Image — LC 48",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 48,
  "sourceStartLine": 16557,
  "sourceEndLine": 16598,
  "sourceHeading": "Rotate Image — LC 48"
}
---
### 21.4 Rotate Image — LC 48

Rotate a square matrix 90 degrees clockwise.

Approach: transpose, then reverse each row.

```java
public void rotate(int[][] a) {

    int n = a.length;

    for (int i = 0; i < n; i++) {

        for (int j = i + 1; j < n; j++) {

            int temp = a[i][j];
            a[i][j] = a[j][i];
            a[j][i] = temp;
        }
    }

    for (int[] row : a) {

        int l = 0, r = n-1;

        while (l < r) {

            int temp = row[l];
            row[l++] = row[r];
            row[r--] = temp;
        }
    }
}
```

Original
1
2
3
4
5
6
7
8
9
ResetTranspose
Time: O(n²). Space: O(1).
