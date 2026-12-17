---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-1-introduction-to-hashing",
  "slug": "6-1-introduction-to-hashing",
  "title": "6.1 Introduction to Hashing",
  "order": 15,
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
## 6.1 Introduction to Hashing

Hashing is a technique used to store and retrieve data efficiently by mapping keys to positions in a hash table.

### Real-world applications

- Checking duplicate records
- Counting word frequencies
- Caching
- Finding matching values
- Database hash indexes
- Tracking previously visited elements

### Important Java data structures

| Data structure | Purpose |
|---|---|
| HashMap | Stores key-value pairs |
| HashSet | Stores unique elements |
| LinkedHashMap | Maintains predictable iteration order |
| LinkedHashSet | Maintains insertion order |
| TreeMap | Stores keys in sorted order |
| TreeSet | Stores unique elements in sorted order |

### Complexity

| Operation | HashMap average | HashSet average | TreeMap |
|---|---:|---:|---:|
| Insert | O(1) | O(1) | O(log n) |
| Search | O(1) | O(1) | O(log n) |
| Delete | O(1) | O(1) | O(log n) |

Hash-based operations can become slower when many keys collide. The complexities below use expected hash-table performance.
