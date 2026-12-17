---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-implement-circular-queue-13391eb84c",
  "slug": "implement-circular-queue",
  "title": "Implement circular queue",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 11673,
  "sourceEndLine": 11718,
  "sourceHeading": "Implement Circular Queue"
}
---
### 11.5 Implement Circular Queue


```java
class CircularQueue {

    private int[] arr;
    private int front = 0;
    private int rear = 0;
    private int size = 0;

    CircularQueue(int capacity) {

        if (capacity <= 0)
            throw new IllegalArgumentException();

        arr = new int[capacity];
    }

    public void enqueue(int x) {

        if (size == arr.length)
            throw new IllegalStateException("Queue full");

        arr[rear] = x;
        rear = (rear + 1) % arr.length;
        size++;
    }

    public int dequeue() {

        if (size == 0)
            throw new NoSuchElementException();

        int x = arr[front];

        front = (front + 1) % arr.length;
        size--;

        return x;
    }
}
```

All operations: O(1).
Circular queue simulation
Front = 0
Rear = 3
Size = 3
Enqueue 40DequeueReset
Notice how the rear index returns to zero after reaching index 4.
