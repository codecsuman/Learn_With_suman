---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-concurrenthashmap-f17b6eafda",
  "slug": "concurrenthashmap",
  "title": "ConcurrentHashMap",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 3552,
  "sourceEndLine": 3579,
  "sourceHeading": "ConcurrentHashMap"
}
---
### 11.14 ConcurrentHashMap

ConcurrentHashMap is a thread-safe Map implementation designed for concurrent access.
ConcurrentHashMap&lt;String, Integer&gt; map =
    new ConcurrentHashMap&lt;&gt;();


```java
map.put("Java", 1);

map.compute("Java", (key, value) -> value + 1);

System.out.println(map.get("Java")); // 2
```

Thread-safe frequency counter
ConcurrentHashMap&lt;String, Integer&gt; frequency =
    new ConcurrentHashMap&lt;&gt;();


```java
frequency.merge("Java", 1, Integer::sum);
frequency.merge("Java", 1, Integer::sum);

System.out.println(frequency.get("Java")); // 2
```

HashMap vs ConcurrentHashMap

| HashMap | ConcurrentHashMap |
| --- | --- |
| Not thread-safe | Thread-safe |
| Allows null key and values | Does not allow null key or values |
| Fail-fast iterators | Weakly consistent iterators |
| Requires external coordination for concurrent writes | Provides concurrent operations |
| Ordinary single-threaded applications | Concurrent applications |

ConcurrentHashMap supports atomic operations such as putIfAbsent(), compute() and merge().

However, a combination of separate thread-safe operations is not necessarily atomic.
