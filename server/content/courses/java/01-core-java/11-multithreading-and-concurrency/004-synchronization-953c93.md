---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-synchronization-953c9329de",
  "slug": "synchronization",
  "title": "Synchronization",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3190,
  "sourceEndLine": 3261,
  "sourceHeading": "Synchronization"
}
---
### 11.5 Synchronization

Synchronization controls access to shared resources and helps prevent incorrect concurrent modifications.
Problem without synchronization

```java
class Counter {

    int count = 0;

    void increment() {

        count++;
    }
}
```

The operation count++ is not atomic. It involves reading, calculating and writing.

If two threads perform it simultaneously, updates can be lost.
Synchronized method

```java
class Counter {

    private int count = 0;

    public synchronized void increment() {

        count++;
    }

    public synchronized int getCount() {

        return count;
    }
}
```

Complete example

```java
public class Main {

    public static void main(String[] args)
            throws InterruptedException {

        Counter counter = new Counter();

        Runnable task = () -> {

            for (int i = 0; i < 1000; i++) {

                counter.increment();
            }
        };

        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);

        t1.start();
        t2.start();

        t1.join();
        t2.join();

        System.out.println(counter.getCount());
    }
}
```


### Output:

2000
Synchronized block
synchronized (this) {

    count++;
}
A synchronized block allows you to restrict the critical section instead of synchronizing an entire method.
Instance vs static synchronization

| Type | Lock |
| --- | --- |
| Instance synchronized method | Current object |
| Static synchronized method | Class&#x27;s Class object |
| Synchronized block | Specified object |

Synchronization also establishes memory visibility guarantees between threads using the same lock.
