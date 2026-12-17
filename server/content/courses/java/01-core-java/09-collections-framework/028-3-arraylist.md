---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-3-arraylist",
  "slug": "3-arraylist",
  "title": "9.3 ArrayList",
  "order": 28,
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
## 9.3 ArrayList

### What is ArrayList?

ArrayList is a resizable array implementation of the List interface.

### Characteristics

- Maintains insertion order.
- Allows duplicate elements.
- Allows multiple null values.
- Supports index-based access.
- Grows dynamically.
- Is not synchronized by default.

### Syntax

```java
ArrayList<Integer> list = new ArrayList<>();
```

Recommended interface-based declaration:

```java
List<Integer> list = new ArrayList<>();
```

### Complete Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> list = new ArrayList<>();

        // Add elements
        list.add(10);
        list.add(20);
        list.add(30);
        list.add(20);

        System.out.println(list);

        // Insert at a specific index
        list.add(1, 15);

        System.out.println(list);

        // Access element
        System.out.println(list.get(2));

        // Update element
        list.set(0, 100);

        // Remove by index
        list.remove(2);

        System.out.println(list);

        // Check existence
        System.out.println(list.contains(30));

        // Get size
        System.out.println(list.size());
    }
}
```

**Output**

```text
[10, 20, 30, 20]
[10, 15, 20, 30, 20]
20
[100, 15, 30, 20]
true
4
```

### Internal Working of ArrayList

Internally, ArrayList uses a resizable array.

When additional capacity is required:

1. A larger array is allocated.
2. Existing references are copied.
3. The new element is inserted.
4. The old array becomes eligible for garbage collection when unreachable.

In common OpenJDK implementations, capacity generally grows by approximately 1.5 times when expansion is needed. This growth policy is an implementation detail.

### Time Complexity

| Operation | Complexity |
|---|---|
| Get by index | O(1) |
| Update by index | O(1) |
| Add at end | O(1) amortized |
| Insert at beginning | O(n) |
| Insert in middle | O(n) |
| Remove from beginning | O(n) |
| Search by value | O(n) |
| Sort | O(n log n) worst case |

### Important Interview Trap

```java
List<Integer> list =
    new ArrayList<>(Arrays.asList(10, 20, 30));

list.remove(1);

System.out.println(list);
```

**Output**

```text
[10, 30]
```

Here, `1` represents an index.

To remove a value:

```java
list.remove(Integer.valueOf(10));
```
