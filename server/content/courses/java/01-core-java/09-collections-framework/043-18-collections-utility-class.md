---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-18-collections-utility-class",
  "slug": "18-collections-utility-class",
  "title": "9.18 Collections Utility Class",
  "order": 43,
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
## 9.18 Collections Utility Class

The `Collections` class provides static methods for working with collections.

### Collection vs Collections

| Collection | Collections |
|---|---|
| Interface | Utility class |
| Represents collection behavior | Provides utility algorithms |
| Extended by List, Set and Queue | Contains static methods |
| Example `Collection<Integer>` | Example `Collections.sort()` |

### Important Methods

| Method | Purpose |
|---|---|
| `sort()` | Sorts a list |
| `reverse()` | Reverses a list |
| `shuffle()` | Randomizes order |
| `max()` | Finds maximum |
| `min()` | Finds minimum |
| `frequency()` | Counts occurrences |
| `binarySearch()` | Searches a sorted list |
| `swap()` | Swaps two elements |
| `rotate()` | Rotates elements |
| `fill()` | Replaces all elements |
| `replaceAll()` | Replaces matching elements |
| `copy()` | Copies into an existing destination list |
| `unmodifiableList()` | Creates an unmodifiable view |
| `synchronizedList()` | Creates a synchronized wrapper |
| `reverseOrder()` | Returns reverse comparator |
| `disjoint()` | Checks whether collections share no elements |

### Complete Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> list =
            new ArrayList<>(
                Arrays.asList(40, 10, 30, 20, 10)
            );

        Collections.sort(list);

        System.out.println(list);

        System.out.println(Collections.max(list));

        System.out.println(Collections.min(list));

        System.out.println(Collections.frequency(list, 10));

        System.out.println(Collections.binarySearch(list, 30));

        Collections.reverse(list);

        System.out.println(list);

        Collections.swap(list, 0, 1);

        System.out.println(list);

        Collections.rotate(list, 2);

        System.out.println(list);
    }
}
```

**Output**

```text
[10, 10, 20, 30, 40]
40
10
2
3
[40, 30, 20, 10, 10]
[30, 40, 20, 10, 10]
[10, 10, 30, 40, 20]
```

**Important:** Binary search requires a list sorted according to the same ordering used for searching.
