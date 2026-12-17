---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-range-queries-3cdb32eb86",
  "slug": "range-queries",
  "title": "Range queries",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17452,
  "sourceEndLine": 17469,
  "sourceHeading": "Range Query Techniques"
}
---
### 23.9 Range Query Techniques

Choose a data structure according to how frequently the data changes.

| Data structure | Build | Range query | Point update |
| --- | --- | --- | --- |
| Ordinary array | O(n) | O(n) | O(1) |
| Prefix sum | O(n) | O(1) | O(n) |
| Fenwick tree | O(n) possible | O(log n) | O(log n) |
| Segment tree | O(n) | O(log n) | O(log n) |
| Lazy segment tree | O(n) | O(log n) | O(log n) |
| Sparse table | O(n log n) | O(1)* | Not efficient |

*For suitable operations such as static range minimum queries.

A lazy segment tree additionally supports compatible range updates in O(log n).
Which one should you learn first?
- No updates, range sums: prefix sum.
- Point updates and range sums: Fenwick tree.
- Point updates and range min/max/GCD: segment tree.
- Range updates and range queries: lazy segment tree.
- Static range min/max/GCD: sparse table.
