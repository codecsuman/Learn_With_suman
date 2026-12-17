---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-virtual-threads-d0a7153922",
  "slug": "virtual-threads",
  "title": "Virtual threads",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3580,
  "sourceEndLine": 3649,
  "sourceHeading": "Virtual Threads"
}
---
### 11.15 Virtual Threads

Virtual threads became a finalized feature in Java 21.

Unlike traditional platform threads, virtual threads are scheduled by the JVM onto a smaller set of carrier threads.

They are designed to make large numbers of concurrent blocking tasks more scalable.
Creating a virtual thread
Thread thread = Thread.startVirtualThread(() -&gt; {


```java
    System.out.println("Virtual thread running");
});

thread.join();
```

Virtual thread executor

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        try (ExecutorService executor =
                 Executors.newVirtualThreadPerTaskExecutor()) {

            for (int i = 1; i <= 10; i++) {

                int taskId = i;

                executor.submit(() -> {

                    System.out.println("Task " + taskId);
                });
            }
        }
    }
}
```

Many independent virtual threadsVT 1
VT 2
VT 3
VT 4
VT 5
VT 6
VT 7
VT 8
VT 9
VT 10
VT 11
VT 12
↓ JVM scheduling and mounting
Carrier 1
Carrier 2
Carrier 3
↓
Operating system threads and CPU
Platform threads vs Virtual threads

| Platform threads | Virtual threads |
| --- | --- |
| Typically tied to OS threads | Managed by JVM over carrier threads |
| Higher cost per thread | Designed to be lightweight |
| Pools commonly used | Usually one virtual thread per task |
| Suitable for CPU and I/O work | Particularly beneficial for blocking I/O concurrency |

Important points
- Virtual threads do not make an individual CPU-bound task calculate faster.
- They do not eliminate race conditions or deadlocks.
- Synchronization and thread safety still matter.
- Database connection limits, rate limits and other resource constraints still need management.
Real-world use cases
- HTTP request processing.
- Concurrent database calls.
- Network I/O.
- Backend API services.
- Applications handling many independent blocking tasks.
