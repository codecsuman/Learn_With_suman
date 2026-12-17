---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-15-arraydeque",
  "slug": "15-arraydeque",
  "title": "9.15 ArrayDeque",
  "order": 40,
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
## 9.15 ArrayDeque

ArrayDeque is a resizable-array implementation of the Deque interface.

Deque means **Double-Ended Queue**.

It allows insertion and deletion from both ends.

### Important Methods

| Operation | Front | Rear |
|---|---|---|
| Insert | `addFirst()` | `addLast()` |
| Insert with boolean result | `offerFirst()` | `offerLast()` |
| Remove | `removeFirst()` | `removeLast()` |
| Remove or return null | `pollFirst()` | `pollLast()` |
| Read | `getFirst()` | `getLast()` |
| Read or return null | `peekFirst()` | `peekLast()` |

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Deque<Integer> deque = new ArrayDeque<>();

        deque.addFirst(20);
        deque.addFirst(10);
        deque.addLast(30);
        deque.addLast(40);

        System.out.println(deque);

        deque.removeFirst();
        deque.removeLast();

        System.out.println(deque);
    }
}
```

**Output**

```text
[10, 20, 30, 40]
[20, 30]
```

### ArrayDeque as Stack

```java
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.pop());
```

**Output**

```text
30
```

### ArrayDeque as Queue

```java
Queue<Integer> queue = new ArrayDeque<>();

queue.offer(10);
queue.offer(20);
queue.offer(30);

System.out.println(queue.poll());
```

**Output**

```text
10
```

ArrayDeque does not allow null elements. Most operations at either end take O(1) amortized time.

### Queue Method Comparison

| Operation | Throws exception on failure | Returns special value |
|---|---|---|
| Insert | `add()` | `offer()` |
| Remove | `remove()` | `poll()` |
| Examine | `element()` | `peek()` |
