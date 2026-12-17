---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-module-11-interview-questions-and-answers-4e11e8b8b8",
  "slug": "module-11-interview-questions-and-answers",
  "title": "Module 11 — Interview Questions and Answers",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "reference",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3676,
  "sourceEndLine": 3697,
  "sourceHeading": "Module 11 — Interview Questions and Answers"
}
---
Module 11 — Interview Questions and Answers

| Question | Answer |
| --- | --- |
| How many official thread states exist? | Six. |
| Difference between start and run? | start creates a new execution thread; run is a direct method invocation. |
| Can a thread be restarted? | No. |
| Does sleep release locks? | No. |
| Does wait release locks? | It releases the monitor on which wait is called. |
| What is a race condition? | Incorrect behavior dependent on execution timing. |
| Is count++ atomic? | No. |
| What is deadlock? | Threads permanently waiting for resources held by each other. |
| What does volatile guarantee? | Visibility and ordering for accesses to the volatile variable. |
| Does volatile guarantee atomic increment? | No. |
| What is CAS? | An atomic conditional update: compare-and-set. |
| Why use a thread pool? | Reuse and manage execution resources. |
| Difference between execute and submit? | submit returns a Future; execute does not. |
| Difference between Runnable and Callable? | Callable returns a result and supports checked exceptions. |
| What is CompletableFuture? | A future supporting asynchronous composition and completion stages. |
| Can ConcurrentHashMap store null? | No, neither keys nor values. |
| Are ConcurrentHashMap iterations snapshot-based? | Not generally; they are weakly consistent. |
| What are virtual threads? | Lightweight JVM-managed threads designed for high-concurrency workloads. |
| Are virtual threads faster for CPU calculations? | Not inherently. |
| What is thread safety? | Correct behavior under permitted concurrent access. |
