---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-insertion-and-deletion-cfcac1ba6b",
  "slug": "insertion-and-deletion",
  "title": "Insertion and deletion",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 10185,
  "sourceEndLine": 10233,
  "sourceHeading": "Insertion and Deletion"
}
---
### 10.5 Insertion and Deletion

Insert after a known node

```java
static void insertAfter(ListNode current, int val) {

    if (current == null) {

        throw new IllegalArgumentException("Invalid node");
    }

    ListNode node = new ListNode(val);

    node.next = current.next;

    current.next = node;
}
```

Delete first occurrence of a value
static ListNode deleteValue(ListNode head, int val) {

    ListNode dummy = new ListNode(0, head);

    ListNode current = dummy;


```java
    while (current.next != null) {

        if (current.next.val == val) {

            current.next = current.next.next;

            break;
        }

        current = current.next;
    }

    return dummy.next;
}
```

These standalone methods operate on node chains. If you use them inside a list implementation that also maintains tail or size, update those fields as necessary.
Insert 25 after 20
Complexity comparison

| Operation | Array | Singly linked list | Doubly linked list |
| --- | --- | --- | --- |
| Access index | O(1) | O(n) | O(n) |
| Search value | O(n) | O(n) | O(n) |
| Insert at head | O(n) | O(1) | O(1) |
| Append with tail | O(n) if shifting/resizing is needed | O(1) | O(1) |
| Delete first | O(n) | O(1) | O(1) |
| Delete last with tail | O(1) for logical end | O(n) | O(1) |
| Delete known node with predecessor available | O(n) shifting | O(1) | O(1) |

Important Linked List Coding Problems
For the following LeetCode problems, the standard ListNode class is normally provided. You do not need to define it again in every submission.
