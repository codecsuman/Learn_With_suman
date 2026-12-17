---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-8-volatile-keyword",
  "slug": "8-volatile-keyword",
  "title": "11.8 Volatile Keyword",
  "order": 26,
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
## 11.8 Volatile Keyword

### What is volatile?

The `volatile` keyword provides visibility and ordering guarantees for shared variable access.

A write to a volatile variable becomes visible to subsequent reads of that variable by other threads.

### Example

```java
public class Main {

    private static volatile boolean running = true;

    public static void main(String[] args)
            throws InterruptedException {

        Thread worker = new Thread(() -> {

            while (running) {
                Thread.onSpinWait();
            }

            System.out.println("Thread stopped");
        });

        worker.start();

        Thread.sleep(1000);

        running = false;

        worker.join();
    }
}
```

**Output**

```text
Thread stopped
```

This example demonstrates visibility. Continuous spinning consumes CPU, so blocking mechanisms are often preferable in real applications.

### Important limitation

```java
volatile int count = 0;

count++;
```

This operation is still vulnerable to lost updates because incrementing consists of multiple steps.

### Volatile vs synchronized

| Feature | volatile | synchronized |
|---|---|---|
| Visibility | Yes | Yes |
| Mutual exclusion | No | Yes |
| Protects compound operations | No | Yes, when used correctly |
| Uses monitor locking | No | Yes |
| Common use | Status flags | Shared critical sections |
