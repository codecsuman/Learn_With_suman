---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-12-callable-and-future",
  "slug": "12-callable-and-future",
  "title": "11.12 Callable and Future",
  "order": 30,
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
## 11.12 Callable and Future

### Callable

`Callable` represents a task that returns a result and can throw a checked exception.

### Future

A `Future` represents the result of an asynchronous computation.

### Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args)
            throws Exception {

        ExecutorService executor =
            Executors.newSingleThreadExecutor();

        try {

            Callable<Integer> task = () -> {

                Thread.sleep(1000);

                return 10 + 20;
            };

            Future<Integer> future =
                executor.submit(task);

            System.out.println("Task submitted");

            int result = future.get();

            System.out.println(result);

        } finally {
            executor.shutdown();
        }
    }
}
```

**Output**

```text
Task submitted
30
```

### Step-by-step execution

1. Create an ExecutorService.
2. Create a Callable task.
3. Submit the task.
4. Receive a Future.
5. The worker executes the task.
6. `future.get()` waits if necessary.
7. The result is returned.

### Runnable vs Callable

| Runnable | Callable |
|---|---|
| `run()` | `call()` |
| Returns void | Returns a value |
| Cannot declare checked exceptions in `run()` | Can throw checked exceptions |
| Suitable for actions | Suitable for computations |

### Future methods

```java
future.get();

future.isDone();

future.isCancelled();

future.cancel(true);

future.get(5, TimeUnit.SECONDS);
```

Cancellation with `true` requests interruption. It does not guarantee that a running task immediately stops.
