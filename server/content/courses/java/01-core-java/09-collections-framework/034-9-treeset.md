---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-9-treeset",
  "slug": "9-treeset",
  "title": "9.9 TreeSet",
  "order": 34,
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
## 9.9 TreeSet

TreeSet stores unique elements in sorted order.

Internally, it is backed by a TreeMap that uses a Red-Black Tree.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        TreeSet<Integer> set = new TreeSet<>();

        set.add(40);
        set.add(10);
        set.add(30);
        set.add(20);
        set.add(10);

        System.out.println(set);

        System.out.println(set.first());
        System.out.println(set.last());

        System.out.println(set.higher(20));
        System.out.println(set.lower(20));

        System.out.println(set.floor(25));
        System.out.println(set.ceiling(25));
    }
}
```

**Output**

```text
[10, 20, 30, 40]
10
40
30
10
20
30
```

### Important Methods

| Method | Meaning |
|---|---|
| `first()` | Smallest element |
| `last()` | Largest element |
| `higher(x)` | Smallest element greater than x |
| `lower(x)` | Largest element smaller than x |
| `floor(x)` | Largest element less than or equal to x |
| `ceiling(x)` | Smallest element greater than or equal to x |
| `pollFirst()` | Removes smallest element |
| `pollLast()` | Removes largest element |

### HashSet vs LinkedHashSet vs TreeSet

| Feature | HashSet | LinkedHashSet | TreeSet |
|---|---|---|---|
| Duplicates | No | No | No |
| Order | Unspecified | Insertion | Sorted |
| Null | One | One | Generally disallowed with natural ordering |
| Add | O(1) average | O(1) average | O(log n) |
| Remove | O(1) average | O(1) average | O(log n) |
| Search | O(1) average | O(1) average | O(log n) |
| Internal structure | Hash table | Hash table and linked ordering | Red-Black Tree |

TreeSet identifies duplicates using its ordering comparison. Elements comparing as zero are treated as equivalent.
