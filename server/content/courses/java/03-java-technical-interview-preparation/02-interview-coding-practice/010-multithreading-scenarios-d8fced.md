---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-interview-cod-multithreading-scenarios-d8fced883f",
  "slug": "multithreading-scenarios",
  "title": "Multithreading scenarios",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18612,
  "sourceEndLine": 18637,
  "sourceHeading": "Multithreading scenarios"
}
---
### 10. Multithreading scenarios

Scenario: Two threads increment the same counter

```java
import java.util.concurrent.atomic.AtomicInteger;

class Counter {

    private final AtomicInteger count =
            new AtomicInteger(0);

    void increment() {
        count.incrementAndGet();
    }

    int getCount() {
        return count.get();
    }
}
```


### Practise:

- Producer-consumer problem using BlockingQueue.
- Race condition prevention.
- Deadlock identification and prevention.
- Thread pool execution.
- Thread-safe bank account updates.
- Concurrent HashMap operations.
- Asynchronous tasks using CompletableFuture.
- Printing odd and even numbers using two threads.
