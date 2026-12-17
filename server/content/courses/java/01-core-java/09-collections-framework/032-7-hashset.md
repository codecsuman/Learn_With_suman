---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-7-hashset",
  "slug": "7-hashset",
  "title": "9.7 HashSet",
  "order": 32,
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
## 9.7 HashSet

### What is HashSet?

HashSet stores unique elements using hashing.

### Characteristics

- Does not allow duplicate elements.
- Allows one null element.
- Provides no guaranteed iteration order.
- Internally uses HashMap.
- Provides average O(1) insertion, deletion and lookup.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Set<Integer> set = new HashSet<>();

        set.add(10);
        set.add(20);
        set.add(30);

        System.out.println(set.add(10));

        System.out.println(set.size());

        System.out.println(set.contains(20));

        set.remove(20);

        System.out.println(set.contains(20));
    }
}
```

**Output**

```text
false
3
true
false
```

### How Does HashSet Prevent Duplicates?

Internally, elements are stored as keys in a HashMap with a shared placeholder value.

Conceptually:

```java
map.put(element, PRESENT);
```

HashSet uses `hashCode()` to locate a bucket and `equals()` to identify equal elements.

### DSA Example — Find Duplicate Elements

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        int[] arr = {1, 2, 3, 2, 4, 1};

        Set<Integer> seen = new HashSet<>();

        for (int num : arr) {

            // add() returns false if already present
            if (!seen.add(num)) {

                System.out.println(num);
            }
        }
    }
}
```

**Output**

```text
2
1
```

**Time Complexity:** O(n) average  
**Space Complexity:** O(n)
