---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-2-lazy-propagation",
  "slug": "23-2-lazy-propagation",
  "title": "23.2 Lazy Propagation",
  "order": 14,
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
## 23.2 Lazy Propagation

Lazy propagation improves segment trees when updating an entire range.

Instead of immediately updating every descendant, store pending updates and apply them when necessary.

### Example

Add `5` to every element in range `[2,7]`.

For a fully covered segment:

```java
tree[node] += (long) (end - start + 1) * value;

lazy[node] += value;
```

Before descending, propagate the pending value to the children and clear the parent's pending value.

### Complexity

- Range addition — O(log n)
- Range sum query — O(log n)
- Space — O(n)
