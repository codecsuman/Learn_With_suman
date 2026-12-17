---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-2d-prefix-sum-988e3e34e7",
  "slug": "2d-prefix-sum",
  "title": "2D prefix sum",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 9837,
  "sourceEndLine": 9906,
  "sourceHeading": "2D Prefix Sum"
}
---
### 9.9 2D Prefix Sum

2D prefix sum allows efficient rectangular range queries inside a matrix.
Construction formula

```text
\[
P[i+1][j+1]=A[i][j]+P[i][j+1]
\]
```


```text
\[
+P[i+1][j]-P[i][j]
\]
```

The overlap must be subtracted because it is counted twice.
Java implementation

```java
class NumMatrix {

    private final long[][] prefix;

    public NumMatrix(int[][] matrix) {

        int rows = matrix.length;

        int cols = rows == 0 ? 0 : matrix[0].length;

        prefix = new long[rows + 1][cols + 1];

        for (int i = 0; i < rows; i++) {

            for (int j = 0; j < cols; j++) {

                prefix[i + 1][j + 1] =
                    matrix[i][j]
                    + prefix[i][j + 1]
                    + prefix[i + 1][j]
                    - prefix[i][j];
            }
        }
    }

    public int sumRegion(int r1, int c1,
                         int r2, int c2) {

        return (int) (
            prefix[r2 + 1][c2 + 1]
            - prefix[r1][c2 + 1]
            - prefix[r2 + 1][c1]
            + prefix[r1][c1]
        );
    }
}
```

The int return matches LC 304&#x27;s bounded result constraints. For larger general-purpose sums, use a long return type.
Interactive rectangle query
2D range sum
1
2
3
4
5
6
7
8
9
Start row1
End row2
Start column1
End column2
Selected region sum
28
Preprocessing: O(rows × columns).

Each rectangular query: O(1).

Space: O(rows × columns).
