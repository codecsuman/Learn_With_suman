---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-implement-stack-using-arrays-7aa9fc9338",
  "slug": "implement-stack-using-arrays",
  "title": "Implement stack using arrays",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 11555,
  "sourceEndLine": 11593,
  "sourceHeading": "Implement Stack Using Arrays"
}
---
### 11.2 Implement Stack Using Arrays


```java
class ArrayStack {

    private int[] arr;
    private int top = -1;

    ArrayStack(int capacity) {
        arr = new int[capacity];
    }

    public void push(int x) {

        if (top == arr.length - 1)
            throw new IllegalStateException("Stack full");

        arr[++top] = x;
    }

    public int pop() {

        if (isEmpty())
            throw new NoSuchElementException();

        return arr[top--];
    }

    public int peek() {

        if (isEmpty())
            throw new NoSuchElementException();

        return arr[top];
    }

    public boolean isEmpty() {
        return top == -1;
    }
}
```

All core operations: O(1). Storage: O(capacity).
