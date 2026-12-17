---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-collections-utility-class-1238b05707",
  "slug": "collections-utility-class",
  "title": "Collections utility class",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2152,
  "sourceEndLine": 2177,
  "sourceHeading": "Collections utility class"
}
---
### 9.18 Collections utility class

Collections is a utility class containing static methods for working with collections.

```java
List<Integer> list = new ArrayList<>(
    Arrays.asList(40, 10, 30, 20)
);

Collections.sort(list);
Collections.reverse(list);

System.out.println(list);
```


### Output:

[40, 30, 20, 10]

| Method | Purpose |
| --- | --- |
| sort() | Sort a list |
| reverse() | Reverse elements |
| shuffle() | Randomize order |
| max() | Maximum element |
| min() | Minimum element |
| frequency() | Count occurrences |
| binarySearch() | Search a sorted list |
| swap() | Swap elements |
| rotate() | Rotate list |
| fill() | Replace all elements |
| unmodifiableList() | Read-only view |
| synchronizedList() | Synchronized wrapper |

Collection vs Collections: Collection is an interface. Collections is a utility class.
