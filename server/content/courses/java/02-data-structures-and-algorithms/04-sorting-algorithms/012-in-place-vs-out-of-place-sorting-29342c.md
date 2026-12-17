---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-in-place-vs-out-of-place-sorting-29342c6473",
  "slug": "in-place-vs-out-of-place-sorting",
  "title": "In-place vs out-of-place sorting",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 7056,
  "sourceEndLine": 7071,
  "sourceHeading": "In-place vs Out-of-place Sorting"
}
---
### 4.12 In-place vs Out-of-place Sorting

- In-place: Rearranges the original array with constant or small auxiliary storage under the conventional definition.
- Out-of-place: Uses additional data structures proportional to input size.
Sorting complexity cheat sheet

| Algorithm | Best | Average | Worst | Space | Stable |
| --- | --- | --- | --- | --- | --- |
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) avg. stack | No |
| Heap | O(n log n)* | O(n log n) | O(n log n) | O(1) iterative | No |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(k) or O(n+k) | Depends |
| Radix | O(d(n+b)) | O(d(n+b)) | O(d(n+b)) | O(n+b) | Yes |
| Bucket | O(n) | O(n) expected | O(n log n)* | O(n) | Depends |
| Cyclic | O(n) | O(n) | O(n) | O(1) | No |

The table describes the implementations discussed above. Stability and space usage can change with alternative implementations. The cyclic sort bounds apply only to its restricted integer domain.
