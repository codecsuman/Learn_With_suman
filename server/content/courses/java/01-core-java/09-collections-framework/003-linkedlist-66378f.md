---
{
  "schemaVersion": 1,
  "id": "java-core-java-collections-framework-linkedlist-66378fd861",
  "slug": "linkedlist",
  "title": "LinkedList",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 1736,
  "sourceEndLine": 1762,
  "sourceHeading": "LinkedList"
}
---
### 9.4 LinkedList

LinkedList uses a doubly linked list internally and implements both List and Deque.

### Example


```java
LinkedList<Integer> list = new LinkedList<>();

list.add(20);
list.addFirst(10);
list.addLast(30);

System.out.println(list);

list.removeFirst();
list.removeLast();

System.out.println(list);
```


### Output:

[10, 20, 30]
[20]
ArrayList vs LinkedList

| Operation | ArrayList | LinkedList |
| --- | --- | --- |
| Random access | O(1) | O(n) |
| Append | O(1) amortized | O(1) |
| Insert at beginning | O(n) | O(1) |
| Remove first element | O(n) | O(1) |
| Find element | O(n) | O(n) |
| Memory overhead | Lower generally | Higher generally |

LinkedList insertion is only O(1) once the insertion position is already known. Finding an arbitrary position may take O(n).
