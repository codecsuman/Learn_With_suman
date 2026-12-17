---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-7-deadlock",
  "slug": "7-deadlock",
  "title": "11.7 Deadlock",
  "order": 25,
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
## 11.7 Deadlock

### What is a Deadlock?

A deadlock occurs when threads wait indefinitely for resources held by one another.

### Example situation

```mermaid
flowchart TD
    A[Thread 1] -->|Holds| B[Lock A]
    A -->|Waits for| C[Lock B]
    D[Thread 2] -->|Holds| C
    D -->|Waits for| B
```

Neither thread can complete while both locks remain held.

### Deadlock-prone code

```java
final Object lockA = new Object();
final Object lockB = new Object();

Thread t1 = new Thread(() -> {

    synchronized (lockA) {

        synchronized (lockB) {
            System.out.println("Thread 1");
        }
    }
});

Thread t2 = new Thread(() -> {

    synchronized (lockB) {

        synchronized (lockA) {
            System.out.println("Thread 2");
        }
    }
});
```

If started concurrently, these threads can deadlock because they acquire locks in opposite orders.

### How to prevent deadlock

- Acquire locks in a consistent order.
- Avoid unnecessary nested locking.
- Keep critical sections short.
- Use timed `tryLock()` where appropriate.
- Avoid calling unknown external code while holding locks.

### Corrected approach

Both threads should acquire `lockA` before `lockB`.

```java
synchronized (lockA) {

    synchronized (lockB) {
        System.out.println("Safe execution");
    }
}
```

### Deadlock vs Starvation vs Livelock

| Problem | Meaning |
|---|---|
| Deadlock | Threads wait indefinitely for each other |
| Starvation | A thread repeatedly fails to obtain resources |
| Livelock | Threads remain active but fail to make progress |
