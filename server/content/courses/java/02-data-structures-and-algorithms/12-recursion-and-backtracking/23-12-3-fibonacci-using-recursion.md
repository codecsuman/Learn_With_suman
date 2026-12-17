---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-3-fibonacci-using-recursion",
  "slug": "12-3-fibonacci-using-recursion",
  "title": "12.3 Fibonacci Using Recursion",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Recursion and Backtracking",
  "difficulty": "beginner"
}
---
## 12.3 Fibonacci Using Recursion

```java
static int fibonacci(int n) {

    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1)
         + fibonacci(n - 2);
}
```

```mermaid
flowchart TD
    A["fib(4)"] --> B["fib(3)"]
    A --> C["fib(2)"]
    B --> D["fib(2)"]
    B --> E["fib(1)"]
    C --> F["fib(1)"]
    C --> G["fib(0)"]
    D --> H["fib(1)"]
    D --> I["fib(0)"]
```

Notice that `fib(2)` is calculated repeatedly.

This introduces the need for Dynamic Programming.

- Time — O(2ⁿ) upper bound
- Space — O(n)
