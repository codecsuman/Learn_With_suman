---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-atomic-variables-7d2fa87083",
  "slug": "atomic-variables",
  "title": "Atomic variables",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3362,
  "sourceEndLine": 3395,
  "sourceHeading": "Atomic Variables"
}
---
### 11.9 Atomic Variables

Atomic classes allow certain operations to execute atomically without explicit synchronized blocks.


### Available in:


```java
import java.util.concurrent.atomic.*;
```


### Example

AtomicInteger count = new AtomicInteger(0);


```java
count.incrementAndGet();
count.incrementAndGet();

System.out.println(count.get());
```

Output: 2
Methods

| Method | Purpose |
| --- | --- |
| get() | Get current value |
| set() | Set value |
| incrementAndGet() | Increment and return new value |
| getAndIncrement() | Return old value, then increment |
| addAndGet(n) | Atomically add value |
| compareAndSet() | Update if current value matches expected |

Compare-and-set
AtomicInteger number = new AtomicInteger(10);


```java
boolean updated = number.compareAndSet(10, 20);

System.out.println(updated);      // true
System.out.println(number.get()); // 20
```

Other atomic classes
- AtomicLong.
- AtomicBoolean.
- AtomicReference.
- AtomicIntegerArray.
- LongAdder for suitable high-contention counting use cases.
