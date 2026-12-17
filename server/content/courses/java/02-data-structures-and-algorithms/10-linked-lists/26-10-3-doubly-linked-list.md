---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-3-doubly-linked-list",
  "slug": "10-3-doubly-linked-list",
  "title": "10.3 Doubly Linked List",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Linked Lists",
  "difficulty": "beginner"
}
---
## 10.3 Doubly Linked List

Each node contains two references.

- `prev` points to the previous node.
- `next` points to the next node.

```mermaid
flowchart LR
    A["10"] <--> B["20"]
    B <--> C["30"]
```

### Java implementation

```java
class DoublyLinkedList {

    static class Node {

        int data;
        Node prev;
        Node next;

        Node(int data) {
            this.data = data;
        }
    }

    Node head;
    Node tail;

    public void insertLast(int data) {

        Node node = new Node(data);

        if (head == null) {

            head = tail = node;
            return;
        }

        tail.next = node;

        node.prev = tail;

        tail = node;
    }

    public void deleteLast() {

        if (tail == null) {
            return;
        }

        tail = tail.prev;

        if (tail == null) {

            head = null;

        } else {

            tail.next = null;
        }
    }
}
```

### Applications

- Browser navigation
- Undo and redo
- Music playlists
- LRU Cache
