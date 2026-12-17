---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-hashmap-8d28e40aba",
  "slug": "hashmap",
  "title": "HashMap",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1879,
  "sourceEndLine": 1937,
  "sourceHeading": "HashMap"
}
---
### 9.10 HashMap

Essential for placement coding
HashMap stores information as key-value pairs.

```java
HashMap<String, Integer> map = new HashMap<>();

map.put("Java", 90);
map.put("DSA", 95);
map.put("SQL", 85);

System.out.println(map.get("Java")); // 90

map.put("Java", 100); // Replaces old value

System.out.println(map.get("Java")); // 100
```

Important methods

| Method | Purpose |
| --- | --- |
| put(key, value) | Insert or update |
| get(key) | Retrieve value |
| getOrDefault(key, defaultValue) | Retrieve value or default |
| containsKey(key) | Check key |
| containsValue(value) | Check value |
| remove(key) | Delete mapping |
| putIfAbsent(key, value) | Insert if absent or mapped to null |
| keySet() | All keys |
| values() | All values |
| entrySet() | All key-value entries |
| computeIfAbsent() | Compute missing or null value |
| merge() | Insert or combine a value |

DSA example: Frequency counting

```java
int[] arr = {1, 2, 1, 3, 2, 1};

HashMap<Integer, Integer> map = new HashMap<>();

for (int num : arr) {

    map.put(num, map.getOrDefault(num, 0) + 1);
}

System.out.println(map);
```


### The resulting mappings are:


### 1 -&gt; 3


### 2 -&gt; 2


### 3 -&gt; 1


### Dry run


| Number | Previous count | New count |
| --- | --- | --- |
| 1 | 0 | 1 |
| 2 | 0 | 1 |
| 1 | 1 | 2 |
| 3 | 0 | 1 |
| 2 | 1 | 2 |
| 1 | 2 | 3 |

Iterating over a HashMap

```java
for (Map.Entry<Integer, Integer> entry : map.entrySet()) {

    System.out.println(
        entry.getKey() + " -> " + entry.getValue()
    );
}
```

HashMap is particularly important for the Two Sum, Subarray Sum Equals K and Top K Frequent Elements problems you have been practicing.
