---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-sparse-table-54d26d91a3",
  "slug": "sparse-table",
  "title": "Sparse table",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17300,
  "sourceEndLine": 17356,
  "sourceHeading": "Sparse Table"
}
---
### 23.4 Sparse Table

A sparse table provides extremely fast queries on static arrays.


### For range minimum queries:


```java
class SparseTable {

    int[][] table;
    int[] log;

    SparseTable(int[] arr) {

        int n = arr.length;

        if (n == 0) throw new IllegalArgumentException();

        log = new int[n+1];

        for (int i = 2; i <= n; i++)

            log[i] = log[i/2] + 1;

        int levels = log[n]+1;

        table = new int[levels][n];

        table[0] = arr.clone();

        for (int k = 1; k < levels; k++) {

            for (int i = 0; i+(1<<k) <= n; i++) {

                table[k][i] = Math.min(
                    table[k-1][i],
                    table[k-1][i+(1<<(k-1))]
                );
            }
        }
    }

    int query(int l, int r) {

        int k = log[r-l+1];

        return Math.min(
            table[k][l],
            table[k][r-(1<<k)+1]
        );
    }
}
```

The O(1) query combines two possibly overlapping blocks. That is safe for minimum, maximum and GCD because duplicate coverage does not change the result.

It is not generally suitable for sums using the same overlapping-block formula.

| Operation | Complexity |
| --- | --- |
| Preprocessing | O(n log n) |
| Range minimum query | O(1) |
| Space | O(n log n) |
| Arbitrary updates | Not efficiently supported by ordinary sparse table |
