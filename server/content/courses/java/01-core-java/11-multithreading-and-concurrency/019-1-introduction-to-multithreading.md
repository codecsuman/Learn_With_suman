---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-1-introduction-to-multithreading",
  "slug": "1-introduction-to-multithreading",
  "title": "11.1 Introduction to Multithreading",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Multithreading"
  ],
  "role": "lesson",
  "topicGroup": "Multithreading and Concurrency",
  "difficulty": "beginner"
}
---
## 11.1 Introduction to Multithreading

### What is a Process?

A process is a running instance of a program.

Examples include a running browser, Java application or code editor.

### What is a Thread?

A thread is an independent path of execution inside a process.

Multiple threads within the same Java application can share objects while maintaining separate execution stacks.

### Example

An e-commerce application may perform several tasks concurrently.

- Process payments
- Send confirmation emails
- Update inventory
- Generate invoices
- Handle customer requests

### Process vs Thread

| Process | Thread |
|---|---|
| Independent execution environment | Execution unit inside a process |
| Generally has separate memory | Shares process memory |
| More expensive to create | Generally less expensive |
| Communication is more complex | Can communicate through shared objects |
| Stronger isolation | Less isolation |

### Concurrency vs Parallelism

| Concurrency | Parallelism |
|---|---|
| Multiple tasks make progress during overlapping periods | Multiple tasks execute simultaneously |
| Possible on a single CPU core | Requires multiple execution resources |
| Focuses on managing tasks | Focuses on simultaneous execution |
