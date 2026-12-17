---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-min-stack-lc-155-7cceb65edf",
  "slug": "min-stack-lc-155",
  "title": "Min Stack — LC 155",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 155,
  "sourceStartLine": 11803,
  "sourceEndLine": 11830,
  "sourceHeading": "Min Stack — LC 155"
}
---
### 11.9 Min Stack — LC 155

Store the current minimum along with every pushed element.

```java
class MinStack {

    Deque<int[]> stack = new ArrayDeque<>();

    public void push(int val) {

        int min = stack.isEmpty()
                ? val
                : Math.min(val, stack.peek()[1]);

        stack.push(new int[]{val, min});
    }

    public void pop() {
        stack.pop();
    }

    public int top() {
        return stack.peek()[0];
    }

    public int getMin() {
        return stack.peek()[1];
    }
}
```

All operations: O(1). Space: O(n).
