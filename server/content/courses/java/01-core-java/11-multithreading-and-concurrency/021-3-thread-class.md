---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-3-thread-class",
  "slug": "3-thread-class",
  "title": "11.3 Thread Class",
  "order": 21,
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
## 11.3 Thread Class

Java provides the `Thread` class to create and manage threads.

### Creating a thread by extending Thread

```java
class MyThread extends Thread {

    @Override
    public void run() {

        for (int i = 1; i <= 5; i++) {
            System.out.println("Thread: " + i);
        }
    }
}

public class Main {

    public static void main(String[] args) {

        MyThread thread = new MyThread();

        thread.start();

        System.out.println("Main thread");
    }
}
```

**Possible output**

```text
Main thread
Thread: 1
Thread: 2
Thread: 3
Thread: 4
Thread: 5
```

The execution order can change.

### Important Thread methods

| Method | Purpose |
|---|---|
| `start()` | Start a new thread |
| `run()` | Define the task |
| `sleep()` | Pause the current thread temporarily |
| `join()` | Wait for another thread to finish |
| `interrupt()` | Request interruption |
| `isAlive()` | Check whether execution is active |
| `getName()` | Get thread name |
| `setName()` | Set thread name |
| `getState()` | Get thread state |
| `currentThread()` | Get currently executing thread |
| `yield()` | Suggest that the scheduler allow another thread to run |

### `start()` vs `run()`

| `start()` | `run()` |
|---|---|
| Starts a new thread | Executes as an ordinary method when called directly |
| JVM schedules execution | Current thread executes the method |
| Can be called once per Thread object | Can be called like a normal method |

Calling `start()` twice on the same thread throws `IllegalThreadStateException`.
