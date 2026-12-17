---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-hashmap-and-concurrenthash-dfc572a0df",
  "slug": "difference-between-hashmap-and-concurrenthashmap",
  "title": "Difference between HashMap and ConcurrentHashMap",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18057,
  "sourceEndLine": 18067,
  "sourceHeading": "Difference between HashMap and ConcurrentHashMap"
}
---
### 15. Difference between HashMap and ConcurrentHashMap


| HashMap | ConcurrentHashMap |
| --- | --- |
| Not thread-safe | Supports concurrent access |
| Allows null keys and values | Does not allow null keys or values |
| Iterators are generally fail-fast | Iterators are weakly consistent |
| Suitable for single-threaded access | Suitable for concurrent applications |

ConcurrentHashMap&lt;String, Integer&gt; map =
        new ConcurrentHashMap&lt;&gt;();


```java
map.merge("Java", 1, Integer::sum);
```

Operations such as merge(), putIfAbsent() and computeIfAbsent() help perform atomic updates.
