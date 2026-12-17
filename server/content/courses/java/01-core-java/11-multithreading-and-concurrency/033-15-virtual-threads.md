---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-15-virtual-threads",
  "slug": "15-virtual-threads",
  "title": "11.15 Virtual Threads",
  "order": 33,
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
## 11.15 Virtual Threads

### What are Virtual Threads?

Virtual threads are lightweight Java threads managed by the JVM.

They became a standard feature in Java 21 and are especially useful for applications handling many concurrent blocking operations.

### Creating a virtual thread

```java
public class Main {

    public static void main(String[] args)
            throws InterruptedException {

        Thread thread = Thread.startVirtualThread(() -> {

            System.out.println("Virtual thread running");

            System.out.println(
                Thread.currentThread().isVirtual()
            );
        });

        thread.join();
    }
}
```

**Output**

```text
Virtual thread running
true
```

### Virtual thread ExecutorService

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        try (ExecutorService executor =
                 Executors.newVirtualThreadPerTaskExecutor()) {

            for (int i = 1; i <= 1000; i++) {

                int taskId = i;

                executor.submit(() -> {

                    Thread.sleep(100);

                    return taskId;
                });
            }
        }

        System.out.println("Tasks finished");
    }
}
```

### Platform threads vs Virtual threads

| Platform threads | Virtual threads |
|---|---|
| Generally backed by OS threads | Scheduled by JVM onto carrier threads |
| More expensive per thread | Lightweight |
| Usually managed through limited pools | Commonly created per task |
| Useful for general workloads | Especially useful for blocking I/O |
| Limited by OS thread resources | Can support much larger concurrency |

Virtual threads do not make CPU-intensive calculations inherently faster. Database connections, external APIs and other limited resources still require appropriate concurrency controls.
