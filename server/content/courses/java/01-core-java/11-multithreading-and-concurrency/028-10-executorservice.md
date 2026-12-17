---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-10-executorservice",
  "slug": "10-executorservice",
  "title": "11.10 ExecutorService",
  "order": 28,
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
## 11.10 ExecutorService

### What is ExecutorService?

`ExecutorService` provides a higher-level mechanism for submitting and managing asynchronous tasks.

It handles task execution, result retrieval and shutdown.

### Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        ExecutorService executor =
            Executors.newFixedThreadPool(3);

        try {

            for (int i = 1; i <= 5; i++) {

                int taskId = i;

                executor.execute(() -> {

                    System.out.println(
                        "Task " + taskId + " executed by "
                        + Thread.currentThread().getName()
                    );
                });
            }

        } finally {
            executor.shutdown();
        }
    }
}
```

**Possible output**

```text
Task 1 executed by pool-1-thread-1
Task 2 executed by pool-1-thread-2
Task 3 executed by pool-1-thread-3
Task 4 executed by pool-1-thread-1
Task 5 executed by pool-1-thread-2
```

### Important methods

| Method | Purpose |
|---|---|
| `execute()` | Submit a Runnable task |
| `submit()` | Submit a task and return a Future |
| `shutdown()` | Stop accepting tasks and finish submitted tasks |
| `shutdownNow()` | Attempt to interrupt active tasks and return queued tasks |
| `awaitTermination()` | Wait for shutdown completion |
| `invokeAll()` | Execute multiple Callable tasks |
| `invokeAny()` | Return one successful result |
