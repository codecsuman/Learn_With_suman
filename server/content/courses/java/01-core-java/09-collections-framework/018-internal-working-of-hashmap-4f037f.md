---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-internal-working-of-hashmap-4f037fe396",
  "slug": "internal-working-of-hashmap",
  "title": "Internal working of HashMap",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2178,
  "sourceEndLine": 2245,
  "sourceHeading": "Internal working of HashMap"
}
---
### 9.19 Internal working of HashMap

This is one of the most important Java interview topics.

HashMap uses hashing to determine where a key-value pair should be stored.
Simplified node structure

```java
class Node<K, V> {

    int hash;
    K key;
    V value;
    Node<K, V> next;
}
```

How put() works internally

```java
map.put("Java", 100);
```


### 1. Java obtains the key&#x27;s hashCode().


### 2. HashMap transforms the hash to improve distribution.


### 3. The hash determines the bucket index.


### 4. HashMap checks existing entries in that bucket.


### 5. If the same key exists, its value is replaced.


### 6. Otherwise, a new entry is inserted.

Interactive hashing example
This simulation uses integer keys and a simplified 8-bucket hash function to demonstrate collisions.
HashMap bucket simulation

### 8 buckets

Bucket index = key modulo 8
0
Empty
1
Empty
2
10
18
3
3
11
4
Empty
5
Empty
6
Empty
7
7
Insert keyReset
Keys 10, 18 and 26 all map to bucket 2, demonstrating a hash collision.
Important internal concepts

| Concept | Explanation |
| --- | --- |
| Hashing | Converts a key into a hash used to locate a bucket |
| Collision | Different keys map to the same bucket |
| Capacity | Number of buckets |
| Load factor | Controls when resizing is needed |
| Rehashing | Redistributes entries during resizing |
| hashCode() | Provides a hash value |
| equals() | Determines whether keys are logically equal |

Standard OpenJDK HashMap implementation details
- Default initial capacity: 16 buckets, normally allocated lazily.
- Default load factor: 0.75.
- An overloaded bucket can be converted into a red-black tree.
- Treeification threshold constant: 8.
- Minimum table capacity for treeification: 64.
- Untreeification threshold constant: 6, used during resize splitting.
These are implementation details rather than universal guarantees of the Map interface.
equals() and hashCode() contract
If two objects are equal according to equals(), they must have the same hash code.

However, two objects with the same hash code are not necessarily equal.

Mutable keys should be avoided if their equality-related fields can change while stored in the map.
