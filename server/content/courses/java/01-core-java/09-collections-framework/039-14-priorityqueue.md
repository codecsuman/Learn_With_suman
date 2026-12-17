---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-14-priorityqueue",
  "slug": "14-priorityqueue",
  "title": "9.14 PriorityQueue",
  "order": 39,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "intermediate"
}
---
## 9.14 PriorityQueue

### What is PriorityQueue?

PriorityQueue processes elements according to their priority.

Java PriorityQueue normally uses a binary min-heap.

The smallest element receives the highest removal priority under natural ordering.

### Min-Heap Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        PriorityQueue<Integer> pq = new PriorityQueue<>();

        pq.offer(40);
        pq.offer(10);
        pq.offer(30);
        pq.offer(20);

        System.out.println(pq.peek());

        while (!pq.isEmpty()) {

            System.out.println(pq.poll());
        }
    }
}
```

**Output**

```text
10
10
20
30
40
```

### Possible Internal Heap Structure

```mermaid
flowchart TD
    A["10"] --> B["20"]
    A --> C["30"]
    B --> D["40"]
```

### Max-Heap Example

```java
PriorityQueue<Integer> pq =
    new PriorityQueue<>(Comparator.reverseOrder());

pq.offer(10);
pq.offer(40);
pq.offer(20);
pq.offer(30);

while (!pq.isEmpty()) {

    System.out.println(pq.poll());
}
```

**Output**

```text
40
30
20
10
```

### Important Methods

| Method | Purpose | Complexity |
|---|---|---|
| `offer()` | Insert | O(log n) |
| `add()` | Insert | O(log n) |
| `peek()` | Read highest-priority element | O(1) |
| `poll()` | Remove highest-priority element | O(log n) |
| `contains()` | Search | O(n) |
| `remove(Object)` | Remove particular element | O(n) |
| `size()` | Return size | O(1) |

**Important:** Printing or iterating over a PriorityQueue does not guarantee fully sorted order. Repeated `poll()` operations produce priority order.

### DSA Applications

- Kth largest element.
- Kth smallest element.
- Top K frequent elements.
- Merge K sorted linked lists.
- Dijkstra's algorithm.
- Task scheduling.
- Find median from data stream.
- K closest points to origin.
