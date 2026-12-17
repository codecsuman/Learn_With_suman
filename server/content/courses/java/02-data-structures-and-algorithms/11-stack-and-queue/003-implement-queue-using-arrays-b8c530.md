---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-implement-queue-using-arrays-b8c5307ca7",
  "slug": "implement-queue-using-arrays",
  "title": "Implement queue using arrays",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 11639,
  "sourceEndLine": 11672,
  "sourceHeading": "Implement Queue Using Arrays"
}
---
### 11.4 Implement Queue Using Arrays

A simple linear array queue maintains two indices.

```java
class ArrayQueue {

    int[] arr;
    int front = 0;
    int rear = 0;

    ArrayQueue(int capacity) {
        arr = new int[capacity];
    }

    void enqueue(int x) {

        if (rear == arr.length)
            throw new IllegalStateException("Queue full");

        arr[rear++] = x;
    }

    int dequeue() {

        if (front == rear)
            throw new NoSuchElementException();

        int value = arr[front++];

        if (front == rear)
            front = rear = 0;

        return value;
    }
}
```

The limitation is that freed positions cannot be reused until this simple queue becomes empty. Circular queues solve this problem.
