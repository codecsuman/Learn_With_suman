---
{
  "schemaVersion": 1,
  "id": "java-java-technical-interview-preparation-frequently-as-difference-between-arraylist-and-linkedlist-f6e284ebe0",
  "slug": "difference-between-arraylist-and-linkedlist",
  "title": "Difference between ArrayList and LinkedList",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17999,
  "sourceEndLine": 18009,
  "sourceHeading": "Difference between ArrayList and LinkedList"
}
---
### 12. Difference between ArrayList and LinkedList


| Operation | ArrayList | LinkedList |
| --- | --- | --- |
| Internal structure | Resizable array | Doubly linked list |
| Access by index | O(1) | O(n) |
| Append | Amortized O(1) | O(1) |
| Insert at beginning | O(n) | O(1) |
| Remove by index | O(n) worst case | O(n) worst case |
| Memory overhead | Usually lower | Usually higher |

LinkedList insertion or deletion is O(1) when the relevant node position has already been reached.

ArrayList is usually preferable for general-purpose list usage.
