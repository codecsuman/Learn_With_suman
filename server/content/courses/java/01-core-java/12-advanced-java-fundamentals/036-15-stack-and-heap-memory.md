---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-15-stack-and-heap-memory",
  "slug": "15-stack-and-heap-memory",
  "title": "12.15 Stack and Heap Memory",
  "order": 36,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "intermediate"
}
---
## 12.15 Stack and Heap Memory

### Stack Memory

Each Java thread has its own JVM stack used for method execution.

A stack frame contains information such as

- Local variables
- Method parameters
- Operand stack
- Method return information
- Object references held in local variables

### Heap Memory

The heap is a shared runtime memory area used for objects and arrays in the JVM's conceptual execution model.

### Example

```java
class Student {

    int id;
    String name;
}

public class Main {

    public static void main(String[] args) {

        int number = 10;

        Student student = new Student();

        student.id = 101;

        student.name = "Suman";
    }
}
```

### Conceptual memory representation

```mermaid
flowchart TD
    A["Main thread stack"] --> B["main method frame"]
    B --> C["number = 10"]
    B --> D["student reference"]
    D --> E["Student object in heap"]
    E --> F["id = 101"]
    E --> G["name reference"]
    G --> H["String object Suman"]
```

The JVM can optimize physical memory allocation internally.

### Stack vs Heap

| Feature | Stack | Heap |
|---|---|---|
| Ownership | Per thread | Shared across threads |
| Stores | Method frames and local values | Objects and arrays |
| Management | Method execution | Garbage collection |
| Lifetime | Generally linked to method execution | Linked to reachability |
| Common error | StackOverflowError | OutOfMemoryError |

### StackOverflowError

```java
public static void recursive() {
    recursive();
}
```

Calling this method repeatedly creates new method frames without reaching a base case, eventually exhausting the stack.

### OutOfMemoryError

This can occur when the JVM cannot allocate required memory, including when the heap is exhausted by retained objects.
