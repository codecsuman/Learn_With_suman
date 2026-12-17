---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-iterator-and-listiterator-ab422b5271",
  "slug": "iterator-and-listiterator",
  "title": "Iterator and ListIterator",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 2073,
  "sourceEndLine": 2110,
  "sourceHeading": "Iterator and ListIterator"
}
---
### 9.16 Iterator and ListIterator

Iterator
Iterator is used to traverse collection elements sequentially.

```java
List<Integer> list = new ArrayList<>(
    Arrays.asList(10, 20, 30, 40)
);

Iterator<Integer> it = list.iterator();

while (it.hasNext()) {

    int num = it.next();

    if (num == 20) {
        it.remove();
    }
}

System.out.println(list);
```


### Output:

[10, 30, 40]
Use the iterator&#x27;s supported remove() operation rather than structurally modifying an ordinary collection during iteration.
ListIterator
ListIterator allows forward and backward traversal of a List.

```java
ListIterator<Integer> it = list.listIterator();

while (it.hasNext()) {
    System.out.println(it.next());
}

while (it.hasPrevious()) {
    System.out.println(it.previous());
}
```


| Iterator | ListIterator |
| --- | --- |
| Forward traversal | Forward and backward traversal |
| Available for many collections | Only for lists |
| remove() | remove(), add(), set() |
| No index-navigation methods | nextIndex(), previousIndex() |
