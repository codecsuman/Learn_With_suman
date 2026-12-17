---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-treeset-866ff32a8c",
  "slug": "treeset",
  "title": "TreeSet",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1850,
  "sourceEndLine": 1878,
  "sourceHeading": "TreeSet"
}
---
### 9.9 TreeSet

TreeSet stores unique elements in sorted order. It is backed by a tree-based structure.

```java
TreeSet<Integer> set = new TreeSet<>();

set.add(30);
set.add(10);
set.add(20);
set.add(10);

System.out.println(set);           // [10, 20, 30]
System.out.println(set.first());   // 10
System.out.println(set.last());    // 30
System.out.println(set.floor(25)); // 20
System.out.println(set.ceiling(25)); // 30
```

Navigational methods

| Method | Meaning |
| --- | --- |
| first() | Smallest element |
| last() | Largest element |
| floor(x) | Largest element less than or equal to x |
| ceiling(x) | Smallest element greater than or equal to x |
| lower(x) | Largest element strictly smaller than x |
| higher(x) | Smallest element strictly greater than x |

HashSet vs LinkedHashSet vs TreeSet

| Property | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| Duplicates | No | No | No |
| Ordering | Unspecified | Insertion order | Sorted |
| Add/search/remove | O(1) average | O(1) average | O(log n) |
| Null | One allowed | One allowed | Not with natural ordering |
| Main structure | Hash table | Hash table + linked order | Balanced search tree |
