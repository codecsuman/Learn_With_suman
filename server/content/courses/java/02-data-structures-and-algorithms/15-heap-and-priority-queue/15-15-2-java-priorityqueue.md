---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-queue-15-2-java-priorityqueue",
  "slug": "15-2-java-priorityqueue",
  "title": "15.2 Java PriorityQueue",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Heap and Priority Queue",
  "difficulty": "beginner"
}
---
## 15.2 Java PriorityQueue

### Min heap

```java
PriorityQueue<Integer> minHeap =
    new PriorityQueue<>();

minHeap.offer(30);
minHeap.offer(10);
minHeap.offer(20);

System.out.println(minHeap.peek());
```

Output: `10`

### Max heap

```java
PriorityQueue<Integer> maxHeap =
    new PriorityQueue<>(Comparator.reverseOrder());

maxHeap.offer(30);
maxHeap.offer(10);
maxHeap.offer(20);

System.out.println(maxHeap.peek());
```

Output: `30`

### Complexity

| Operation | Complexity |
|---|---|
| Insert | O(log n) |
| Remove root | O(log n) |
| Peek | O(1) |
| Search arbitrary value | O(n) |
| Build heap using bottom-up heapify | O(n) |
