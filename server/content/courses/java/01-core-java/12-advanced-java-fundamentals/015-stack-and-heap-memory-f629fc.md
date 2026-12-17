---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-stack-and-heap-memory-f629fcfa4b",
  "slug": "stack-and-heap-memory",
  "title": "Stack and heap memory",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4487,
  "sourceEndLine": 4527,
  "sourceHeading": "Stack and Heap Memory"
}
---
### 12.15 Stack and Heap Memory

Stack memory
Each thread has its own JVM stack containing method invocation frames.


### Frames contain:

- Local variables.
- Operand stack.
- Method execution-related information.
Heap memory
The heap is shared among Java threads and is the logical runtime area for objects and arrays.

```java
class Student {

    int marks = 90;
}

public class Main {

    public static void main(String[] args) {

        int number = 10;

        Student student = new Student();
    }
}
```

Conceptual JVM memory model. The local reference is part of a frame, while the referenced object&#x27;s instance field belongs to the object. JVM optimizations may change the physical allocation.
Stack vs Heap

| Stack | Heap |
| --- | --- |
| Per-thread | Shared across threads |
| Stores method frames | Stores objects and arrays |
| Frame removed when method returns | Memory reclaimed by garbage collector |
| StackOverflowError when exhausted | OutOfMemoryError if heap cannot satisfy allocation |

StackOverflowError example

```java
static void recursive() {

    recursive();
}
```

Unbounded recursion can exhaust the thread stack.
OutOfMemoryError
Can occur when the JVM cannot allocate required memory.

It is not restricted to the Java object heap; other JVM memory areas and native resources can also cause it.
