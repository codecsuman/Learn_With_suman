---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-8-monotonic-queue",
  "slug": "11-8-monotonic-queue",
  "title": "11.8 Monotonic Queue",
  "order": 31,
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
## 11.8 Monotonic Queue

A monotonic queue is generally implemented using a deque.

For sliding window maximum:

1. Remove expired indices from the front.
2. Remove smaller values from the back.
3. Insert the current index.
4. Read the maximum from the front.

Main practice problem — LC 239.
