---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-volatile-keyword-17718dc43d",
  "slug": "volatile-keyword",
  "title": "Volatile keyword",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3329,
  "sourceEndLine": 3361,
  "sourceHeading": "Volatile Keyword"
}
---
### 11.8 Volatile Keyword

The volatile keyword provides visibility guarantees for reads and writes of a shared variable.

```java
class Worker implements Runnable {

    private volatile boolean running = true;

    @Override
    public void run() {

        while (running) {

            // Perform work
        }

        System.out.println("Worker stopped");
    }

    public void stop() {

        running = false;
    }
}
```

A write to a volatile variable becomes visible to a subsequent read of that same variable according to the Java memory model.
Important limitation
volatile int count = 0;

count++;
This increment is still not atomic.

| Volatile | Synchronized |
| --- | --- |
| Visibility and ordering guarantees | Visibility, ordering and mutual exclusion |
| No exclusive locking by itself | Acquires a monitor lock |
| Suitable for independent flags/state | Suitable for compound operations |
| Does not make increment atomic | Can protect increment |
