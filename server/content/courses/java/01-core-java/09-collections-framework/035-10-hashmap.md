---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-10-hashmap",
  "slug": "10-hashmap",
  "title": "9.10 HashMap",
  "order": 35,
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
## 9.10 HashMap

### What is HashMap?

HashMap stores data in key-value pairs.

### Real-World Example

| Key | Value |
|---|---|
| 101 | Suman |
| 102 | Rahul |
| 103 | Priya |

### Characteristics

- Unique keys.
- Duplicate values allowed.
- One null key allowed.
- Multiple null values allowed.
- No guaranteed iteration order.
- Average O(1) insertion and lookup.
- Not synchronized by default.

### Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        Map<Integer, String> map = new HashMap<>();

        // Insert data
        map.put(101, "Suman");
        map.put(102, "Rahul");
        map.put(103, "Priya");

        // Access data
        System.out.println(map.get(101));

        // Update existing value
        map.put(102, "Amit");

        System.out.println(map.get(102));

        // Check key
        System.out.println(map.containsKey(103));

        // Check value
        System.out.println(map.containsValue("Suman"));

        // Remove entry
        map.remove(103);

        System.out.println(map.size());
    }
}
```

**Output**

```text
Suman
Amit
true
true
2
```

### Important HashMap Methods

| Method | Purpose |
|---|---|
| `put()` | Inserts or updates a mapping |
| `get()` | Returns associated value |
| `remove()` | Removes a mapping |
| `containsKey()` | Checks key existence |
| `containsValue()` | Checks value existence |
| `getOrDefault()` | Returns default for absent key |
| `putIfAbsent()` | Adds when absent or mapped to null |
| `replace()` | Updates an existing mapping |
| `keySet()` | Returns key view |
| `values()` | Returns values view |
| `entrySet()` | Returns entry view |
| `computeIfAbsent()` | Computes a missing or null value |
| `merge()` | Combines values |
| `size()` | Returns mapping count |
| `clear()` | Removes all mappings |

### Different Ways to Iterate HashMap

#### Method 1 — keySet()

```java
for (Integer key : map.keySet()) {

    System.out.println(key + " " + map.get(key));
}
```

#### Method 2 — values()

```java
for (String value : map.values()) {

    System.out.println(value);
}
```

#### Method 3 — entrySet()

```java
for (Map.Entry<Integer, String> entry : map.entrySet()) {

    System.out.println(
        entry.getKey() + " " + entry.getValue()
    );
}
```

#### Method 4 — forEach()

```java
map.forEach((key, value) -> {

    System.out.println(key + " " + value);
});
```

### DSA Example — Frequency Counting

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        int[] arr = {1, 2, 2, 3, 1, 2};

        Map<Integer, Integer> map = new HashMap<>();

        for (int num : arr) {

            map.put(
                num,
                map.getOrDefault(num, 0) + 1
            );
        }

        System.out.println(map);
    }
}
```

**One possible output**

```text
{1=2, 2=3, 3=1}
```

### Understanding getOrDefault()

```java
map.put(num, map.getOrDefault(num, 0) + 1);
```

Equivalent logic for this frequency map:

```java
if (map.containsKey(num)) {

    int frequency = map.get(num);

    map.put(num, frequency + 1);

} else {

    map.put(num, 1);
}
```

### Dry Run

| Iteration | Number | Previous Frequency | New Frequency | Map |
|---|---|---|---|---|
| 1 | 1 | 0 | 1 | {1=1} |
| 2 | 2 | 0 | 1 | {1=1, 2=1} |
| 3 | 2 | 1 | 2 | {1=1, 2=2} |
| 4 | 3 | 0 | 1 | {1=1, 2=2, 3=1} |
| 5 | 1 | 1 | 2 | {1=2, 2=2, 3=1} |
| 6 | 2 | 2 | 3 | {1=2, 2=3, 3=1} |

**Time Complexity:** O(n) average  
**Space Complexity:** O(n)
