---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-interview-cod-collections-based-coding-questions-361a7f9b34",
  "slug": "collections-based-coding-questions",
  "title": "Collections-based coding questions",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 18515,
  "sourceEndLine": 18538,
  "sourceHeading": "Collections-based coding questions"
}
---
### 7. Collections-based coding questions

Count the frequency of each element

```java
int[] nums = {1, 2, 2, 3, 3, 3};

Map<Integer, Integer> map = new HashMap<>();

for (int num : nums) {
    map.put(num, map.getOrDefault(num, 0) + 1);
}

System.out.println(map);
```


### Possible output:

{1=1, 2=2, 3=3}

| Practice question | Recommended collection |
| --- | --- |
| Remove duplicates | HashSet |
| Remove duplicates while preserving order | LinkedHashSet |
| Count word frequency | HashMap |
| Sort employees by salary | ArrayList + Comparator |
| Find top K frequent elements | HashMap + PriorityQueue |
| Implement undo and redo | ArrayDeque |
| Store sorted unique values | TreeSet |
| Implement LRU cache | LinkedHashMap |
| Group anagrams | HashMap |
| Find first non-repeating character | LinkedHashMap |
