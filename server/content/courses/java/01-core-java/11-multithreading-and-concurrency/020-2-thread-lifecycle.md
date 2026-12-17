---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-2-thread-lifecycle",
  "slug": "2-thread-lifecycle",
  "title": "11.2 Thread Lifecycle",
  "order": 20,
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
## 11.2 Thread Lifecycle

Java defines six thread states.

```mermaid
flowchart TD
    A[NEW] -->|start| B[RUNNABLE]
    B -->|Monitor unavailable| C[BLOCKED]
    C -->|Monitor acquired| B
    B -->|Wait or join| D[WAITING]
    D -->|Wake up and resume| B
    B -->|Sleep or timed wait| E[TIMED_WAITING]
    E -->|Time expires and resume| B
    B -->|Execution finishes| F[TERMINATED]
```

This diagram simplifies monitor reacquisition after waiting.

### 1. NEW

A thread object has been created, but `start()` has not been called.

```java
Thread thread = new Thread();
```

### 2. RUNNABLE

The thread is executing or eligible to execute.

```java
thread.start();
```

### 3. BLOCKED

A thread is waiting to acquire a monitor lock required to enter a synchronized block or method.

### 4. WAITING

A thread is waiting indefinitely for another action.

Common methods include

```java
object.wait();
thread.join();
```

### 5. TIMED_WAITING

A thread waits for a specified period.

```java
Thread.sleep(1000);
```

### 6. TERMINATED

The thread has completed execution or exited because of an uncaught exception.

### Lifecycle program

```java
public class Main {

    public static void main(String[] args)
            throws InterruptedException {

        Thread thread = new Thread(() -> {
            System.out.println("Task executing");
        });

        System.out.println(thread.getState());

        thread.start();

        thread.join();

        System.out.println(thread.getState());
    }
}
```

**Output**

```text
NEW
Task executing
TERMINATED
```
