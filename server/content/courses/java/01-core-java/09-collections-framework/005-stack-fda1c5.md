---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-stack-fda1c5f2a4",
  "slug": "stack",
  "title": "Stack",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1780,
  "sourceEndLine": 1813,
  "sourceHeading": "Stack"
}
---
### 9.6 Stack

Stack follows the LIFO — Last In, First Out principle.
Interactive stack
30
TOP
20
10
PushPopPeek
Top element is 30

### Example


```java
Stack<Integer> stack = new Stack<>();

stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.peek()); // 30
System.out.println(stack.pop());  // 30
System.out.println(stack);        // [10, 20]
```

Modern alternative

```java
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);
stack.push(20);

System.out.println(stack.pop());
```

ArrayDeque is generally preferred over the legacy Stack class.
DSA applications
- Valid parentheses.
- Next greater element.
- Monotonic stack.
- Infix, prefix and postfix expressions.
- Undo operations.
- Depth-first search.
