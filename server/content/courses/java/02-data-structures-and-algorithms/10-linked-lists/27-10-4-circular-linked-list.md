---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-4-circular-linked-list",
  "slug": "10-4-circular-linked-list",
  "title": "10.4 Circular Linked List",
  "order": 27,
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
## 10.4 Circular Linked List

The last node points back to the first node.

```mermaid
flowchart LR
    A["10"] --> B["20"]
    B --> C["30"]
    C --> A
```

### Java implementation

```java
class CircularLinkedList {

    static class Node {

        int data;
        Node next;

        Node(int data) {
            this.data = data;
        }
    }

    Node tail;

    public void insertLast(int data) {

        Node node = new Node(data);

        if (tail == null) {

            tail = node;
            tail.next = tail;

        } else {

            node.next = tail.next;

            tail.next = node;

            tail = node;
        }
    }

    public void deleteFirst() {

        if (tail == null) {
            return;
        }

        if (tail.next == tail) {

            tail = null;

        } else {

            tail.next = tail.next.next;
        }
    }
}
```

### Applications

- Round-robin scheduling
- Circular playlists
- Turn-based systems
