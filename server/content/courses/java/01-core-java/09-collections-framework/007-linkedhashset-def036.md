---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-linkedhashset-def03692dd",
  "slug": "linkedhashset",
  "title": "LinkedHashSet",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1837,
  "sourceEndLine": 1849,
  "sourceHeading": "LinkedHashSet"
}
---
### 9.8 LinkedHashSet

LinkedHashSet stores unique elements while preserving insertion order.

```java
Set<Integer> set = new LinkedHashSet<>();

set.add(30);
set.add(10);
set.add(20);
set.add(10);

System.out.println(set);
```


### Output:

[30, 10, 20]
Useful when removing duplicates without changing their original order.
