---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-fail-fast-and-fail-safe-iteration-concepts-43dd5b00e4",
  "slug": "fail-fast-and-fail-safe-iteration-concepts",
  "title": "Fail-fast and fail-safe iteration concepts",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2311,
  "sourceEndLine": 2350,
  "sourceHeading": "Fail-fast and fail-safe iteration"
}
---
### 9.21 Fail-fast and fail-safe iteration

Fail-fast
An iterator may throw ConcurrentModificationException if its collection is structurally modified outside the iterator during traversal.

```java
List<Integer> list = new ArrayList<>(
    Arrays.asList(10, 20, 30)
);

Iterator<Integer> it = list.iterator();

list.add(40);

System.out.println(it.next());
```

This modification is detected by the ordinary ArrayList iterator.
Snapshot and weakly consistent iteration
Often informally called fail-safe iteration.

```java
import java.util.concurrent.CopyOnWriteArrayList;

CopyOnWriteArrayList<Integer> list =
    new CopyOnWriteArrayList<>();

list.add(10);
list.add(20);

Iterator<Integer> it = list.iterator();

list.add(30);

while (it.hasNext()) {
    System.out.println(it.next());
}
```


### Output:

10
20
The iterator sees a snapshot created before 30 was added.

| Fail-fast | Snapshot / weakly consistent |
| --- | --- |
| May detect structural modification | Permits concurrent updates according to collection semantics |
| ArrayList, HashMap iterators | CopyOnWriteArrayList, ConcurrentHashMap |
| May throw ConcurrentModificationException | Does not generally throw that exception for concurrent updates |
| Best-effort detection | Snapshot or weakly consistent traversal |

Fail-safe is not a formal Java Collections API classification.
