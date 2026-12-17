---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-thread-lifecycle-187003ea60",
  "slug": "thread-lifecycle",
  "title": "Thread lifecycle",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3085,
  "sourceEndLine": 3095,
  "sourceHeading": "Thread Lifecycle"
}
---
### 11.2 Thread Lifecycle

Java defines six official thread states through Thread.State.
Simplified state transitions. Java&#x27;s RUNNABLE state includes threads ready to execute and currently executing.

| State | Description |
| --- | --- |
| NEW | Thread created but not started |
| RUNNABLE | Ready or executing |
| BLOCKED | Waiting to acquire a monitor lock |
| WAITING | Waiting indefinitely for another action |
| TIMED_WAITING | Waiting for a specified period |
| TERMINATED | Execution completed |

A terminated thread cannot be started again.
