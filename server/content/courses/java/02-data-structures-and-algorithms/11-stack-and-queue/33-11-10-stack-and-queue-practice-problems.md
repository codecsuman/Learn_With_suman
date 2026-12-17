---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-10-stack-and-queue-practice-problems",
  "slug": "11-10-stack-and-queue-practice-problems",
  "title": "11.10 Stack and Queue Practice Problems",
  "order": 33,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Stack and Queue",
  "difficulty": "intermediate"
}
---
## 11.10 Stack and Queue Practice Problems

| Problem | Approach | Time |
|---|---|---|
| LC 232 — Queue Using Stacks | Input and output stacks | O(1) amortized |
| LC 225 — Stack Using Queues | Rotate queue after insertion | O(n) push |
| LC 155 — Min Stack | Store running minimum | O(1) per operation |
| LC 496 — Next Greater Element I | Monotonic stack and map | O(n+m) expected |
| LC 503 — Next Greater Element II | Circular traversal using modulo | O(n) |
| LC 735 — Asteroid Collision | Stack-based collision simulation | O(n) |
| LC 150 — Reverse Polish Notation | Operand stack | O(n) |
| LC 901 — Online Stock Span | Stack of price and span | O(1) amortized |
| LC 84 — Largest Rectangle | Increasing stack | O(n) |
| LC 146 — LRU Cache | HashMap and doubly linked list | O(1) expected |
| LC 460 — LFU Cache | Frequency buckets and maps | O(1) expected |

### LRU Cache

LRU stands for Least Recently Used.

When capacity is full, remove the element that has remained unused for the longest time.

Learn:

- HashMap lookup
- Doubly linked list
- Moving accessed nodes to the front
- Removing the least recently used node

### LFU Cache

LFU stands for Least Frequently Used.

Remove the item with the lowest access frequency. If frequencies are equal, remove the least recently used among those items.

Learn:

- Key-to-node mapping
- Frequency-to-list mapping
- Minimum frequency tracking
- O(1) expected insertion and eviction
