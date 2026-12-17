---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-how-does-synchronization-work-7e4fa248bb",
  "slug": "how-does-synchronization-work",
  "title": "How does synchronization work?",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18166,
  "sourceEndLine": 18184,
  "sourceHeading": "How does synchronization work?"
}
---
### 22. How does synchronization work?

Synchronization controls concurrent access to shared resources.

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

When one thread holds the object&#x27;s monitor lock, another thread cannot simultaneously enter code requiring that same lock.


### Synchronization provides:

- Mutual exclusion.
- Memory visibility.
- Protection against certain race conditions.
