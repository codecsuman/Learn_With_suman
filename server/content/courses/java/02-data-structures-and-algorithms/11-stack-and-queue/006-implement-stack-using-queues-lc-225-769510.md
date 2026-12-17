---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-implement-stack-using-queues-lc-225-7695107030",
  "slug": "implement-stack-using-queues-lc-225",
  "title": "Implement Stack using Queues — LC 225",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 225,
  "sourceStartLine": 11757,
  "sourceEndLine": 11783,
  "sourceHeading": "Implement Stack Using Queues — LC 225"
}
---
### 11.7 Implement Stack Using Queues — LC 225

Use one queue and rotate older elements behind the newly inserted element.

```java
class MyStack {

    Queue<Integer> q = new ArrayDeque<>();

    public void push(int x) {

        q.offer(x);

        for (int i = 0; i < q.size() - 1; i++)
            q.offer(q.poll());
    }

    public int pop() {
        return q.remove();
    }

    public int top() {
        return q.element();
    }

    public boolean empty() {
        return q.isEmpty();
    }
}
```

Push: O(n). Pop and top: O(1).
