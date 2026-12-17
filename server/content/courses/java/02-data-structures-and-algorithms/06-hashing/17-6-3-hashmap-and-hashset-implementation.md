---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-3-hashmap-and-hashset-implementation",
  "slug": "6-3-hashmap-and-hashset-implementation",
  "title": "6.3 HashMap and HashSet Implementation",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "beginner"
}
---
## 6.3 HashMap and HashSet Implementation

### HashMap example

```java
import java.util.*;

public class Main {

    public static void main(String[] args) {

        HashMap<Integer, String> map = new HashMap<>();

        // Insert elements
        map.put(1, "Java");
        map.put(2, "Python");
        map.put(3, "JavaScript");

        // Retrieve a value
        System.out.println(map.get(1));

        // Update a value
        map.put(2, "Spring Boot");

        // Check key
        System.out.println(map.containsKey(3));

        // Delete an entry
        map.remove(3);

        // Traverse entries
        for (Map.Entry<Integer, String> entry
                : map.entrySet()) {

            System.out.println(
                entry.getKey() + " " + entry.getValue()
            );
        }
    }
}
```

### Important HashMap methods

| Method | Purpose |
|---|---|
| `put()` | Insert or update |
| `get()` | Retrieve a value |
| `remove()` | Remove an entry |
| `containsKey()` | Check key existence |
| `containsValue()` | Check value existence, O(n) |
| `getOrDefault()` | Retrieve value or fallback |
| `putIfAbsent()` | Insert when no non-null mapping exists |
| `keySet()` | Retrieve keys |
| `values()` | Retrieve values |
| `entrySet()` | Retrieve entries |
| `size()` | Number of entries |
| `clear()` | Remove all entries |

### HashSet example

```java
import java.util.*;

public class Main {

    public static void main(String[] args) {

        HashSet<Integer> set = new HashSet<>();

        set.add(10);
        set.add(20);
        set.add(10);

        System.out.println(set.size()); // 2

        System.out.println(set.contains(20)); // true

        set.remove(10);

        System.out.println(set.isEmpty()); // false
    }
}
```

### Internal working of HashMap

1. Calculate the key's hash code.
2. Transform the hash into a bucket index.
3. Search the corresponding bucket.
4. Use equality checks to distinguish keys.
5. Update an existing mapping or insert a new entry.
6. Resize the table when required.

### Hash collision

A collision occurs when different keys map to the same bucket.

Common collision-handling techniques include

- Separate chaining
- Linear probing
- Quadratic probing
- Double hashing
- Tree-based buckets

### Implementing a basic HashMap from scratch

```java
import java.util.*;

class MyHashMap {

    private static class Node {

        int key;
        int value;

        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int SIZE = 1000;

    private final List<List<Node>> buckets =
            new ArrayList<>();

    public MyHashMap() {

        for (int i = 0; i < SIZE; i++) {
            buckets.add(new LinkedList<>());
        }
    }

    private int hash(int key) {
        return Math.floorMod(key, SIZE);
    }

    public void put(int key, int value) {

        List<Node> bucket = buckets.get(hash(key));

        for (Node node : bucket) {

            if (node.key == key) {
                node.value = value;
                return;
            }
        }

        bucket.add(new Node(key, value));
    }

    public int get(int key) {

        for (Node node : buckets.get(hash(key))) {

            if (node.key == key) {
                return node.value;
            }
        }

        return -1;
    }

    public void remove(int key) {

        buckets.get(hash(key))
               .removeIf(node -> node.key == key);
    }
}
```

This educational implementation uses fixed-size buckets and reserves `-1` as the missing-value result. A production implementation also needs resizing and more complete handling of stored values.

### Implementing a basic HashSet using the custom map

```java
class MyHashSet {

    private final MyHashMap map = new MyHashMap();

    public void add(int key) {
        map.put(key, 1);
    }

    public void remove(int key) {
        map.remove(key);
    }

    public boolean contains(int key) {
        return map.get(key) == 1;
    }
}
```
