---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-red-black-tree-concepts-d06507a763",
  "slug": "red-black-tree-concepts",
  "title": "Red-black tree concepts",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17399,
  "sourceEndLine": 17414,
  "sourceHeading": "Red-Black Tree Concepts"
}
---
### 23.6 Red-Black Tree Concepts

A red-black tree is another self-balancing binary search tree.
Rules

### 1. Every node is either red or black.


### 2. The root is black.


### 3. Null leaves are treated as black.


### 4. A red node cannot have a red child.


### 5. Every path from a node to descendant null leaves contains the same number of black nodes.

Recoloring and rotations maintain these properties.
Null leaves are omitted. B denotes black; R denotes red.

| AVL Tree | Red-black tree |
| --- | --- |
| Stricter height balance | Less restrictive balance |
| Can favor frequent lookups | Supports good general-purpose update performance |
| Balance through rotations | Balance through recoloring and rotations |
| Search/update O(log n) | Search/update O(log n) |

Java&#x27;s TreeMap uses a red-black tree implementation.
