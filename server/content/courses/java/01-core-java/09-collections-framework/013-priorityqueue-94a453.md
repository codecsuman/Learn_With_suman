---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-priorityqueue-94a453bde1",
  "slug": "priorityqueue",
  "title": "PriorityQueue",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2002,
  "sourceEndLine": 2043,
  "sourceHeading": "PriorityQueue"
}
---
### 9.14 PriorityQueue

PriorityQueue processes elements according to their priority rather than insertion order.

Java&#x27;s PriorityQueue uses a binary heap internally.
Min heap

```java
PriorityQueue<Integer> pq = new PriorityQueue<>();

pq.offer(30);
pq.offer(10);
pq.offer(20);

System.out.println(pq.peek()); // 10
System.out.println(pq.poll()); // 10
System.out.println(pq.poll()); // 20
```

Max heap
PriorityQueue&lt;Integer&gt; pq =
    new PriorityQueue&lt;&gt;(Comparator.reverseOrder());


```java
pq.offer(10);
pq.offer(30);
pq.offer(20);

System.out.println(pq.poll()); // 30
```

Min heap
Smallest value at root.
Max heap
Largest value at root.
Complexity

| Operation | Complexity |
| --- | --- |
| offer() | O(log n) |
| poll() | O(log n) |
| peek() | O(1) |
| contains() | O(n) |
| Remove arbitrary object | O(n) |

Important: Iterating over a PriorityQueue does not guarantee sorted order. Repeatedly calling poll() retrieves elements in priority order.
DSA applications
- Kth largest element.
- Kth smallest element.
- Top K frequent elements.
- Merge K sorted lists.
- Dijkstra&#x27;s algorithm.
- Task scheduling.
