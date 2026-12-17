---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-fenwick-tree-binary-indexed-tree-d4f37bd10c",
  "slug": "fenwick-tree-binary-indexed-tree",
  "title": "Fenwick tree (Binary Indexed Tree)",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17228,
  "sourceEndLine": 17299,
  "sourceHeading": "Fenwick Tree — Binary Indexed Tree"
}
---
### 23.3 Fenwick Tree — Binary Indexed Tree

A Fenwick tree supports point updates and prefix-sum queries efficiently with relatively little code.
Main bitwise operation
i &amp; -i
This isolates the lowest set bit and identifies the size of the interval managed by a Fenwick tree position.

```java
class FenwickTree {

    private long[] bit;

    private int n;

    FenwickTree(int n) {

        this.n = n;

        bit = new long[n+1];
    }

    // Add value to zero-based index
    public void add(int index, long value) {

        for (int i = index+1; i <= n; i += i & -i) {

            bit[i] += value;
        }
    }

    // Sum from zero through index
    public long prefixSum(int index) {

        long sum = 0;

        for (int i = index+1; i > 0; i -= i & -i) {

            sum += bit[i];
        }

        return sum;
    }

    public long rangeSum(int l, int r) {

        return prefixSum(r) - prefixSum(l-1);
    }
}
```

Assumes valid zero-based update indices and valid query bounds.

Fenwick tree stores a one-based internal array, even though its public methods accept zero-based indices.
Interactive Fenwick tree simulation
Fenwick tree — prefix and update
Original array02
14
21
35
43
52
66
71
Fenwick tree internal storage (1-based)12
26
31
412
53
65
76
824
Index3
Value to add
Point updateReset
Prefix query visits internal positions: 4Prefix sum
12
Update: O(log n). Query: O(log n). Space: O(n).
