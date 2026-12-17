---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-6-stack",
  "slug": "6-stack",
  "title": "9.6 Stack",
  "order": 31,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "beginner"
}
---
## 9.6 Stack

### What is a Stack?

A stack follows the **LIFO — Last In, First Out** principle.

### Real-Life Examples

- Undo operation
- Browser navigation history
- Function call stack
- Stack of plates
- Expression evaluation

### Important Methods

| Method | Purpose |
|---|---|
| `push()` | Adds an element to the top |
| `pop()` | Removes and returns top element |
| `peek()` | Returns top element |
| `empty()` | Checks whether empty |
| `search()` | Returns 1-based distance from top |

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Stack<Integer> stack = new Stack<>();

        stack.push(10);
        stack.push(20);
        stack.push(30);

        System.out.println(stack);

        System.out.println(stack.peek());

        System.out.println(stack.pop());

        System.out.println(stack);
    }
}
```

**Output**

```text
[10, 20, 30]
30
30
[10, 20]
```

### Dry Run

| Operation | Stack, bottom to top | Returned value |
|---|---|---|
| push(10) | [10] | 10 |
| push(20) | [10, 20] | 20 |
| push(30) | [10, 20, 30] | 30 |
| peek() | [10, 20, 30] | 30 |
| pop() | [10, 20] | 30 |

### Modern Recommended Approach

```java
Deque<Integer> stack = new ArrayDeque<>();

stack.push(10);
stack.push(20);
stack.push(30);

System.out.println(stack.pop());
```

Use ArrayDeque for most modern stack implementations.
