---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-arraylist-f74526b5d9",
  "slug": "arraylist",
  "title": "ArrayList",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1653,
  "sourceEndLine": 1735,
  "sourceHeading": "ArrayList"
}
---
### 9.3 ArrayList

Very important for DSA
ArrayList is a resizable array implementation of the List interface.

### Features

- Maintains insertion order.
- Allows duplicate elements.
- Allows null elements.
- Supports index-based access.
- Dynamically resizes its internal array.
- Not synchronized by default.

### Example


```java
import java.util.*;

public class Main {
    public static void main(String[] args) {

        ArrayList<Integer> list = new ArrayList<>();

        // Add elements
        list.add(10);
        list.add(20);
        list.add(30);

        // Add at a specific index
        list.add(1, 15);

        // Update element at index 0
        list.set(0, 100);

        // Remove element at index 2
        list.remove(2);

        System.out.println(list);
        System.out.println(list.get(1));
        System.out.println(list.size());
    }
}
```


### Output:

[100, 15, 30]
15
3
Important methods

| Method | Purpose |
| --- | --- |
| add(element) | Append an element |
| add(index, element) | Insert at index |
| get(index) | Retrieve element |
| set(index, element) | Replace element |
| remove(index) | Remove by index |
| remove(Object) | Remove first matching object |
| contains(element) | Search for element |
| indexOf(element) | Find first matching index |
| size() | Number of elements |
| clear() | Remove all elements |
| isEmpty() | Check whether empty |

Internal working
ArrayList stores elements inside a backing array. When the capacity becomes insufficient, a larger array is allocated and existing elements are copied.
Before adding — size 4, capacity 410
20
30
40
↓ Allocate a larger array and copy elements
After adding 50 — illustrative capacity 610
20
30
40
50
—
The exact growth policy is an implementation detail.

### Time complexity


| Operation | Complexity |
| --- | --- |
| Get or set by index | O(1) |
| Append | O(1) amortized |
| Insert in middle | O(n) |
| Remove from middle | O(n) |
| Search | O(n) |

Important interview trap

```java
ArrayList<Integer> list = new ArrayList<>(
    Arrays.asList(10, 20, 30)
);

list.remove(1);                // Removes index 1
list.remove(Integer.valueOf(30)); // Removes value 30
```

The first removes 20. The second removes 30.
