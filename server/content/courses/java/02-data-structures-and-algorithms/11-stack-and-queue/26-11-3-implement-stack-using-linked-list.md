---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-3-implement-stack-using-linked-list",
  "slug": "11-3-implement-stack-using-linked-list",
  "title": "11.3 Implement Stack Using Linked List",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Stack and Queue",
  "difficulty": "beginner"
}
---
## 11.3 Implement Stack Using Linked List

Use the head node as the top.

```java
class LinkedStack {

    static class Node {

        int value;
        Node next;

        Node(int value) {
            this.value = value;
        }
    }

    private Node top;

    public void push(int value) {

        Node node = new Node(value);

        node.next = top;

        top = node;
    }

    public int pop() {

        if (top == null) {

            throw new java.util.NoSuchElementException();
        }

        int value = top.value;

        top = top.next;

        return value;
    }

    public int peek() {

        if (top == null) {

            throw new java.util.NoSuchElementException();
        }

        return top.value;
    }
}
```
