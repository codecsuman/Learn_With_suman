---
{
  "schemaVersion": 1,
  "id": "java-core-java-strings-6-stringbuffer",
  "slug": "6-stringbuffer",
  "title": "7.6 StringBuffer",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Strings"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "intermediate"
}
---
## 7.6 StringBuffer

StringBuffer is a mutable sequence of characters with synchronized methods.

It is useful when multiple threads share and modify the same character buffer.

```java
public class Main {
    public static void main(String[] args) {

        StringBuffer sb = new StringBuffer("Hello");

        sb.append(" Java");

        System.out.println(sb);

        sb.reverse();

        System.out.println(sb);
    }
}
```

**Output**

```text
Hello Java
avaJ olleH
```

Individual synchronized operations are thread-safe. A sequence of dependent operations may still require additional synchronization.

### String vs StringBuilder vs StringBuffer

| Feature | String | StringBuilder | StringBuffer |
|---|---|---|---|
| Mutable | No | Yes | Yes |
| Thread-safe | Yes, through immutability | No | Yes, individual operations |
| Synchronization | Unnecessary | No | Yes |
| Repeated modification | Less efficient | Usually fastest | Synchronization overhead |
| Introduced | Java 1.0 | Java 5 | Java 1.0 |
| Best use | Fixed text | DSA and local modifications | Shared mutable text |

**Placement tip:** Prefer StringBuilder for most string manipulation problems in DSA.
