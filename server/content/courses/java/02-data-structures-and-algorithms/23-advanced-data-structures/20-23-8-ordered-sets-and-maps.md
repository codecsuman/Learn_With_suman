---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-8-ordered-sets-and-maps",
  "slug": "23-8-ordered-sets-and-maps",
  "title": "23.8 Ordered Sets and Maps",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Data Structures",
  "difficulty": "intermediate"
}
---
## 23.8 Ordered Sets and Maps

### TreeSet

```java
TreeSet<Integer> set = new TreeSet<>();

set.add(10);
set.add(30);
set.add(20);

System.out.println(set);
```

Output:

```text
[10, 20, 30]
```

### Important methods

```java
set.first();

set.last();

set.floor(25);

set.ceiling(25);

set.lower(20);

set.higher(20);
```

| Method | Result |
|---|---:|
| first() | 10 |
| last() | 30 |
| floor(25) | 20 |
| ceiling(25) | 30 |
| lower(20) | 10 |
| higher(20) | 30 |

### TreeMap

```java
TreeMap<Integer, String> map = new TreeMap<>();

map.put(3, "Java");

map.put(1, "Python");

map.put(2, "JavaScript");

System.out.println(map);
```

Output:

```text
{1=Python, 2=JavaScript, 3=Java}
```

Learn:

- `firstKey()`
- `lastKey()`
- `floorKey()`
- `ceilingKey()`
- `lowerKey()`
- `higherKey()`
- `subMap()`
- `headMap()`
- `tailMap()`
