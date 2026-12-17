---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-runnable-interface-a70971abe6",
  "slug": "runnable-interface",
  "title": "Runnable interface",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3156,
  "sourceEndLine": 3189,
  "sourceHeading": "Runnable Interface"
}
---
### 11.4 Runnable Interface

Runnable separates the task from the thread that executes it.

```java
class MyTask implements Runnable {

    @Override
    public void run() {

        System.out.println("Task running");
    }
}

public class Main {

    public static void main(String[] args) {

        Runnable task = new MyTask();

        Thread t1 = new Thread(task);

        t1.start();
    }
}
```

With lambda
Thread t = new Thread(() -&gt; {


```java
    System.out.println("Running task");
});

t.start();
```


| Extending Thread | Implementing Runnable |
| --- | --- |
| Consumes class inheritance | Class can extend another class |
| Thread and task combined | Thread and task separated |
| Less flexible | More reusable |
| Suitable for customization of Thread itself | Preferred for ordinary task definitions |
