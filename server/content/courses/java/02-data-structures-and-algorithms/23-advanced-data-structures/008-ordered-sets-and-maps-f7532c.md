---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-ordered-sets-and-maps-f7532c39a3",
  "slug": "ordered-sets-and-maps",
  "title": "Ordered sets and maps",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17429,
  "sourceEndLine": 17451,
  "sourceHeading": "Ordered Sets and Maps"
}
---
### 23.8 Ordered Sets and Maps


### Java provides:


```java
TreeSet<Integer> set = new TreeSet<>();

TreeMap<Integer, String> map = new TreeMap<>();
```

Useful ordered operations

```java
set.floor(10);
set.ceiling(10);
set.lower(10);
set.higher(10);

map.firstKey();
map.lastKey();
map.floorKey(10);
map.ceilingKey(10);
```

Core lookup, insertion and removal operations take O(log n).


### Applications include:

- Ordered frequency multisets.
- Nearest value searches.
- Calendar booking.
- Sliding-window median.
- Maintaining dynamically sorted values.
