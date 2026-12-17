---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-hashtable-7683f8feba",
  "slug": "hashtable",
  "title": "Hashtable",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1988,
  "sourceEndLine": 2001,
  "sourceHeading": "Hashtable"
}
---
### 9.13 Hashtable

Hashtable is a legacy synchronized key-value collection.

```java
Hashtable<Integer, String> table = new Hashtable<>();

table.put(1, "Java");
table.put(2, "DSA");
```

Map implementation comparison

| Feature | HashMap | LinkedHashMap | TreeMap | Hashtable |
| --- | --- | --- | --- | --- |
| Ordering | Unspecified | Insertion/access order | Sorted by key | Unspecified |
| Null key | One | One | Not with natural ordering | No |
| Null values | Yes | Yes | Yes | No |
| Synchronized | No | No | No | Methods synchronized |
| Typical lookup | O(1) average | O(1) average | O(log n) | O(1) average |

For modern concurrent applications, ConcurrentHashMap is often preferred over Hashtable.
