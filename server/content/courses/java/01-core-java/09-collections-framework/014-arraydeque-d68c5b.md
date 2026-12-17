---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-arraydeque-d68c5bc1dc",
  "slug": "arraydeque",
  "title": "ArrayDeque",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2044,
  "sourceEndLine": 2072,
  "sourceHeading": "ArrayDeque"
}
---
### 9.15 ArrayDeque

ArrayDeque is a resizable array-based double-ended queue.

It supports inserting and removing elements from both ends.

```java
Deque<Integer> deque = new ArrayDeque<>();

deque.offerFirst(10);
deque.offerLast(20);
deque.offerLast(30);

System.out.println(deque.pollFirst()); // 10
System.out.println(deque.pollLast());  // 30
```

Queue implementation

```java
Queue<Integer> queue = new ArrayDeque<>();

queue.offer(10);
queue.offer(20);

System.out.println(queue.poll()); // 10, FIFO
```

Stack implementation

```java
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);
stack.push(20);

System.out.println(stack.pop()); // 20, LIFO
```

ArrayDeque does not allow null elements.

Common DSA applications include BFS, sliding-window maximum, monotonic queues and stack problems.
