---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-1-segment-tree",
  "slug": "23-1-segment-tree",
  "title": "23.1 Segment Tree",
  "order": 13,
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
## 23.1 Segment Tree

A segment tree supports efficient range queries and updates.

### Applications

- Range sum
- Range minimum
- Range maximum
- Range GCD
- Dynamic array queries

Consider:

```text
Array = [2,4,1,5]
```

```mermaid
flowchart TD
    A["0–3 | Sum 12"] --> B["0–1 | Sum 6"]
    A --> C["2–3 | Sum 6"]
    B --> D["0 | 2"]
    B --> E["1 | 4"]
    C --> F["2 | 1"]
    C --> G["3 | 5"]
```

### Java implementation

```java
class SegmentTree {

    private final long[] tree;

    private final int n;

    SegmentTree(int[] nums) {

        n = nums.length;

        if (n == 0) {
            throw new IllegalArgumentException();
        }

        tree = new long[4 * n];

        build(nums, 1, 0, n - 1);
    }

    private void build(
        int[] nums,
        int node,
        int start,
        int end
    ) {

        if (start == end) {

            tree[node] = nums[start];

            return;
        }

        int mid = start + (end - start) / 2;

        build(nums, node * 2, start, mid);

        build(nums, node * 2 + 1, mid + 1, end);

        tree[node] =
            tree[node * 2] + tree[node * 2 + 1];
    }

    public long query(int left, int right) {

        return query(1, 0, n - 1, left, right);
    }

    private long query(
        int node,
        int start,
        int end,
        int left,
        int right
    ) {

        // No overlap
        if (right < start || end < left) {

            return 0;
        }

        // Complete overlap
        if (left <= start && end <= right) {

            return tree[node];
        }

        // Partial overlap
        int mid = start + (end - start) / 2;

        return query(
            node * 2, start, mid, left, right
        ) + query(
            node * 2 + 1, mid + 1, end, left, right
        );
    }

    public void update(int index, int value) {

        if (index < 0 || index >= n) {

            throw new IndexOutOfBoundsException();
        }

        update(1, 0, n - 1, index, value);
    }

    private void update(
        int node,
        int start,
        int end,
        int index,
        int value
    ) {

        if (start == end) {

            tree[node] = value;

            return;
        }

        int mid = start + (end - start) / 2;

        if (index <= mid) {

            update(
                node * 2, start, mid, index, value
            );

        } else {

            update(
                node * 2 + 1, mid + 1, end, index, value
            );
        }

        tree[node] =
            tree[node * 2] + tree[node * 2 + 1];
    }
}
```

### Usage

```java
int[] nums = {2, 4, 1, 5};

SegmentTree tree = new SegmentTree(nums);

System.out.println(tree.query(1, 3));

tree.update(2, 10);

System.out.println(tree.query(1, 3));
```

Output:

```text
10
19
```

### Complexity

| Operation | Complexity |
|---|---|
| Build | O(n) |
| Range query | O(log n) |
| Point update | O(log n) |
| Space | O(n) |
