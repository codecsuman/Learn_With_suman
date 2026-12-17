---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-matrix-multiplication-9bbc36f63f",
  "slug": "matrix-multiplication",
  "title": "Matrix multiplication",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 16513,
  "sourceEndLine": 16539,
  "sourceHeading": "Matrix Multiplication"
}
---
### 21.2 Matrix Multiplication

If A is m×n and B is n×p, their product is m×p.

```java
static long[][] multiply(int[][] a, int[][] b) {

    int m = a.length;
    int n = a[0].length;
    int p = b[0].length;

    if (n != b.length)
        throw new IllegalArgumentException();

    long[][] ans = new long[m][p];

    for (int i = 0; i < m; i++) {

        for (int k = 0; k < n; k++) {

            for (int j = 0; j < p; j++) {

                ans[i][j] += (long)a[i][k] * b[k][j];
            }
        }
    }

    return ans;
}
```

Time: O(mnp). Output space: O(mp).
