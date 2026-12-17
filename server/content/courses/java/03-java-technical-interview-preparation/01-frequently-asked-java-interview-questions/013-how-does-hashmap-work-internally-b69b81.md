---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-how-does-hashmap-work-internally-b69b815b27",
  "slug": "how-does-hashmap-work-internally",
  "title": "How does HashMap work internally?",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18010,
  "sourceEndLine": 18044,
  "sourceHeading": "How does HashMap work internally?"
}
---
### 13. How does HashMap work internally?

HashMap stores data as key-value pairs.

```java
HashMap<String, Integer> map = new HashMap<>();

map.put("Java", 10);
map.put("Python", 20);
map.put("Java", 30);
```


### When inserting an entry:


### 1. HashMap obtains the key&#x27;s hash code.


### 2. It mixes the hash and calculates a bucket index.


### 3. If the bucket is empty, it inserts the entry.


### 4. If the bucket contains entries, it checks their keys.


### 5. If an equal key already exists, it updates the value.


### 6. Otherwise, it stores another entry in that bucket.

HashMap bucket structure
0
null
1
&quot;Java&quot;, 30
&quot;SQL&quot;, 15
2
null
3
&quot;Python&quot;, 20
4
null
Illustrative bucket arrangement demonstrating a hash collision.

### Important interview concepts:

- Default initial capacity: 16 in the usual default construction.
- Default load factor: 0.75.
- Average lookup and insertion: O(1), with suitable hashing.
- Collisions are handled through bucket entries.
- Common modern OpenJDK implementations can convert heavily populated buckets into balanced trees under specific conditions.
- HashMap permits a null key and null values.
- HashMap is not inherently thread-safe.
