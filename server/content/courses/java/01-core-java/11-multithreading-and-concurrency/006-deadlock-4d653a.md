---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-deadlock-4d653a1069",
  "slug": "deadlock",
  "title": "Deadlock",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3282,
  "sourceEndLine": 3328,
  "sourceHeading": "Deadlock"
}
---
### 11.7 Deadlock

A deadlock occurs when threads wait indefinitely for resources held by each other.

### Example

Object lock1 = new Object();
Object lock2 = new Object();

Thread t1 = new Thread(() -&gt; {

    synchronized (lock1) {

        synchronized (lock2) {


```java
            System.out.println("Thread 1");
        }
    }
});

```

Thread t2 = new Thread(() -&gt; {

    synchronized (lock2) {

        synchronized (lock1) {


```java
            System.out.println("Thread 2");
        }
    }
});

t1.start();
t2.start();
```

This code can deadlock, depending on scheduling.
Four necessary conditions

### 1. Mutual exclusion.


### 2. Hold and wait.


### 3. No preemption.


### 4. Circular wait.

Prevention
- Acquire locks in a consistent order.
- Avoid unnecessary nested locks.
- Use ReentrantLock.tryLock() when appropriate.
- Keep critical sections small.
For the example above, both threads should acquire lock1 before lock2.
Deadlock vs Starvation vs Livelock

| Problem | Meaning |
| --- | --- |
| Deadlock | Threads are permanently waiting for one another |
| Starvation | A thread repeatedly fails to obtain required resources |
| Livelock | Threads remain active but make no useful progress |
