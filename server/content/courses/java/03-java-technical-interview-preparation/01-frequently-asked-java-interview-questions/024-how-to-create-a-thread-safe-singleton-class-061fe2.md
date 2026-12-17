---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-how-to-create-a-thread-safe-singleton-class-061fe2b0e5",
  "slug": "how-to-create-a-thread-safe-singleton-class",
  "title": "How to create a thread-safe Singleton class?",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18210,
  "sourceEndLine": 18234,
  "sourceHeading": "How to create a thread-safe Singleton class?"
}
---
### 24. How to create a thread-safe Singleton class?

A Singleton restricts a class to one intended instance.


### Initialization-on-demand holder approach:


```java
public final class Singleton {

    private Singleton() {
    }

    private static class Holder {
        private static final Singleton INSTANCE =
                new Singleton();
    }

    public static Singleton getInstance() {
        return Holder.INSTANCE;
    }
}
```

This relies on Java&#x27;s thread-safe class initialization.


### Another simple approach:


```java
public enum Singleton {
    INSTANCE;
}
```

Enum singletons also handle Java&#x27;s standard serialization mechanism safely.
