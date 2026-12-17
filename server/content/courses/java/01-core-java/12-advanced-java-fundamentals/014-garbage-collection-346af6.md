---
{
  "schemaVersion": 1,
  "id": "java-core-java-advanced-java-fundamentals-garbage-collection-346af6de02",
  "slug": "garbage-collection",
  "title": "Garbage collection",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 4444,
  "sourceEndLine": 4486,
  "sourceHeading": "Garbage Collection"
}
---
### 12.14 Garbage Collection

Garbage collection is Java&#x27;s automatic heap memory management mechanism.

The garbage collector can reclaim memory occupied by objects that are no longer reachable from garbage collection roots.
Student student = new Student(
    &quot;Suman&quot;, new Address(&quot;Kolkata&quot;)
);


```java
student = null;
```

If no other reachable references point to the original object, it becomes eligible for garbage collection.
Reachable vs unreachable objects
Even objects referencing one another can be collected if no path from a GC root reaches them.
Examples of GC roots
- References in active thread stack frames.
- Certain static references.
- Active JNI references.
- JVM-managed internal references.
Garbage collection concepts

| Concept | Meaning |
| --- | --- |
| Marking | Identify reachable objects |
| Sweeping | Reclaim unreachable objects |
| Compaction | Reduce memory fragmentation by moving objects |
| Generational collection | Organize objects according to approximate age |
| Stop-the-world pause | Temporarily suspend application threads for certain GC work |

Heap generations
Many collectors use generational techniques.
- Young generation: Newly allocated objects.
- Old generation: Objects surviving longer.
- Eden and survivor regions: Used in certain generational collectors.
The exact organization depends on the garbage collector implementation.
Common JVM garbage collectors

| Collector | General focus |
| --- | --- |
| Serial GC | Simplicity and smaller workloads |
| Parallel GC | Throughput |
| G1 GC | Balance between throughput and pause goals |
| ZGC | Low latency |
| Shenandoah | Low pause times |

Availability depends on the JDK version and distribution.
System.gc()

```java
System.gc();
```

Requests garbage collection activity but does not guarantee immediate collection or reclamation of a specific object.

Garbage collection does not automatically replace the need to close files, sockets or database connections.
