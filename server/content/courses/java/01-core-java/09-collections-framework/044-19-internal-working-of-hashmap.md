---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-19-internal-working-of-hashmap",
  "slug": "19-internal-working-of-hashmap",
  "title": "9.19 Internal Working of HashMap",
  "order": 44,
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
## 9.19 Internal Working of HashMap

This is a particularly important Java interview topic.

### What Happens Internally?

```java
HashMap<Integer, String> map = new HashMap<>();

map.put(1, "Java");
map.put(2, "Python");
map.put(17, "C++");
```

In common Java 8+ OpenJDK implementations, HashMap uses:

- An array of buckets.
- Nodes containing key-value pairs.
- Hashing.
- Linked lists for collisions.
- Red-Black Trees for certain heavily populated buckets.

### Internal Node Structure

A simplified representation:

```java
class Node<K, V> {

    final int hash;

    final K key;

    V value;

    Node<K, V> next;

    Node(int hash, K key, V value, Node<K, V> next) {

        this.hash = hash;
        this.key = key;
        this.value = value;
        this.next = next;
    }
}
```

### Important Default Values

| Property | Common OpenJDK Default |
|---|---|
| Initial capacity | 16 |
| Load factor | 0.75 |
| Initial resize threshold after allocation | 12 |
| Treeify threshold constant | 8 |
| Untreeify threshold constant | 6 |
| Minimum treeify capacity | 64 |

These values describe widely used OpenJDK implementations. They are implementation details.

### Step 1 — Calculate Hash Code

```java
int hashCode = key.hashCode();
```

HashMap applies additional mixing to spread the high bits.

Simplified implementation:

```java
int hash = hashCode ^ (hashCode >>> 16);
```

### Step 2 — Calculate Bucket Index

```java
int index = (capacity - 1) & hash;
```

For an initial capacity of 16:

```java
index = (16 - 1) & hash;
```

### Step 3 — Insert into Bucket

For small Integer keys in this example:

| Key | Hash | Bucket Index |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 2 |
| 17 | 17 | 1 |

### Step 4 — Handle Collision

Keys `1` and `17` reach the same bucket.

```mermaid
flowchart TD
    A["HashMap bucket array"] --> B["Bucket 0"]
    A --> C["Bucket 1"]
    A --> D["Bucket 2"]
    A --> E["Remaining buckets"]
    B --> F["Empty"]
    C --> G["1 — Java"]
    G --> H["17 — C++"]
    D --> I["2 — Python"]
```

### What is a Hash Collision?

A collision occurs when different keys are assigned to the same bucket.

HashMap checks the stored hash and key equality to distinguish entries.

### Step 5 — Update Existing Key

```java
map.put(1, "Spring Boot");
```

If HashMap finds an equal existing key, it replaces the associated value.

```java
System.out.println(map.get(1));
```

**Output**

```text
Spring Boot
```

The map size remains unchanged.

### Step 6 — Resizing

The load factor determines the threshold for resizing.

```text
Threshold = Capacity × Load Factor

Threshold = 16 × 0.75

Threshold = 12
```

Under ordinary conditions, inserting the 13th distinct entry triggers resizing.

| Before | After |
|---|---|
| Capacity 16 | Capacity 32 |
| Threshold 12 | Threshold 24 |

Entries are redistributed across the expanded bucket array.

### Step 7 — Treeification

When a bucket becomes heavily populated, HashMap can convert its linked structure into a Red-Black Tree.

In common OpenJDK implementations:

- The treeification threshold constant is 8.
- Treeification is normally considered when adding another entry to an already eight-node bucket.
- The table capacity must normally be at least 64.
- At smaller capacities, resizing is preferred.

### HashMap put() Execution Flow

```mermaid
flowchart TD
    A["put key and value"] --> B["Calculate hash"]
    B --> C["Calculate bucket index"]
    C --> D{"Bucket empty?"}
    D -->|Yes| E["Insert new node"]
    D -->|No| F{"Equal key exists?"}
    F -->|Yes| G["Update existing value"]
    F -->|No| H["Insert into bucket"]
    H --> I["Check collision structure"]
    E --> J["Increase size"]
    I --> J
    J --> K{"Resize required?"}
    K -->|Yes| L["Expand table"]
    K -->|No| M["Finish"]
    L --> M
    G --> M
```

### Internal Working of get()

```java
map.get(17);
```

1. Calculate the key's hash.
2. Determine the bucket index.
3. Access the corresponding bucket.
4. Compare hashes and keys.
5. Return the matching value.
6. Return null if no mapping exists.

### Time Complexity

| Operation | Average | Worst case |
|---|---|---|
| put() | O(1) amortized | O(n), including resizing |
| get() | O(1) | O(n) |
| remove() | O(1) | O(n) |
| containsKey() | O(1) | O(n) |
| containsValue() | O(n) for ordinary capacity | O(n + capacity) |
| Resize | O(n + capacity) | O(n + capacity) |

Treeified buckets can improve lookup to O(log n) when keys can be efficiently distinguished through their hashes or ordering.

### Important Interview Question — Why Override equals() and hashCode()?

```java
class Student {

    int id;

    Student(int id) {
        this.id = id;
    }
}
```

```java
Student s1 = new Student(101);
Student s2 = new Student(101);

HashSet<Student> set = new HashSet<>();

set.add(s1);
set.add(s2);

System.out.println(set.size());
```

**Output**

```text
2
```

The default Object equality implementation treats these as separate objects.

### Correct Implementation

```java
import java.util.Objects;

final class Student {

    private final int id;

    Student(int id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {
            return true;
        }

        if (!(obj instanceof Student)) {
            return false;
        }

        Student other = (Student) obj;

        return this.id == other.id;
    }

    @Override
    public int hashCode() {

        return Objects.hash(id);
    }
}
```

Now adding both students to a HashSet produces a size of `1`.

### equals() and hashCode() Contract

- Equal objects must have equal hash codes.
- Equal hash codes do not guarantee equal objects.
- Override both methods when defining logical equality for hash-based collections.
- Avoid modifying fields that participate in key equality while the key is stored in a HashMap.
