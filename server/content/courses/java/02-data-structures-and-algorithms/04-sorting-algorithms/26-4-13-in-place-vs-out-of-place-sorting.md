---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-13-in-place-vs-out-of-place-sorting",
  "slug": "4-13-in-place-vs-out-of-place-sorting",
  "title": "4.13 In-Place vs Out-of-Place Sorting",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sorting Algorithms",
  "difficulty": "beginner"
}
---
## 4.13 In-Place vs Out-of-Place Sorting

### In-place sorting

An in-place algorithm rearranges elements using a small amount of additional storage.

Examples:

- Bubble sort
- Selection sort
- Insertion sort
- Iterative heap sort
- Cyclic sort

Quick sort also uses in-place partitioning, although its recursion consumes stack memory.

### Out-of-place sorting

An out-of-place sorting algorithm uses additional storage that grows with the input or key range.

Examples:

- Standard array merge sort
- Stable counting sort
- Standard radix sort
- Bucket sort

### Comparison

| Feature | In-place | Out-of-place |
|---|---|---|
| Additional memory | Usually small | Generally grows with input |
| Temporary arrays | Often unnecessary | Common |
| Suitable for limited memory | Often | Depends on memory |
| Example | Heap sort | Merge sort |
