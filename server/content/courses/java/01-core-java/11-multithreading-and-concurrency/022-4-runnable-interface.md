---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-4-runnable-interface",
  "slug": "4-runnable-interface",
  "title": "11.4 Runnable Interface",
  "order": 22,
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
## 11.4 Runnable Interface

`Runnable` is a functional interface used to represent a task that does not return a result.

### Example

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

### Using lambda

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

### Thread vs Runnable

| Thread | Runnable |
|---|---|
| Class | Functional interface |
| Requires inheritance when extended | Implemented by a class or lambda |
| Combines task and execution mechanism | Separates task from execution mechanism |
| Limits other class inheritance | Allows extending another class |

Generally, prefer representing tasks using `Runnable` or `Callable` and managing their execution separately.
