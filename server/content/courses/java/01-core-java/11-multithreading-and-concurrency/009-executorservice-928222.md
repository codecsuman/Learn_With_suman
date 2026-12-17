---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-executorservice-9282223cf4",
  "slug": "executorservice",
  "title": "ExecutorService",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3396,
  "sourceEndLine": 3434,
  "sourceHeading": "ExecutorService"
}
---
### 11.10 ExecutorService

ExecutorService manages task execution without requiring developers to create and manage every thread manually.

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        ExecutorService executor =
            Executors.newFixedThreadPool(2);

        try {

            executor.submit(() -> {

                System.out.println("Task 1");
            });

            executor.submit(() -> {

                System.out.println("Task 2");
            });

        } finally {

            executor.shutdown();
        }
    }
}
```

Important methods

| Method | Purpose |
| --- | --- |
| execute() | Execute Runnable task |
| submit() | Submit task and return Future |
| shutdown() | Stop accepting new tasks; finish submitted tasks |
| shutdownNow() | Attempt to interrupt running tasks and return queued tasks |
| awaitTermination() | Wait for termination |
| invokeAll() | Submit multiple Callable tasks |
| invokeAny() | Return one successfully completed result |

shutdownNow() attempts interruption; it cannot guarantee that every running task stops.
