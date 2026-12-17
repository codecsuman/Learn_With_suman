---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundament-amortized-complexity-be12628b30",
  "slug": "amortized-complexity",
  "title": "Amortized complexity",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 5165,
  "sourceEndLine": 5183,
  "sourceHeading": "Amortized Complexity"
}
---
### 1.8 Amortized Complexity

Amortized complexity evaluates the average cost per operation across a sequence of operations, without requiring a probability distribution.
ArrayList example
Most append operations take O(1).

Occasionally, ArrayList must allocate a larger backing array and copy existing elements, costing O(n).

Because resizing occurs infrequently, the average cost per append over a long sequence is O(1) amortized.

| Operation | Cost |
| --- | --- |
| Ordinary append | O(1) |
| Append requiring resize | O(n) |
| Amortized append | O(1) |

Amortized vs average-case
- Average-case complexity depends on assumptions about input probabilities.
- Amortized complexity analyzes the total cost of a sequence, including expensive operations.
Other examples
- Stack push using a dynamically growing array.
- Queue implemented using two stacks.
- Dynamic hash-table resizing.
