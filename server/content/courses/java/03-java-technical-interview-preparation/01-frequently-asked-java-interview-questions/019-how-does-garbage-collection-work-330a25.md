---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-how-does-garbage-collection-work-330a250f1c",
  "slug": "how-does-garbage-collection-work",
  "title": "How does garbage collection work?",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18131,
  "sourceEndLine": 18144,
  "sourceHeading": "How does garbage collection work?"
}
---
### 19. How does garbage collection work?

Garbage collection automatically reclaims memory occupied by objects that are no longer reachable.
Student s = new Student(90);

```java
s = null;
```

If no reachable reference to that Student remains, the object becomes eligible for garbage collection.


### Main concepts:

- GC roots and object reachability.
- Young and old generations in generational collectors.
- Marking and reclamation.
- Compaction or relocation, depending on the collector.
- Minor and major collection concepts.
- G1, ZGC and other collectors.
Calling System.gc() does not guarantee immediate garbage collection.
