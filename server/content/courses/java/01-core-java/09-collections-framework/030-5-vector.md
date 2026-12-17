---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-5-vector",
  "slug": "5-vector",
  "title": "9.5 Vector",
  "order": 30,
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
## 9.5 Vector

Vector is a legacy synchronized dynamic array implementation.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Vector<Integer> vector = new Vector<>();

        vector.add(10);
        vector.add(20);
        vector.add(30);

        System.out.println(vector);

        System.out.println(vector.size());

        System.out.println(vector.capacity());
    }
}
```

**Output**

```text
[10, 20, 30]
3
10
```

### ArrayList vs Vector

| Feature | ArrayList | Vector |
|---|---|---|
| Synchronization | No | Yes |
| Performance | Usually faster in single-threaded use | Synchronization overhead |
| Typical growth | Approximately 50% | Doubles by default |
| Legacy class | No | Yes |
| Recommended for ordinary lists | Yes | Rarely |
