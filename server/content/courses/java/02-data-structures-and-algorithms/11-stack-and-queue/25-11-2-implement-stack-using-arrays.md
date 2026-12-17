---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-2-implement-stack-using-arrays",
  "slug": "11-2-implement-stack-using-arrays",
  "title": "11.2 Implement Stack Using Arrays",
  "order": 25,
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
## 11.2 Implement Stack Using Arrays

```java
class ArrayStack {

    private final int[] arr;

    private int top = -1;

    ArrayStack(int capacity) {

        arr = new int[capacity];
    }

    public void push(int value) {

        if (top == arr.length - 1) {

            throw new IllegalStateException(
                "Stack overflow"
            );
        }

        arr[++top] = value;
    }

    public int pop() {

        if (isEmpty()) {

            throw new java.util.NoSuchElementException();
        }

        return arr[top--];
    }

    public int peek() {

        if (isEmpty()) {

            throw new java.util.NoSuchElementException();
        }

        return arr[top];
    }

    public boolean isEmpty() {

        return top == -1;
    }
}
```
