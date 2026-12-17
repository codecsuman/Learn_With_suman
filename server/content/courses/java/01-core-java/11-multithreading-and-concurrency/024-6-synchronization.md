---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-6-synchronization",
  "slug": "6-synchronization",
  "title": "11.6 Synchronization",
  "order": 24,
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
## 11.6 Synchronization

Synchronization controls access to shared resources and provides memory visibility guarantees between threads using the same monitor.

### Synchronized method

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

Only one thread at a time can execute synchronized instance methods protected by the same object's monitor.

### Complete example

```java
class Counter {

    private int count = 0;

    synchronized void increment() {
        count++;
    }

    synchronized int getCount() {
        return count;
    }
}

public class Main {

    public static void main(String[] args)
            throws InterruptedException {

        Counter counter = new Counter();

        Runnable task = () -> {

            for (int i = 0; i < 10000; i++) {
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

**Output**

```text
20000
```

### Synchronized block

```java
class Counter {

    private int count = 0;

    private final Object lock = new Object();

    void increment() {

        synchronized (lock) {
            count++;
        }
    }
}
```

Useful when only a specific section of code requires protection.

### Static synchronization

```java
class Counter {

    static int count = 0;

    static synchronized void increment() {
        count++;
    }
}
```

A static synchronized method uses the class object's monitor.

### Types of synchronization

| Type | Lock |
|---|---|
| Synchronized instance method | Current object |
| Synchronized static method | Class object |
| Synchronized block | Specified object |
