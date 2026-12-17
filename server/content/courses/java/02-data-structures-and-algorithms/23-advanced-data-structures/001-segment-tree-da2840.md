---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-segment-tree-da28406938",
  "slug": "segment-tree",
  "title": "Segment tree",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17029,
  "sourceEndLine": 17131,
  "sourceHeading": "Segment Tree"
}
---
### 23.1 Segment Tree

A segment tree supports efficient range queries and point updates.


### For example:

Array = [2,4,1,5]
The segment tree stores the sum of different intervals.
Each node stores the sum of its interval. Internal nodes combine their children&#x27;s values.
Complete Java implementation: Range sum and point update

```java
class SegmentTree {

    private long[] tree;

    private int n;

    SegmentTree(int[] arr) {

        if (arr.length == 0)
            throw new IllegalArgumentException();

        n = arr.length;

        tree = new long[4*n];

        build(arr, 1, 0, n-1);
    }

    private void build(int[] arr, int node, int l, int r) {

        if (l == r) {

            tree[node] = arr[l];

            return;
        }

        int mid = l + (r-l)/2;

        build(arr, 2*node, l, mid);

        build(arr, 2*node+1, mid+1, r);

        tree[node] = tree[2*node] + tree[2*node+1];
    }

    public long query(int left, int right) {

        return query(1, 0, n-1, left, right);
    }

    private long query(int node, int l, int r,
                       int ql, int qr) {

        // No overlap
        if (r < ql || l > qr)
            return 0;

        // Complete overlap
        if (ql <= l && r <= qr)
            return tree[node];

        // Partial overlap
        int mid = l + (r-l)/2;

        return query(2*node, l, mid, ql, qr)
             + query(2*node+1, mid+1, r, ql, qr);
    }

    public void update(int index, int value) {

        update(1, 0, n-1, index, value);
    }

    private void update(int node, int l, int r,
                        int index, int value) {

        if (l == r) {

            tree[node] = value;

            return;
        }

        int mid = l + (r-l)/2;

        if (index <= mid)

            update(2*node, l, mid, index, value);

        else

            update(2*node+1, mid+1, r, index, value);

        tree[node] = tree[2*node] + tree[2*node+1];
    }
}
```

Assumes valid indices and inclusive query ranges.
Complexity

| Operation | Complexity |
| --- | --- |
| Construction | O(n) |
| Range query | O(log n) |
| Point update | O(log n) |
| Space | O(n) |

Segment trees can also store minimum, maximum, GCD and other associative aggregates by changing the combination operation and its identity value.
