---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-circular-linked-list-implementation-23793db8f0",
  "slug": "circular-linked-list-implementation",
  "title": "Circular linked list implementation",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 10121,
  "sourceEndLine": 10184,
  "sourceHeading": "Circular Linked List Implementation"
}
---
### 10.4 Circular Linked List Implementation

The last node points back to the first node.

Maintain a tail reference so that tail.next identifies the head.

```java
class CircularLinkedList {

    ListNode tail;

    public void addLast(int val) {

        ListNode node = new ListNode(val);

        if (tail == null) {

            node.next = node;

            tail = node;

        } else {

            node.next = tail.next;

            tail.next = node;

            tail = node;
        }
    }

    public void deleteFirst() {

        if (tail == null) return;

        if (tail.next == tail) {

            tail = null;

        } else {

            tail.next = tail.next.next;
        }
    }

    public void display() {

        if (tail == null) return;

        ListNode head = tail.next;

        ListNode current = head;

        do {

            System.out.print(current.val + " -> ");

            current = current.next;

        } while (current != head);

        System.out.println("(head)");
    }
}
```

Circular linked lists are used in round-robin scheduling, circular queues and cyclic navigation.

Important: Do not traverse a circular linked list using while (current != null), because a nonempty circular list never reaches null.
