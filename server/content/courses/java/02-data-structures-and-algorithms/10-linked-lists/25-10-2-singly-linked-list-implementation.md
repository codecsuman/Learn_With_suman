---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-2-singly-linked-list-implementation",
  "slug": "10-2-singly-linked-list-implementation",
  "title": "10.2 Singly Linked List Implementation",
  "order": 25,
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
## 10.2 Singly Linked List Implementation

```java
class MyLinkedList {

    private static class Node {

        int data;
        Node next;

        Node(int data) {
            this.data = data;
        }
    }

    private Node head;

    // Insert at beginning
    public void insertFirst(int data) {

        Node newNode = new Node(data);

        newNode.next = head;

        head = newNode;
    }

    // Insert at end
    public void insertLast(int data) {

        Node newNode = new Node(data);

        if (head == null) {

            head = newNode;
            return;
        }

        Node temp = head;

        while (temp.next != null) {

            temp = temp.next;
        }

        temp.next = newNode;
    }

    // Delete first matching node
    public void delete(int key) {

        if (head == null) {
            return;
        }

        if (head.data == key) {

            head = head.next;
            return;
        }

        Node temp = head;

        while (temp.next != null
                && temp.next.data != key) {

            temp = temp.next;
        }

        if (temp.next != null) {

            temp.next = temp.next.next;
        }
    }

    // Display linked list
    public void display() {

        Node temp = head;

        while (temp != null) {

            System.out.print(temp.data + " -> ");

            temp = temp.next;
        }

        System.out.println("null");
    }
}
```

### Usage

```java
MyLinkedList list = new MyLinkedList();

list.insertFirst(10);
list.insertLast(20);
list.insertLast(30);

list.display();

list.delete(20);

list.display();
```

```text
10 -> 20 -> 30 -> null
10 -> 30 -> null
```
