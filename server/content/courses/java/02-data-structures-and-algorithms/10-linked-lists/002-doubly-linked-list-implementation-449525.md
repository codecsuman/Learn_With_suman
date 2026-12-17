---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-doubly-linked-list-implementation-4495257071",
  "slug": "doubly-linked-list-implementation",
  "title": "Doubly linked list implementation",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 10032,
  "sourceEndLine": 10120,
  "sourceHeading": "Doubly Linked List Implementation"
}
---
### 10.3 Doubly Linked List Implementation

Each node has a previous reference and a next reference.

```java
class DoublyLinkedList {

    static class Node {

        int val;
        Node prev;
        Node next;

        Node(int val) {

            this.val = val;
        }
    }

    Node head;
    Node tail;

    public void addLast(int val) {

        Node node = new Node(val);

        if (head == null) {

            head = tail = node;

            return;
        }

        tail.next = node;

        node.prev = tail;

        tail = node;
    }

    public void addFirst(int val) {

        Node node = new Node(val);

        node.next = head;

        if (head != null) {

            head.prev = node;

        } else {

            tail = node;
        }

        head = node;
    }

    public void delete(Node node) {

        if (node == null) return;

        if (node.prev != null) {

            node.prev.next = node.next;

        } else {

            head = node.next;
        }

        if (node.next != null) {

            node.next.prev = node.prev;

        } else {

            tail = node.prev;
        }

        node.next = null;
        node.prev = null;
    }
}
```

The delete method assumes the supplied node belongs to this list.

Deleting a known node is O(1), without traversing the list to find its predecessor.
Applications
- Browser history.
- Undo/redo operations.
- LRU cache.
- Bidirectional navigation.
