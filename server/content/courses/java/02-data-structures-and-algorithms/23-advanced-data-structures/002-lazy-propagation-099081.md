---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-lazy-propagation-099081a756",
  "slug": "lazy-propagation",
  "title": "Lazy propagation",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17132,
  "sourceEndLine": 17227,
  "sourceHeading": "Lazy Propagation"
}
---
### 23.2 Lazy Propagation

Suppose a query asks us to add 5 to every element between indices 2 and 100.

Updating every element separately through a segment tree would be inefficient.

Lazy propagation records pending operations at an entire segment and pushes them to child segments only when needed.

```java
class LazySegmentTree {

    long[] tree;
    long[] lazy;

    int n;

    LazySegmentTree(int n) {

        if (n <= 0) throw new IllegalArgumentException();

        this.n = n;
        tree = new long[4*n];
        lazy = new long[4*n];
    }

    void apply(int node, int l, int r, long value) {

        tree[node] += value * (r-l+1);

        lazy[node] += value;
    }

    void push(int node, int l, int r) {

        if (lazy[node] == 0 || l == r)
            return;

        int mid = l + (r-l)/2;

        apply(2*node, l, mid, lazy[node]);

        apply(2*node+1, mid+1, r, lazy[node]);

        lazy[node] = 0;
    }

    void update(int node, int l, int r,
                int ql, int qr, long value) {

        if (r < ql || l > qr)
            return;

        if (ql <= l && r <= qr) {

            apply(node, l, r, value);

            return;
        }

        push(node, l, r);

        int mid = l + (r-l)/2;

        update(2*node, l, mid, ql, qr, value);

        update(2*node+1, mid+1, r, ql, qr, value);

        tree[node] = tree[2*node] + tree[2*node+1];
    }

    long query(int node, int l, int r, int ql, int qr) {

        if (r < ql || l > qr) return 0;

        if (ql <= l && r <= qr) return tree[node];

        push(node, l, r);

        int mid = l + (r-l)/2;

        return query(2*node, l, mid, ql, qr)
             + query(2*node+1, mid+1, r, ql, qr);
    }

    public void addRange(int l, int r, long value) {

        update(1, 0, n-1, l, r, value);
    }

    public long sumRange(int l, int r) {

        return query(1, 0, n-1, l, r);
    }
}
```

This implementation starts with an array of zeros.

Range addition: O(log n). Range sum query: O(log n). Space: O(n).
Key concept
When an update completely covers a node&#x27;s segment, do not immediately visit all descendants. Adjust the node&#x27;s aggregate and save the pending update in lazy[node].
