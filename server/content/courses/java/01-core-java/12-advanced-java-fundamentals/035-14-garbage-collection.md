---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-14-garbage-collection",
  "slug": "14-garbage-collection",
  "title": "12.14 Garbage Collection",
  "order": 35,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Advanced Java"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Java Fundamentals",
  "difficulty": "intermediate"
}
---
## 12.14 Garbage Collection

### What is Garbage Collection?

Garbage collection is the JVM's automatic process for reclaiming memory occupied by unreachable objects.

### Example

```java
class Student {}

public class Main {

    public static void main(String[] args) {

        Student student = new Student();

        student = null;
    }
}
```

If no other reachable reference exists, the object becomes eligible for garbage collection.

### Ways objects become eligible for GC

#### 1. Removing a reference

```java
Student student = new Student();

student = null;
```

#### 2. Reassigning a reference

```java
Student student = new Student();

student = new Student();
```

The original object may become unreachable.

#### 3. Losing the last reachable reference

```java
void createStudent() {

    Student student = new Student();
}
```

The object may become unreachable when the reference is no longer needed.

### General garbage collection concepts

#### Mark

Identify reachable objects starting from GC roots.

#### Sweep

Reclaim memory belonging to unreachable objects.

#### Compact

Move surviving objects when required to reduce fragmentation.

Different garbage collectors use different combinations of these techniques.

### Common garbage collectors

| Garbage collector | General purpose |
|---|---|
| Serial GC | Small workloads and simple environments |
| Parallel GC | High throughput |
| G1 GC | Balance throughput and pause-time goals |
| ZGC | Low pause times |
| Shenandoah | Low pause times in supporting JDK distributions |

### Can we force Garbage Collection?

```java
System.gc();
```

This requests garbage collection. The JVM decides whether and when to perform it.

### Can Java have memory leaks?

Yes.

A Java application can retain references to objects it no longer needs, preventing their memory from being reclaimed.

Example

```java
static List<Object> cache = new ArrayList<>();

void addData() {
    cache.add(new Object());
}
```

If the cache grows indefinitely, memory usage continues increasing.
