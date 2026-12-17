---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-thread-class-4c4384fd56",
  "slug": "thread-class",
  "title": "Thread class",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3096,
  "sourceEndLine": 3155,
  "sourceHeading": "Thread Class"
}
---
### 11.3 Thread Class

One way to create a thread is by extending the Thread class.

```java
class MyThread extends Thread {

    @Override
    public void run() {

        for (int i = 1; i <= 5; i++) {

            System.out.println(
                Thread.currentThread().getName() + ": " + i
            );
        }
    }
}

public class Main {

    public static void main(String[] args) {

        MyThread t1 = new MyThread();
        MyThread t2 = new MyThread();

        t1.start();
        t2.start();
    }
}
```

The output order is not guaranteed because thread scheduling may differ between executions.
start() vs run()

```java
t1.start();
```

Starts a new thread and causes its run() method to execute.

```java
t1.run();
```

Calls the method directly on the current thread.
Important Thread methods

| Method | Purpose |
| --- | --- |
| start() | Start a new thread |
| run() | Define thread task |
| sleep() | Pause current thread |
| join() | Wait for another thread |
| interrupt() | Request interruption |
| isInterrupted() | Check interruption status |
| isAlive() | Check if thread has started and not terminated |
| getName() | Get thread name |
| getState() | Get thread state |
| currentThread() | Get current thread |

Joining a thread
Thread t = new Thread(() -&gt; {


```java
    System.out.println("Background task completed");
});

t.start();
t.join();

System.out.println("Main completed");
```

The containing method must handle or declare InterruptedException.
Important distinction
Thread.sleep() does not release a monitor lock already held by the thread.

Object.wait() releases the monitor of the object on which the thread waits.
