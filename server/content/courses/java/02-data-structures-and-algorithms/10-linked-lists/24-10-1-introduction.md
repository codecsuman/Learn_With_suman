---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-10-1-introduction",
  "slug": "10-1-introduction",
  "title": "10.1 Introduction",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Linked Lists",
  "difficulty": "beginner"
}
---
## 10.1 Introduction

A linked list is a linear data structure where elements are stored inside nodes.

Each node contains data and one or more references connecting it to other nodes.

### Basic node

```java
class ListNode {

    int val;

    ListNode next;

    ListNode(int val) {

        this.val = val;

        this.next = null;
    }
}
```

### Visual representation

```mermaid
flowchart LR
    A["10"] --> B["20"]
    B --> C["30"]
    C --> D["null"]
```

### Array versus linked list

| Operation | Array | Singly linked list |
|---|---|---|
| Access by index | O(1) | O(n) |
| Search | O(n) | O(n) |
| Insert at beginning | O(n) | O(1) |
| Delete beginning | O(n) | O(1) |
| Append | O(1) amortized for dynamic arrays | O(1) with tail |
| Memory layout | Contiguous element slots | Separate nodes |
