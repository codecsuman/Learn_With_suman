---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-heap-sort-a04d8f3d5c",
  "slug": "heap-sort",
  "title": "Heap sort",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13613,
  "sourceEndLine": 13625,
  "sourceHeading": "Heapify and Heap Sort"
}
---
### 15.2 Heapify and Heap Sort

Heapify restores heap order from a particular node, assuming its children&#x27;s subtrees already satisfy heap order.

Build a heap from an existing array by calling heapify on all internal nodes from right to left.

```java
for (int i = n / 2 - 1; i >= 0; i--) {

    heapify(arr, n, i);
}
```

- Building a heap bottom-up: O(n).
- Individual heapify: O(log n).
- Heap sort: build a max heap, then repeatedly move the root to the final unsorted position and heapify the shortened prefix.
- Heap sort time: O(n log n).
- Auxiliary space: O(1) with iterative heapify.
