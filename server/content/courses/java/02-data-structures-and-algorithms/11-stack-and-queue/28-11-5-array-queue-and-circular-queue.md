---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-5-array-queue-and-circular-queue",
  "slug": "11-5-array-queue-and-circular-queue",
  "title": "11.5 Array Queue and Circular Queue",
  "order": 28,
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
## 11.5 Array Queue and Circular Queue

A simple array queue uses `front` and `rear` indices. A circular queue reuses freed positions through modulo arithmetic.

```java
class CircularQueue {

    private final int[] arr;

    private int front = 0;
    private int rear = 0;
    private int size = 0;

    CircularQueue(int capacity) {

        if (capacity <= 0) {
            throw new IllegalArgumentException();
        }

        arr = new int[capacity];
    }

    public boolean enqueue(int value) {

        if (size == arr.length) {
            return false;
        }

        arr[rear] = value;

        rear = (rear + 1) % arr.length;

        size++;

        return true;
    }

    public int dequeue() {

        if (size == 0) {

            throw new java.util.NoSuchElementException();
        }

        int value = arr[front];

        front = (front + 1) % arr.length;

        size--;

        return value;
    }

    public boolean isEmpty() {

        return size == 0;
    }
}
```

Both insertion and deletion take O(1).
