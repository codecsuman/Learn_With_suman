---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-13-hashtable",
  "slug": "13-hashtable",
  "title": "9.13 Hashtable",
  "order": 38,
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
## 9.13 Hashtable

Hashtable is a legacy synchronized implementation of Map.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Hashtable<Integer, String> table =
            new Hashtable<>();

        table.put(1, "Java");
        table.put(2, "Python");

        System.out.println(table.get(1));
    }
}
```

**Output**

```text
Java
```

Hashtable does not allow null keys or null values.

### HashMap vs LinkedHashMap vs TreeMap vs Hashtable

| Feature | HashMap | LinkedHashMap | TreeMap | Hashtable |
|---|---|---|---|---|
| Order | Unspecified | Insertion or access | Sorted keys | Unspecified |
| Null key | One | One | Generally no | No |
| Null values | Yes | Yes | Yes | No |
| Synchronized | No | No | No | Yes |
| Average lookup | O(1) | O(1) | O(log n) | O(1) |
| Internal structure | Hash table | Hash table with linked ordering | Red-Black Tree | Hash table |
| Legacy | No | No | No | Yes |

For modern concurrent key-value operations, consider ConcurrentHashMap.
