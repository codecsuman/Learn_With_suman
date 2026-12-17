---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-thread-pool-0b4be5a6a5",
  "slug": "thread-pool",
  "title": "Thread pool",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3435,
  "sourceEndLine": 3459,
  "sourceHeading": "Thread Pool"
}
---
### 11.11 Thread Pool

A thread pool maintains reusable worker threads that process submitted tasks.
Thread pool architecture
T1
T2
T3
T4
T5
↓ Submitted tasks
Task queue
↓ Assign available workers
Worker 1
Worker 2
Worker 3
↓
Results / completed tasks
Common executor types

| Executor | Use |
| --- | --- |
| newFixedThreadPool(n) | Fixed number of workers |
| newCachedThreadPool() | Reuses and creates workers as needed |
| newSingleThreadExecutor() | Sequential task execution |
| newScheduledThreadPool(n) | Scheduled tasks |
| newWorkStealingPool() | Work-stealing execution |
| newVirtualThreadPerTaskExecutor() | One virtual thread per task |

For production systems that need strict limits, configure a ThreadPoolExecutor with an appropriate bounded queue and rejection policy.
