---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-5-race-conditions",
  "slug": "5-race-conditions",
  "title": "11.5 Race Conditions",
  "order": 23,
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
## 11.5 Race Conditions

### What is a Race Condition?

A race condition occurs when the correctness of a program depends on the unpredictable timing or execution order of multiple threads.

### Example

```java
class Counter {

    int count = 0;

    void increment() {
        count++;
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

        System.out.println(counter.count);
    }
}
```

**Expected result**

```text
20000
```

**Possible actual result**

```text
16452
```

It might also produce `20000` depending on scheduling.

### Why does this happen?

The operation

```java
count++;
```

involves three logical steps.

1. Read the current value.
2. Add one.
3. Write the updated value.

### Dry run

Suppose `count = 5`.

| Step | Thread 1 | Thread 2 | Shared count |
|---|---|---|---:|
| 1 | Reads 5 | — | 5 |
| 2 | — | Reads 5 | 5 |
| 3 | Calculates 6 | — | 5 |
| 4 | — | Calculates 6 | 5 |
| 5 | Writes 6 | — | 6 |
| 6 | — | Writes 6 | 6 |

Expected result is `7`, but the actual result is `6`.

One increment has been lost.
