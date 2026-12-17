---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-implement-stack-using-linked-list-f099fbe646",
  "slug": "implement-stack-using-linked-list",
  "title": "Implement stack using linked list",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 11594,
  "sourceEndLine": 11638,
  "sourceHeading": "Implement Stack Using Linked List"
}
---
### 11.3 Implement Stack Using Linked List


```java
class LinkedStack {

    static class Node {
        int val;
        Node next;

        Node(int val, Node next) {
            this.val = val;
            this.next = next;
        }
    }

    Node top;

    public void push(int x) {
        top = new Node(x, top);
    }

    public int pop() {

        if (top == null)
            throw new NoSuchElementException();

        int value = top.val;
        top = top.next;

        return value;
    }

    public int peek() {

        if (top == null)
            throw new NoSuchElementException();

        return top.val;
    }

    public boolean isEmpty() {
        return top == null;
    }
}
```

Unlike a fixed-capacity array stack, it grows dynamically as nodes are added.

Time per operation: O(1). Total storage: O(n).
