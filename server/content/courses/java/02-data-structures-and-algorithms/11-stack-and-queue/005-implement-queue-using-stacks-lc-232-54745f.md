---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-implement-queue-using-stacks-lc-232-54745fc576",
  "slug": "implement-queue-using-stacks-lc-232",
  "title": "Implement Queue using Stacks — LC 232",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 232,
  "sourceStartLine": 11719,
  "sourceEndLine": 11756,
  "sourceHeading": "Implement Queue Using Stacks — LC 232"
}
---
### 11.6 Implement Queue Using Stacks — LC 232

Use one stack for incoming elements and another for outgoing elements.

```java
class MyQueue {

    Deque<Integer> in = new ArrayDeque<>();
    Deque<Integer> out = new ArrayDeque<>();

    public void push(int x) {
        in.push(x);
    }

    private void transfer() {

        if (out.isEmpty()) {

            while (!in.isEmpty()) {
                out.push(in.pop());
            }
        }
    }

    public int pop() {
        transfer();
        return out.pop();
    }

    public int peek() {
        transfer();
        return out.peek();
    }

    public boolean empty() {
        return in.isEmpty() && out.isEmpty();
    }
}
```

Every element moves between stacks at most once.

Amortized time: O(1). Space: O(n).
