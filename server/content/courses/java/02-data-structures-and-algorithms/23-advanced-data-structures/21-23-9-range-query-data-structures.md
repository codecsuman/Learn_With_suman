---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-9-range-query-data-structures",
  "slug": "23-9-range-query-data-structures",
  "title": "23.9 Range Query Data Structures",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Data Structures",
  "difficulty": "intermediate"
}
---
## 23.9 Range Query Data Structures

This is an important interview comparison.

| Data structure | Build | Query | Point update |
|---|---|---|---|
| Normal array | O(n) | O(n) range sum | O(1) |
| Prefix sum | O(n) | O(1) | O(n) worst case |
| Segment tree | O(n) | O(log n) | O(log n) |
| Fenwick tree | O(n) with linear construction | O(log n) | O(log n) |
| Sparse table | O(n log n) | O(1) for RMQ | Requires rebuilding or repair |
| Lazy segment tree | O(n) | O(log n) | O(log n) |

### Which one should you choose?

- Static range sum → Prefix Sum
- Static range minimum → Sparse Table
- Dynamic range sum → Fenwick Tree
- Dynamic range minimum → Segment Tree
- Range updates and range queries → Lazy Segment Tree
