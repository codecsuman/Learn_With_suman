---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-16-iterator-and-listiterator",
  "slug": "16-iterator-and-listiterator",
  "title": "9.16 Iterator and ListIterator",
  "order": 41,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Collections"
  ],
  "role": "lesson",
  "topicGroup": "Collections Framework",
  "difficulty": "intermediate"
}
---
## 9.16 Iterator and ListIterator

### What is an Iterator?

An Iterator is an object that traverses elements of a collection.

### Iterator Example

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        List<Integer> list =
            new ArrayList<>(Arrays.asList(10, 20, 30));

        Iterator<Integer> iterator = list.iterator();

        while (iterator.hasNext()) {

            int value = iterator.next();

            System.out.println(value);
        }
    }
}
```

**Output**

```text
10
20
30
```

### Iterator Methods

| Method | Purpose |
|---|---|
| `hasNext()` | Checks next element |
| `next()` | Returns next element |
| `remove()` | Removes last returned element if supported |
| `forEachRemaining()` | Processes remaining elements |

### Safely Remove Elements During Iteration

```java
List<Integer> list =
    new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5));

Iterator<Integer> iterator = list.iterator();

while (iterator.hasNext()) {

    int num = iterator.next();

    if (num % 2 == 0) {

        iterator.remove();
    }
}

System.out.println(list);
```

**Output**

```text
[1, 3, 5]
```

### ListIterator

ListIterator supports forward and backward traversal of lists.

```java
List<Integer> list =
    new ArrayList<>(Arrays.asList(10, 20, 30));

ListIterator<Integer> iterator = list.listIterator();

while (iterator.hasNext()) {

    System.out.println(iterator.next());
}

while (iterator.hasPrevious()) {

    System.out.println(iterator.previous());
}
```

**Output**

```text
10
20
30
30
20
10
```

### Iterator vs ListIterator

| Feature | Iterator | ListIterator |
|---|---|---|
| Forward traversal | Yes | Yes |
| Backward traversal | No | Yes |
| Add element | No | Yes, if supported |
| Remove element | If supported | If supported |
| Update element | No | Yes, if supported |
| Index information | No | Yes |
| Applicable to | Collections | Lists |
