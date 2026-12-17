# Module 11: Multithreading and Concurrency

# 11.1 Introduction to Multithreading

## What is a Process?

A process is a running instance of a program.

Examples include a running browser, Java application or code editor.

## What is a Thread?

A thread is an independent path of execution inside a process.

Multiple threads within the same Java application can share objects while maintaining separate execution stacks.

## Example

An e-commerce application may perform several tasks concurrently.

- Process payments
- Send confirmation emails
- Update inventory
- Generate invoices
- Handle customer requests

## Process vs Thread

| Process | Thread |
|---|---|
| Independent execution environment | Execution unit inside a process |
| Generally has separate memory | Shares process memory |
| More expensive to create | Generally less expensive |
| Communication is more complex | Can communicate through shared objects |
| Stronger isolation | Less isolation |

## Concurrency vs Parallelism

| Concurrency | Parallelism |
|---|---|
| Multiple tasks make progress during overlapping periods | Multiple tasks execute simultaneously |
| Possible on a single CPU core | Requires multiple execution resources |
| Focuses on managing tasks | Focuses on simultaneous execution |

---

# 11.2 Thread Lifecycle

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

## 1. NEW

A thread object has been created, but `start()` has not been called.

```java
Thread thread = new Thread();
```

## 2. RUNNABLE

The thread is executing or eligible to execute.

```java
thread.start();
```

## 3. BLOCKED

A thread is waiting to acquire a monitor lock required to enter a synchronized block or method.

## 4. WAITING

A thread is waiting indefinitely for another action.

Common methods include

```java
object.wait();
thread.join();
```

## 5. TIMED_WAITING

A thread waits for a specified period.

```java
Thread.sleep(1000);
```

## 6. TERMINATED

The thread has completed execution or exited because of an uncaught exception.

## Lifecycle program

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

---

# 11.3 Thread Class

Java provides the `Thread` class to create and manage threads.

## Creating a thread by extending Thread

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

## Important Thread methods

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

## `start()` vs `run()`

| `start()` | `run()` |
|---|---|
| Starts a new thread | Executes as an ordinary method when called directly |
| JVM schedules execution | Current thread executes the method |
| Can be called once per Thread object | Can be called like a normal method |

Calling `start()` twice on the same thread throws `IllegalThreadStateException`.

---

# 11.4 Runnable Interface

`Runnable` is a functional interface used to represent a task that does not return a result.

## Example

```java
class MyTask implements Runnable {

    @Override
    public void run() {
        System.out.println("Task running");
    }
}

public class Main {

    public static void main(String[] args) {

        MyTask task = new MyTask();

        Thread thread = new Thread(task);

        thread.start();
    }
}
```

## Using lambda

```java
public class Main {

    public static void main(String[] args) {

        Runnable task = () -> {
            System.out.println("Task running");
        };

        Thread thread = new Thread(task);

        thread.start();
    }
}
```

## Thread vs Runnable

| Thread | Runnable |
|---|---|
| Class | Functional interface |
| Requires inheritance when extended | Implemented by a class or lambda |
| Combines task and execution mechanism | Separates task from execution mechanism |
| Limits other class inheritance | Allows extending another class |

Generally, prefer representing tasks using `Runnable` or `Callable` and managing their execution separately.

---

# 11.5 Race Conditions

## What is a Race Condition?

A race condition occurs when the correctness of a program depends on the unpredictable timing or execution order of multiple threads.

## Example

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

## Why does this happen?

The operation

```java
count++;
```

involves three logical steps.

1. Read the current value.
2. Add one.
3. Write the updated value.

## Dry run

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

---

# 11.6 Synchronization

Synchronization controls access to shared resources and provides memory visibility guarantees between threads using the same monitor.

## Synchronized method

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

## Complete example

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

## Synchronized block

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

## Static synchronization

```java
class Counter {

    static int count = 0;

    static synchronized void increment() {
        count++;
    }
}
```

A static synchronized method uses the class object's monitor.

## Types of synchronization

| Type | Lock |
|---|---|
| Synchronized instance method | Current object |
| Synchronized static method | Class object |
| Synchronized block | Specified object |

---

# 11.7 Deadlock

## What is a Deadlock?

A deadlock occurs when threads wait indefinitely for resources held by one another.

## Example situation

```mermaid
flowchart TD
    A[Thread 1] -->|Holds| B[Lock A]
    A -->|Waits for| C[Lock B]
    D[Thread 2] -->|Holds| C
    D -->|Waits for| B
```

Neither thread can complete while both locks remain held.

## Deadlock-prone code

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

## How to prevent deadlock

- Acquire locks in a consistent order.
- Avoid unnecessary nested locking.
- Keep critical sections short.
- Use timed `tryLock()` where appropriate.
- Avoid calling unknown external code while holding locks.

## Corrected approach

Both threads should acquire `lockA` before `lockB`.

```java
synchronized (lockA) {

    synchronized (lockB) {
        System.out.println("Safe execution");
    }
}
```

## Deadlock vs Starvation vs Livelock

| Problem | Meaning |
|---|---|
| Deadlock | Threads wait indefinitely for each other |
| Starvation | A thread repeatedly fails to obtain resources |
| Livelock | Threads remain active but fail to make progress |

---

# 11.8 Volatile Keyword

## What is volatile?

The `volatile` keyword provides visibility and ordering guarantees for shared variable access.

A write to a volatile variable becomes visible to subsequent reads of that variable by other threads.

## Example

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

## Important limitation

```java
volatile int count = 0;

count++;
```

This operation is still vulnerable to lost updates because incrementing consists of multiple steps.

## Volatile vs synchronized

| Feature | volatile | synchronized |
|---|---|---|
| Visibility | Yes | Yes |
| Mutual exclusion | No | Yes |
| Protects compound operations | No | Yes, when used correctly |
| Uses monitor locking | No | Yes |
| Common use | Status flags | Shared critical sections |

---

# 11.9 Atomic Variables

Atomic variables provide thread-safe operations on individual values.

Package

```java
import java.util.concurrent.atomic.*;
```

## Common atomic classes

| Class | Purpose |
|---|---|
| AtomicInteger | Thread-safe integer operations |
| AtomicLong | Thread-safe long operations |
| AtomicBoolean | Thread-safe boolean operations |
| AtomicReference | Thread-safe reference updates |
| LongAdder | High-contention counting |

## Example

```java
import java.util.concurrent.atomic.AtomicInteger;

public class Main {

    public static void main(String[] args)
            throws InterruptedException {

        AtomicInteger count = new AtomicInteger(0);

        Runnable task = () -> {

            for (int i = 0; i < 10000; i++) {
                count.incrementAndGet();
            }
        };

        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);

        t1.start();
        t2.start();

        t1.join();
        t2.join();

        System.out.println(count.get());
    }
}
```

**Output**

```text
20000
```

## Important methods

| Method | Purpose |
|---|---|
| `get()` | Read current value |
| `set()` | Set value |
| `incrementAndGet()` | Increment and return new value |
| `getAndIncrement()` | Return old value and increment |
| `decrementAndGet()` | Decrement and return new value |
| `addAndGet()` | Add and return result |
| `compareAndSet()` | Update when the expected value matches |

## Compare and Set (CAS)

```java
AtomicInteger number = new AtomicInteger(10);

boolean updated = number.compareAndSet(10, 20);

System.out.println(updated);
System.out.println(number.get());
```

**Output**

```text
true
20
```

CAS compares the current value with an expected value and atomically updates it when they match.

---

# 11.10 ExecutorService

## What is ExecutorService?

`ExecutorService` provides a higher-level mechanism for submitting and managing asynchronous tasks.

It handles task execution, result retrieval and shutdown.

## Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        ExecutorService executor =
            Executors.newFixedThreadPool(3);

        try {

            for (int i = 1; i <= 5; i++) {

                int taskId = i;

                executor.execute(() -> {

                    System.out.println(
                        "Task " + taskId + " executed by "
                        + Thread.currentThread().getName()
                    );
                });
            }

        } finally {
            executor.shutdown();
        }
    }
}
```

**Possible output**

```text
Task 1 executed by pool-1-thread-1
Task 2 executed by pool-1-thread-2
Task 3 executed by pool-1-thread-3
Task 4 executed by pool-1-thread-1
Task 5 executed by pool-1-thread-2
```

## Important methods

| Method | Purpose |
|---|---|
| `execute()` | Submit a Runnable task |
| `submit()` | Submit a task and return a Future |
| `shutdown()` | Stop accepting tasks and finish submitted tasks |
| `shutdownNow()` | Attempt to interrupt active tasks and return queued tasks |
| `awaitTermination()` | Wait for shutdown completion |
| `invokeAll()` | Execute multiple Callable tasks |
| `invokeAny()` | Return one successful result |

---

# 11.11 Thread Pool

## What is a Thread Pool?

A thread pool manages a group of worker threads that execute submitted tasks.

```mermaid
flowchart TD
    A[Submitted tasks] --> B[Task queue]
    B --> C[Worker thread 1]
    B --> D[Worker thread 2]
    B --> E[Worker thread 3]
    C --> F[Completed tasks]
    D --> F
    E --> F
```

## Types of thread pools

### Fixed Thread Pool

```java
ExecutorService executor =
    Executors.newFixedThreadPool(5);
```

Uses up to five worker threads with an unbounded task queue.

### Cached Thread Pool

```java
ExecutorService executor =
    Executors.newCachedThreadPool();
```

Reuses idle threads and creates additional threads when needed. Its thread count can grow significantly.

### Single Thread Executor

```java
ExecutorService executor =
    Executors.newSingleThreadExecutor();
```

Executes tasks sequentially using one worker.

### Scheduled Thread Pool

```java
ScheduledExecutorService executor =
    Executors.newScheduledThreadPool(2);
```

Used for delayed and periodic tasks.

```java
executor.schedule(
    () -> System.out.println("Task executed"),
    5,
    TimeUnit.SECONDS
);

executor.shutdown();
```

## Benefits

- Thread reuse
- Controlled concurrency
- Reduced thread creation overhead
- Centralized task management

For production systems, consider bounded queues and appropriate rejection policies to prevent excessive resource usage.

---

# 11.12 Callable and Future

## Callable

`Callable` represents a task that returns a result and can throw a checked exception.

## Future

A `Future` represents the result of an asynchronous computation.

## Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args)
            throws Exception {

        ExecutorService executor =
            Executors.newSingleThreadExecutor();

        try {

            Callable<Integer> task = () -> {

                Thread.sleep(1000);

                return 10 + 20;
            };

            Future<Integer> future =
                executor.submit(task);

            System.out.println("Task submitted");

            int result = future.get();

            System.out.println(result);

        } finally {
            executor.shutdown();
        }
    }
}
```

**Output**

```text
Task submitted
30
```

## Step-by-step execution

1. Create an ExecutorService.
2. Create a Callable task.
3. Submit the task.
4. Receive a Future.
5. The worker executes the task.
6. `future.get()` waits if necessary.
7. The result is returned.

## Runnable vs Callable

| Runnable | Callable |
|---|---|
| `run()` | `call()` |
| Returns void | Returns a value |
| Cannot declare checked exceptions in `run()` | Can throw checked exceptions |
| Suitable for actions | Suitable for computations |

## Future methods

```java
future.get();

future.isDone();

future.isCancelled();

future.cancel(true);

future.get(5, TimeUnit.SECONDS);
```

Cancellation with `true` requests interruption. It does not guarantee that a running task immediately stops.

---

# 11.13 CompletableFuture

## What is CompletableFuture?

`CompletableFuture` supports asynchronous programming, task chaining, result combination and exception handling.

## Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        CompletableFuture<Integer> future =
            CompletableFuture.supplyAsync(() -> 10)

                .thenApply(number -> number * 2)

                .thenApply(number -> number + 5);

        System.out.println(future.join());
    }
}
```

**Output**

```text
25
```

## Dry run

| Stage | Operation | Result |
|---|---|---:|
| `supplyAsync()` | Return 10 | 10 |
| `thenApply()` | Multiply by 2 | 20 |
| `thenApply()` | Add 5 | 25 |
| `join()` | Retrieve result | 25 |

## Combining asynchronous tasks

```java
CompletableFuture<Integer> first =
    CompletableFuture.supplyAsync(() -> 10);

CompletableFuture<Integer> second =
    CompletableFuture.supplyAsync(() -> 20);

CompletableFuture<Integer> result =
    first.thenCombine(second, Integer::sum);

System.out.println(result.join());
```

**Output**

```text
30
```

## Exception handling

```java
CompletableFuture<Integer> result =
    CompletableFuture.supplyAsync(() -> {

        int divisor = 0;

        return 10 / divisor;

    }).exceptionally(error -> 0);

System.out.println(result.join());
```

**Output**

```text
0
```

## Important methods

| Method | Purpose |
|---|---|
| `runAsync()` | Execute an action asynchronously |
| `supplyAsync()` | Generate a result asynchronously |
| `thenApply()` | Transform a result |
| `thenAccept()` | Consume a result |
| `thenRun()` | Execute a following action |
| `thenCompose()` | Chain dependent asynchronous tasks |
| `thenCombine()` | Combine two results |
| `allOf()` | Wait for all supplied futures |
| `anyOf()` | Complete when any supplied future completes |
| `exceptionally()` | Recover from errors |
| `join()` | Retrieve the result |

---

# 11.14 ConcurrentHashMap

## What is ConcurrentHashMap?

`ConcurrentHashMap` is a thread-safe map implementation designed for concurrent access.

```java
import java.util.concurrent.ConcurrentHashMap;
```

## Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        ConcurrentHashMap<Integer, String> map =
            new ConcurrentHashMap<>();

        map.put(1, "Java");

        map.put(2, "Python");

        map.putIfAbsent(1, "C++");

        System.out.println(map.get(1));
    }
}
```

**Output**

```text
Java
```

## Thread-safe frequency counting

```java
ConcurrentHashMap<String, Integer> map =
    new ConcurrentHashMap<>();

map.merge("Java", 1, Integer::sum);

map.merge("Java", 1, Integer::sum);

System.out.println(map.get("Java"));
```

**Output**

```text
2
```

## Important methods

- `putIfAbsent()`
- `compute()`
- `computeIfAbsent()`
- `computeIfPresent()`
- `merge()`
- `replace()`

## HashMap vs ConcurrentHashMap

| Feature | HashMap | ConcurrentHashMap |
|---|---|---|
| Thread-safe | No | Yes |
| Null key | One allowed | Not allowed |
| Null values | Allowed | Not allowed |
| Concurrent updates | Unsafe without coordination | Supported |
| Iterator | Fail-fast on a best-effort basis | Weakly consistent |

Individual thread-safe methods do not automatically make a sequence of operations atomic. Use methods such as `merge()` and `compute()` for compound updates.

---

# 11.15 Virtual Threads

## What are Virtual Threads?

Virtual threads are lightweight Java threads managed by the JVM.

They became a standard feature in Java 21 and are especially useful for applications handling many concurrent blocking operations.

## Creating a virtual thread

```java
public class Main {

    public static void main(String[] args)
            throws InterruptedException {

        Thread thread = Thread.startVirtualThread(() -> {

            System.out.println("Virtual thread running");

            System.out.println(
                Thread.currentThread().isVirtual()
            );
        });

        thread.join();
    }
}
```

**Output**

```text
Virtual thread running
true
```

## Virtual thread ExecutorService

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        try (ExecutorService executor =
                 Executors.newVirtualThreadPerTaskExecutor()) {

            for (int i = 1; i <= 1000; i++) {

                int taskId = i;

                executor.submit(() -> {

                    Thread.sleep(100);

                    return taskId;
                });
            }
        }

        System.out.println("Tasks finished");
    }
}
```

## Platform threads vs Virtual threads

| Platform threads | Virtual threads |
|---|---|
| Generally backed by OS threads | Scheduled by JVM onto carrier threads |
| More expensive per thread | Lightweight |
| Usually managed through limited pools | Commonly created per task |
| Useful for general workloads | Especially useful for blocking I/O |
| Limited by OS thread resources | Can support much larger concurrency |

Virtual threads do not make CPU-intensive calculations inherently faster. Database connections, external APIs and other limited resources still require appropriate concurrency controls.

---

# Module 11 — Practice Programming Questions

| No. | Problem | Difficulty |
|---|---|---|
| 1 | Create a thread using Thread class | Easy |
| 2 | Create a thread using Runnable | Easy |
| 3 | Print thread names and states | Easy |
| 4 | Demonstrate sleep and join | Easy |
| 5 | Print odd and even numbers alternately | Medium |
| 6 | Demonstrate a race condition | Easy |
| 7 | Fix a race condition using synchronization | Medium |
| 8 | Implement a thread-safe counter | Medium |
| 9 | Implement bank account withdrawals safely | Medium |
| 10 | Prevent deadlock using lock ordering | Medium |
| 11 | Implement producer-consumer using BlockingQueue | Medium |
| 12 | Implement a thread pool | Medium |
| 13 | Calculate factorial using Callable | Easy |
| 14 | Download simulated data asynchronously | Medium |
| 15 | Combine multiple CompletableFuture results | Medium |
| 16 | Count word frequency using ConcurrentHashMap | Medium |
| 17 | Implement a thread-safe Singleton | Medium |
| 18 | Implement a ticket booking simulation | Hard |
| 19 | Implement a bounded blocking queue | Hard |
| 20 | Compare virtual and platform threads | Medium |
