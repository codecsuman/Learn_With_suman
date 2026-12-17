---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-4-linkedlist",
  "slug": "4-linkedlist",
  "title": "9.4 LinkedList",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "beginner"
}
---
## 9.4 LinkedList

### What is LinkedList?

Java LinkedList is a doubly linked list implementation of both List and Deque.

Each node contains:

- Previous node reference
- Element
- Next node reference

### Structure

```mermaid
flowchart LR
    A["10"] <--> B["20"]
    B <--> C["30"]
    C <--> D["40"]
```

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();

        list.add(20);
        list.add(30);

        list.addFirst(10);
        list.addLast(40);

        System.out.println(list);

        System.out.println(list.getFirst());
        System.out.println(list.getLast());

        list.removeFirst();
        list.removeLast();

        System.out.println(list);
    }
}
```

**Output**

```text
[10, 20, 30, 40]
10
40
[20, 30]
```

### Time Complexity

| Operation | Complexity |
|---|---|
| Access by index | O(n) worst case |
| Search | O(n) |
| Add first | O(1) |
| Add last | O(1) |
| Remove first | O(1) |
| Remove last | O(1) |
| Insert at arbitrary index | O(n) worst case |
| Insert using an already positioned iterator | O(1) |

### ArrayList vs LinkedList

| Feature | ArrayList | LinkedList |
|---|---|---|
| Internal structure | Dynamic array | Doubly linked list |
| Random access | O(1) | O(n) |
| Add first | O(n) | O(1) |
| Add last | O(1) amortized | O(1) |
| Memory overhead | Lower | Higher |
| Cache locality | Better | Generally poorer |
| Implements Deque | No | Yes |
