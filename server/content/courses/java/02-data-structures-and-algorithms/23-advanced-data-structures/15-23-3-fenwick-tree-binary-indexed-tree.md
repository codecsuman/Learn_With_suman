---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-3-fenwick-tree-binary-indexed-tree",
  "slug": "23-3-fenwick-tree-binary-indexed-tree",
  "title": "23.3 Fenwick Tree — Binary Indexed Tree",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Data Structures",
  "difficulty": "advanced"
}
---
## 23.3 Fenwick Tree — Binary Indexed Tree

A Fenwick Tree efficiently supports prefix sums and point updates.

### Important formula

```java
int lowbit = i & -i;
```

### Java implementation

```java
class FenwickTree {

    private final long[] tree;

    FenwickTree(int n) {

        tree = new long[n + 1];
    }

    // Add delta to a one-based index
    public void update(int index, long delta) {

        if (index <= 0 || index >= tree.length) {

            throw new IndexOutOfBoundsException();
        }

        while (index < tree.length) {

            tree[index] += delta;

            index += index & -index;
        }
    }

    // Sum of indices 1 through index
    public long prefixSum(int index) {

        long sum = 0;

        while (index > 0) {

            sum += tree[index];

            index -= index & -index;
        }

        return sum;
    }

    public long rangeSum(int left, int right) {

        return prefixSum(right)
             - prefixSum(left - 1);
    }
}
```

### Complexity

| Operation | Complexity |
|---|---|
| Point addition | O(log n) |
| Prefix sum | O(log n) |
| Range sum | O(log n) |
| Space | O(n) |
