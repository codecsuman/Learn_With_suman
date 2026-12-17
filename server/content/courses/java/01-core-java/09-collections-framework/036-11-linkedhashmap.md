---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-11-linkedhashmap",
  "slug": "11-linkedhashmap",
  "title": "9.11 LinkedHashMap",
  "order": 36,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "intermediate"
}
---
## 9.11 LinkedHashMap

LinkedHashMap maintains a predictable iteration order, normally insertion order.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Map<Integer, String> map = new LinkedHashMap<>();

        map.put(3, "Java");
        map.put(1, "Python");
        map.put(2, "JavaScript");

        System.out.println(map);
    }
}
```

**Output**

```text
{3=Java, 1=Python, 2=JavaScript}
```

### Access Order

LinkedHashMap can also maintain access order.

```java
Map<Integer, String> map =
    new LinkedHashMap<>(16, 0.75f, true);

map.put(1, "A");
map.put(2, "B");
map.put(3, "C");

map.get(1);

System.out.println(map);
```

**Output**

```text
{2=B, 3=C, 1=A}
```

### Use Cases

- LRU cache implementation.
- Maintaining insertion order.
- Tracking recently accessed entries.
- Ordered frequency counting.
