# MODULE 21 — Matrix

## 21.1 Matrix Traversal

```java
int[][] matrix = {

    {1, 2, 3},

    {4, 5, 6},

    {7, 8, 9}
};
```

### Row-wise traversal

```java
for (int i = 0; i < matrix.length; i++) {

    for (int j = 0; j < matrix[i].length; j++) {

        System.out.print(matrix[i][j] + " ");
    }
}
```

### Column-wise traversal

```java
for (int j = 0; j < matrix[0].length; j++) {

    for (int i = 0; i < matrix.length; i++) {

        System.out.print(matrix[i][j] + " ");
    }
}
```

Time O(rows × columns).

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

---

## 21.3 Transpose Matrix — LC 867

Convert rows into columns.

```java
public int[][] transpose(int[][] matrix) {

    int rows = matrix.length;

    int cols = matrix[0].length;

    int[][] result = new int[cols][rows];

    for (int i = 0; i < rows; i++) {

        for (int j = 0; j < cols; j++) {

            result[j][i] = matrix[i][j];
        }
    }

    return result;
}
```

---

## 21.4 Rotate Image — LC 48

Rotate a square matrix 90 degrees clockwise.

### Approach

1. Transpose the matrix.
2. Reverse every row.

```java
public void rotate(int[][] matrix) {

    int n = matrix.length;

    // Transpose
    for (int i = 0; i < n; i++) {

        for (int j = i + 1; j < n; j++) {

            int temp = matrix[i][j];

            matrix[i][j] = matrix[j][i];

            matrix[j][i] = temp;
        }
    }

    // Reverse each row
    for (int[] row : matrix) {

        int left = 0;

        int right = n - 1;

        while (left < right) {

            int temp = row[left];

            row[left] = row[right];

            row[right] = temp;

            left++;
            right--;
        }
    }
}
```

Time O(n²), space O(1).

---

## 21.5 Matrix Practice Problems

| Problem | Approach | Time |
|---|---|---|
| LC 54 — Spiral Matrix | Maintain top, bottom, left and right boundaries | O(mn) |
| LC 73 — Set Matrix Zeroes | Use first row and column as markers | O(mn) |
| LC 74 — Search a 2D Matrix | Binary search on flattened indices | O(log(mn)) |
| LC 240 — Search a 2D Matrix II | Start from top-right or bottom-left | O(m+n) |
| LC 289 — Game of Life | Encode old and new states separately | O(mn) |
| LC 85 — Maximal Rectangle | Convert each row into histogram heights | O(mn) |

### Important difference between LC 74 and LC 240

- LC 74 provides globally ordered rows that support flattened binary search.
- LC 240 sorts each row and column independently. Use staircase search.
