---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-10-remaining-linked-list-problems",
  "slug": "10-10-remaining-linked-list-problems",
  "title": "10.10 Remaining Linked List Problems",
  "order": 33,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Linked Lists",
  "difficulty": "intermediate"
}
---
## 10.10 Remaining Linked List Problems

| Problem | Solution strategy | Time | Extra space |
|---|---|---|---|
| LC 21 — Merge Two Sorted Lists | Dummy node and two pointers | O(n+m) | O(1) |
| LC 142 — Linked List Cycle II | Floyd's meeting point, then reset one pointer | O(n) | O(1) |
| LC 234 — Palindrome Linked List | Find middle, reverse second half, compare | O(n) | O(1) |
| LC 160 — Intersection | Switch heads when pointers reach the end | O(n+m) | O(1) |
| LC 328 — Odd Even Linked List | Separate odd and even positions | O(n) | O(1) |
| LC 148 — Sort List | Merge sort | O(n log n) | O(log n) recursively |
| LC 138 — Copy Random Pointer | Interleave original and copied nodes | O(n) | O(1) |
| LC 61 — Rotate List | Connect tail to head, calculate new tail | O(n) | O(1) |
| LC 143 — Reorder List | Middle, reverse, alternate merge | O(n) | O(1) |
| LC 25 — Reverse Nodes in k-Group | Reverse complete groups | O(n) | O(1) iteratively |
| LC 23 — Merge k Sorted Lists | Min heap | O(N log k) | O(k) |

`N` represents the total number of nodes across all lists. Output storage is excluded.

### Important linked list patterns

- Dummy node
- Slow and fast pointers
- Reference reversal
- Pointer switching
- List splitting
- Merging
- Cycle detection
