---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sorting-algorithms-4-12-stable-vs-unstable-sorting",
  "slug": "4-12-stable-vs-unstable-sorting",
  "title": "4.12 Stable vs Unstable Sorting",
  "order": 25,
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
## 4.12 Stable vs Unstable Sorting

### Stable sorting

A stable sorting algorithm preserves the original relative order of records having equal sorting keys.

Consider student records.

| Student | Marks |
|---|---:|
| A | 80 |
| B | 70 |
| C | 80 |
| D | 60 |

After stable sorting by marks:

| Student | Marks |
|---|---:|
| D | 60 |
| B | 70 |
| A | 80 |
| C | 80 |

Student A remains before student C.

### Unstable sorting

An unstable sorting algorithm may change the relative order of equal-key records.

| Student | Marks |
|---|---:|
| D | 60 |
| B | 70 |
| C | 80 |
| A | 80 |

Both orderings are numerically sorted, but only the first preserves the original order of equal marks.

### Classification

| Stable algorithms | Usually unstable algorithms |
|---|---|
| Bubble sort | Selection sort |
| Insertion sort | Quick sort |
| Merge sort | Heap sort |
| Stable counting sort | Cyclic placement |
| Stable radix sort | |

Stability depends on implementation details.
