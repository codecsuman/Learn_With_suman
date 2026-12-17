---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-11-thread-pool",
  "slug": "11-thread-pool",
  "title": "11.11 Thread Pool",
  "order": 29,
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
## 11.11 Thread Pool

### What is a Thread Pool?

A thread pool manages a group of worker threads that execute submitted tasks.

```mermaid
flowchart TD
    A[Submitted tasks] --> B[Task queue]
    B --> C[Worker thread 1]
    B --> D[Worker thread 2]
    B --> E[Worker thread 3]
    C --> F[Completed tasks]
    D --> F
    E --> F
```

### Types of thread pools

#### Fixed Thread Pool

```java
ExecutorService executor =
    Executors.newFixedThreadPool(5);
```

Uses up to five worker threads with an unbounded task queue.

#### Cached Thread Pool

```java
ExecutorService executor =
    Executors.newCachedThreadPool();
```

Reuses idle threads and creates additional threads when needed. Its thread count can grow significantly.

#### Single Thread Executor

```java
ExecutorService executor =
    Executors.newSingleThreadExecutor();
```

Executes tasks sequentially using one worker.

#### Scheduled Thread Pool

```java
ScheduledExecutorService executor =
    Executors.newScheduledThreadPool(2);
```

Used for delayed and periodic tasks.

```java
executor.schedule(
    () -> System.out.println("Task executed"),
    5,
    TimeUnit.SECONDS
);

executor.shutdown();
```

### Benefits

- Thread reuse
- Controlled concurrency
- Reduced thread creation overhead
- Centralized task management

For production systems, consider bounded queues and appropriate rejection policies to prevent excessive resource usage.
