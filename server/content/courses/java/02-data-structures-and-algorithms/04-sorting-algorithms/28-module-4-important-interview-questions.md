---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-module-4-important-interview-questions",
  "slug": "module-4-important-interview-questions",
  "title": "Module 4 — Important Interview Questions",
  "order": 28,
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
## Module 4 — Important Interview Questions

### 1. Which sorting algorithm is useful for nearly sorted arrays?

Insertion sort, because it performs relatively few shifts when elements are already close to their correct positions.

### 2. Why is merge sort O(n log n)?

There are approximately `log n` levels of division, and each level performs O(n) merging work.

### 3. Why can quick sort become O(n²)?

Repeatedly choosing a pivot that produces extremely unbalanced partitions leads to quadratic work.

### 4. What is the difference between merge sort and quick sort?

| Feature | Merge sort | Quick sort |
|---|---|---|
| Technique | Divide and merge | Partition |
| Worst time | O(n log n) | O(n²) |
| Typical extra space | O(n) | O(log n) average stack |
| Stable | Yes | Usually no |
| Linked list suitability | Good | Usually less convenient |

### 5. Why does counting sort sometimes outperform comparison sorting?

Counting sort uses integer frequencies. For a small key range, its O(n+k) complexity can be lower than O(n log n).

### 6. Can comparison-based sorting be faster than O(n log n)?

General comparison-based sorting has a worst-case lower bound of Ω(n log n). Restricted inputs and non-comparison-based algorithms can achieve linear time under suitable assumptions.

### 7. What is the difference between stable and in-place sorting?

Stability concerns the relative order of equal elements. In-place sorting concerns additional memory usage.

### 8. Why is building a heap O(n)?

Most nodes are near the bottom of the heap and require little or no movement during bottom-up heap construction.

### 9. Why does radix sort require stable digit sorting?

Stability preserves the ordering established by previously processed digits.

### 10. Which sorting algorithms should I implement without looking at the solution?

Prioritize:

1. Bubble sort
2. Selection sort
3. Insertion sort
4. Merge sort
5. Quick sort
6. Heap sort
7. Counting sort
8. Cyclic sort
