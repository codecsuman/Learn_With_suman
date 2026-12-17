---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-complete-sorting-complexity-comparison",
  "slug": "complete-sorting-complexity-comparison",
  "title": "Complete Sorting Complexity Comparison",
  "order": 27,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sorting Algorithms",
  "difficulty": "intermediate"
}
---
## Complete Sorting Complexity Comparison

| Algorithm | Best | Average | Worst | Auxiliary space | Stable |
|---|---|---|---|---|---|
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) average, O(n) worst | No |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting | O(n+k) | O(n+k) | O(n+k) | O(n+k) | Yes |
| Radix | O(d(n+b)) | O(d(n+b)) | O(d(n+b)) | O(n+b) | Yes |
| Bucket* | O(n) | O(n) expected | O(n log n) | O(n) | Yes |
| Cyclic | O(n) | O(n) | O(n) | O(1) | No |

*Bucket sort complexities refer to the implementation shown above. Cyclic sort requires restricted input values.*
