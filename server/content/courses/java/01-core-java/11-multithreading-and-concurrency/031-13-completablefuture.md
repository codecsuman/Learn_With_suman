---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-13-completablefuture",
  "slug": "13-completablefuture",
  "title": "11.13 CompletableFuture",
  "order": 31,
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
## 11.13 CompletableFuture

### What is CompletableFuture?

`CompletableFuture` supports asynchronous programming, task chaining, result combination and exception handling.

### Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        CompletableFuture<Integer> future =
            CompletableFuture.supplyAsync(() -> 10)

                .thenApply(number -> number * 2)

                .thenApply(number -> number + 5);

        System.out.println(future.join());
    }
}
```

**Output**

```text
25
```

### Dry run

| Stage | Operation | Result |
|---|---|---:|
| `supplyAsync()` | Return 10 | 10 |
| `thenApply()` | Multiply by 2 | 20 |
| `thenApply()` | Add 5 | 25 |
| `join()` | Retrieve result | 25 |

### Combining asynchronous tasks

```java
CompletableFuture<Integer> first =
    CompletableFuture.supplyAsync(() -> 10);

CompletableFuture<Integer> second =
    CompletableFuture.supplyAsync(() -> 20);

CompletableFuture<Integer> result =
    first.thenCombine(second, Integer::sum);

System.out.println(result.join());
```

**Output**

```text
30
```

### Exception handling

```java
CompletableFuture<Integer> result =
    CompletableFuture.supplyAsync(() -> {

        int divisor = 0;

        return 10 / divisor;

    }).exceptionally(error -> 0);

System.out.println(result.join());
```

**Output**

```text
0
```

### Important methods

| Method | Purpose |
|---|---|
| `runAsync()` | Execute an action asynchronously |
| `supplyAsync()` | Generate a result asynchronously |
| `thenApply()` | Transform a result |
| `thenAccept()` | Consume a result |
| `thenRun()` | Execute a following action |
| `thenCompose()` | Chain dependent asynchronous tasks |
| `thenCombine()` | Combine two results |
| `allOf()` | Wait for all supplied futures |
| `anyOf()` | Complete when any supplied future completes |
| `exceptionally()` | Recover from errors |
| `join()` | Retrieve the result |
