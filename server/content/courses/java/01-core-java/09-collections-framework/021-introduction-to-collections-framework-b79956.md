---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-introduction-to-collections-framework-b79956a81a",
  "slug": "introduction-to-collections-framework",
  "title": "Introduction to Collections Framework",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1619,
  "sourceEndLine": 1643,
  "sourceHeading": "Introduction to Collections Framework"
}
---
### 9.1 Introduction to Collections Framework

The Java Collections Framework is a collection of interfaces, classes and algorithms used to store, retrieve, manipulate and process groups of objects.

Most collection classes are available in the java.util package.

```java
import java.util.*;
```

Why do we need collections?
Traditional arrays have limitations.

```java
int[] arr = new int[5];
```

The size is fixed after creation.


### Using an ArrayList:


```java
ArrayList<Integer> list = new ArrayList<>();

list.add(10);
list.add(20);
list.add(30);
list.add(40);
```

The list automatically grows when more elements are added.
Array vs Collection

| Feature | Array | Collection |
| --- | --- | --- |
| Size | Fixed | Usually dynamic |
| Primitive types | Supported | Wrapper objects required |
| Built-in operations | Limited | Many |
| Generics | No | Supported |
| Data structures | Array | List, Set, Queue, Map and others |
