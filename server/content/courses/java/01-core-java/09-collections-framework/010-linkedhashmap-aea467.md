---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-linkedhashmap-aea467e9ac",
  "slug": "linkedhashmap",
  "title": "LinkedHashMap",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1938,
  "sourceEndLine": 1968,
  "sourceHeading": "LinkedHashMap"
}
---
### 9.11 LinkedHashMap

LinkedHashMap preserves insertion order by default.

```java
Map<Integer, String> map = new LinkedHashMap<>();

map.put(3, "Java");
map.put(1, "Python");
map.put(2, "JavaScript");

System.out.println(map);
```


### Output:

{3=Java, 1=Python, 2=JavaScript}
It can also maintain access order.
Map&lt;Integer, String&gt; cache =
    new LinkedHashMap&lt;&gt;(16, 0.75f, true);
The third argument enables access-order iteration, which helps implement an LRU cache.

```java
class LRUCache extends LinkedHashMap<Integer, Integer> {

    private final int capacity;

    LRUCache(int capacity) {
        super(16, 0.75f, true);
        this.capacity = capacity;
    }

    @Override
    protected boolean removeEldestEntry(
            Map.Entry<Integer, Integer> eldest) {

        return size() > capacity;
    }
}
```
