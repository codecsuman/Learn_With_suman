---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-9-atomic-variables",
  "slug": "9-atomic-variables",
  "title": "11.9 Atomic Variables",
  "order": 27,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Multithreading"
  ],
  "role": "lesson",
  "topicGroup": "Multithreading and Concurrency",
  "difficulty": "intermediate"
}
---
## 11.9 Atomic Variables

Atomic variables provide thread-safe operations on individual values.

Package

```java
import java.util.concurrent.atomic.*;
```

### Common atomic classes

| Class | Purpose |
|---|---|
| AtomicInteger | Thread-safe integer operations |
| AtomicLong | Thread-safe long operations |
| AtomicBoolean | Thread-safe boolean operations |
| AtomicReference | Thread-safe reference updates |
| LongAdder | High-contention counting |

### Example

```java
import java.util.concurrent.atomic.AtomicInteger;

public class Main {

    public static void main(String[] args)
            throws InterruptedException {

        AtomicInteger count = new AtomicInteger(0);

        Runnable task = () -> {

            for (int i = 0; i < 10000; i++) {
                count.incrementAndGet();
            }
        };

        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);

        t1.start();
        t2.start();

        t1.join();
        t2.join();

        System.out.println(count.get());
    }
}
```

**Output**

```text
20000
```

### Important methods

| Method | Purpose |
|---|---|
| `get()` | Read current value |
| `set()` | Set value |
| `incrementAndGet()` | Increment and return new value |
| `getAndIncrement()` | Return old value and increment |
| `decrementAndGet()` | Decrement and return new value |
| `addAndGet()` | Add and return result |
| `compareAndSet()` | Update when the expected value matches |

### Compare and Set (CAS)

```java
AtomicInteger number = new AtomicInteger(10);

boolean updated = number.compareAndSet(10, 20);

System.out.println(updated);
System.out.println(number.get());
```

**Output**

```text
true
20
```

CAS compares the current value with an expected value and atomically updates it when they match.
