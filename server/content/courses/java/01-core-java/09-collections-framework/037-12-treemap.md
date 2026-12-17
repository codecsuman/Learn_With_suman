---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-12-treemap",
  "slug": "12-treemap",
  "title": "9.12 TreeMap",
  "order": 37,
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
## 9.12 TreeMap

TreeMap stores key-value pairs sorted by keys.

It uses a Red-Black Tree internally.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        TreeMap<Integer, String> map = new TreeMap<>();

        map.put(30, "Java");
        map.put(10, "Python");
        map.put(20, "C++");

        System.out.println(map);

        System.out.println(map.firstKey());
        System.out.println(map.lastKey());

        System.out.println(map.floorKey(25));
        System.out.println(map.ceilingKey(25));
    }
}
```

**Output**

```text
{10=Python, 20=C++, 30=Java}
10
30
20
30
```

### Time Complexity

| Operation | Complexity |
|---|---|
| Insert | O(log n) |
| Delete | O(log n) |
| Search by key | O(log n) |
| Search by value | O(n) |
