---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-callable-and-future-71a3d8ef65",
  "slug": "callable-and-future",
  "title": "Callable and Future",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3460,
  "sourceEndLine": 3495,
  "sourceHeading": "Callable and Future"
}
---
### 11.12 Callable and Future

Runnable cannot directly return a result through its run() method.

Callable returns a value and may declare checked exceptions.

```java
Callable<Integer> task = () -> {

    return 10 + 20;
};

```

ExecutorService executor =

```java
    Executors.newSingleThreadExecutor();

try {

    Future<Integer> future = executor.submit(task);

    System.out.println(future.get());

} finally {

    executor.shutdown();
}
```

The containing method must handle or declare InterruptedException and ExecutionException.

Output: 30
Future methods

| Method | Purpose |
| --- | --- |
| get() | Wait for result |
| get(timeout, unit) | Wait with timeout |
| isDone() | Check completion |
| cancel() | Attempt cancellation |
| isCancelled() | Check cancellation |
| Runnable | Callable |
| run() | call() |
| Returns void | Returns result |
| Cannot declare checked exceptions in run | Can declare checked exceptions |
