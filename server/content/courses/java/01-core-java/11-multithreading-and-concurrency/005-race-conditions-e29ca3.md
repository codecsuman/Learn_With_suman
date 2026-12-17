---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-race-conditions-e29ca3c6f5",
  "slug": "race-conditions",
  "title": "Race conditions",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3262,
  "sourceEndLine": 3281,
  "sourceHeading": "Race Conditions"
}
---
### 11.6 Race Conditions

A race condition occurs when the correctness of an operation depends on the order or timing of concurrent executions.

### Example

Two threads increment the same variable initialized to zero.
Race condition dry run
Thread AWaiting
Thread BWaiting
Shared count0
Both threads are ready.
ResetPreviousNext step
Expected count: 2.

Possible actual count without synchronization: 1.
Solutions
- Synchronized methods and blocks.
- Atomic variables.
- Explicit locks.
- Thread confinement.
- Immutable data.
- Concurrent collections.
