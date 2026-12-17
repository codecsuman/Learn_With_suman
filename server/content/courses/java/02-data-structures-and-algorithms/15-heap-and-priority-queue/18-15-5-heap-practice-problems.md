---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-queue-15-5-heap-practice-problems",
  "slug": "15-5-heap-practice-problems",
  "title": "15.5 Heap Practice Problems",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Heap and Priority Queue",
  "difficulty": "intermediate"
}
---
## 15.5 Heap Practice Problems

| Problem | Approach |
|---|---|
| LC 347 — Top K Frequent Elements | Frequency map and min heap |
| LC 973 — K Closest Points | Max heap of size k using squared distance |
| LC 1046 — Last Stone Weight | Repeatedly remove two largest stones |
| LC 621 — Task Scheduler | Maximum frequency formula or heap simulation |
| LC 295 — Median from Data Stream | Max heap for lower half and min heap for upper half |
| LC 23 — Merge k Sorted Lists | Min heap of current list heads |
| LC 480 — Sliding Window Median | Two heaps with delayed deletion or two ordered multisets |

### Important heap identification

- Kth largest → Min heap of size k
- Kth smallest → Max heap of size k
- Repeated minimum → Min heap
- Repeated maximum → Max heap
- Running median → Two heaps
