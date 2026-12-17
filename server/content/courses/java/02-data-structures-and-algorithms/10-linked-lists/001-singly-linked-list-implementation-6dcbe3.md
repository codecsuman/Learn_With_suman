---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-singly-linked-list-implementation-6dcbe35090",
  "slug": "singly-linked-list-implementation",
  "title": "Singly linked list implementation",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 9927,
  "sourceEndLine": 10031,
  "sourceHeading": "Singly Linked List Implementation"
}
---
### 10.2 Singly Linked List Implementation

Node structure

```java
class ListNode {

    int val;

    ListNode next;

    ListNode(int val) {

        this.val = val;

        this.next = null;
    }

    ListNode(int val, ListNode next) {

        this.val = val;

        this.next = next;
    }
}
```


### Understanding each part:


```java
int val;
```

Stores the node&#x27;s data.
ListNode next;
Stores a reference to the next node rather than the next node&#x27;s integer value.
Complete linked list implementation

```java
class SinglyLinkedList {

    ListNode head;
    ListNode tail;

    public void addFirst(int val) {

        ListNode node = new ListNode(val);

        node.next = head;

        head = node;

        if (tail == null) {

            tail = node;
        }
    }

    public void addLast(int val) {

        ListNode node = new ListNode(val);

        if (head == null) {

            head = node;
            tail = node;

            return;
        }

        tail.next = node;

        tail = node;
    }

    public void deleteFirst() {

        if (head == null) return;

        head = head.next;

        if (head == null) {

            tail = null;
        }
    }

    public void display() {

        ListNode current = head;

        while (current != null) {

            System.out.print(current.val + " -> ");

            current = current.next;
        }

        System.out.println("null");
    }
}
```


### Example

SinglyLinkedList list = new SinglyLinkedList();


```java
list.addLast(10);
list.addLast(20);
list.addFirst(5);

list.display();

list.deleteFirst();

list.display();
```


### Output:


### 5 -&gt; 10 -&gt; 20 -&gt; null


### 10 -&gt; 20 -&gt; null
