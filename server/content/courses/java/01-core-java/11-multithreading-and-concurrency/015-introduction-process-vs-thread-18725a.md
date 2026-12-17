---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-introduction-process-vs-thread-18725aa1dc",
  "slug": "introduction-process-vs-thread",
  "title": "Introduction: Process vs Thread",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3058,
  "sourceEndLine": 3084,
  "sourceHeading": "Introduction: Process vs Thread"
}
---
### 11.1 Introduction: Process vs Thread

Process
An independently executing program with its own memory space and resources.

Examples include a running browser, VS Code or a Java application.
Thread
A unit of execution within a process.

Multiple Java threads can perform different tasks while sharing objects in the same application&#x27;s heap.
Java application — JVM process
Thread 1
Own stack
Thread 2
Own stack
Thread 3
Own stack
↓　　↓　　↓
Shared heap memory
Objects and shared data

| Process | Thread |
| --- | --- |
| Own address space | Shares process address space |
| Generally heavier | Generally lighter |
| Communication often needs IPC | Can communicate through shared memory |
| Stronger isolation | Requires synchronization for shared data |

Concurrency vs Parallelism
- Concurrency: Multiple tasks make progress during overlapping periods.
- Parallelism: Multiple tasks execute simultaneously, typically on multiple processor cores.
