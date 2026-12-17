---
{
  "schemaVersion": 1,
  "id": "java-core-java-multithreading-and-concurrency-14-concurrenthashmap",
  "slug": "14-concurrenthashmap",
  "title": "11.14 ConcurrentHashMap",
  "order": 32,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Multithreading"
  ],
  "role": "lesson",
  "topicGroup": "Multithreading and Concurrency",
  "difficulty": "intermediate"
}
---
## 11.14 ConcurrentHashMap

### What is ConcurrentHashMap?

`ConcurrentHashMap` is a thread-safe map implementation designed for concurrent access.

```java
import java.util.concurrent.ConcurrentHashMap;
```

### Example

```java
import java.util.concurrent.*;

public class Main {

    public static void main(String[] args) {

        ConcurrentHashMap<Integer, String> map =
            new ConcurrentHashMap<>();

        map.put(1, "Java");

        map.put(2, "Python");

        map.putIfAbsent(1, "C++");

        System.out.println(map.get(1));
    }
}
```

**Output**

```text
Java
```

### Thread-safe frequency counting

```java
ConcurrentHashMap<String, Integer> map =
    new ConcurrentHashMap<>();

map.merge("Java", 1, Integer::sum);

map.merge("Java", 1, Integer::sum);

System.out.println(map.get("Java"));
```

**Output**

```text
2
```

### Important methods

- `putIfAbsent()`
- `compute()`
- `computeIfAbsent()`
- `computeIfPresent()`
- `merge()`
- `replace()`

### HashMap vs ConcurrentHashMap

| Feature | HashMap | ConcurrentHashMap |
|---|---|---|
| Thread-safe | No | Yes |
| Null key | One allowed | Not allowed |
| Null values | Allowed | Not allowed |
| Concurrent updates | Unsafe without coordination | Supported |
| Iterator | Fail-fast on a best-effort basis | Weakly consistent |

Individual thread-safe methods do not automatically make a sequence of operations atomic. Use methods such as `merge()` and `compute()` for compound updates.
