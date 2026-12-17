---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-8-linkedhashset",
  "slug": "8-linkedhashset",
  "title": "9.8 LinkedHashSet",
  "order": 33,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "beginner"
}
---
## 9.8 LinkedHashSet

LinkedHashSet maintains unique elements in insertion order.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Set<Integer> set = new LinkedHashSet<>();

        set.add(30);
        set.add(10);
        set.add(20);
        set.add(10);

        System.out.println(set);
    }
}
```

**Output**

```text
[30, 10, 20]
```

### Use Cases

- Remove duplicates while maintaining original order.
- Maintain unique user history.
- Store ordered unique categories.
- Preserve first occurrence of elements.
