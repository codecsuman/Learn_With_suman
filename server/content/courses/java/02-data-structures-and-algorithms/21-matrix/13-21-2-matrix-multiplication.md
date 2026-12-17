---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-21-2-matrix-multiplication",
  "slug": "21-2-matrix-multiplication",
  "title": "21.2 Matrix Multiplication",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Matrix",
  "difficulty": "beginner"
}
---
## 21.2 Matrix Multiplication

If matrix A has dimensions `m × n` and matrix B has dimensions `n × p`, the result has dimensions `m × p`.

```java
static int[][] multiply(int[][] a, int[][] b) {

    int m = a.length;

    int n = a[0].length;

    int p = b[0].length;

    if (n != b.length) {

        throw new IllegalArgumentException();
    }

    int[][] result = new int[m][p];

    for (int i = 0; i < m; i++) {

        for (int j = 0; j < p; j++) {

            for (int k = 0; k < n; k++) {

                result[i][j] += a[i][k] * b[k][j];
            }
        }
    }

    return result;
}
```

Assumes non-empty rectangular matrices and results fitting within `int`.

Time O(mnp).
