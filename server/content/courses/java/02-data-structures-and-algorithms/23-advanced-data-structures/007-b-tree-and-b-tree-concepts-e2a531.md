---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-struc-b-tree-and-b-tree-concepts-e2a5311b40",
  "slug": "b-tree-and-b-tree-concepts",
  "title": "B-tree and B+ tree concepts",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 17415,
  "sourceEndLine": 17428,
  "sourceHeading": "B-Tree and B+ Tree Concepts"
}
---
### 23.7 B-Tree and B+ Tree Concepts

These are multiway balanced search trees widely used in database and storage systems.

Unlike binary trees, a node may contain multiple sorted keys and multiple children.
B-tree
- Keys and associated records may be stored in internal nodes and leaves.
- High branching factor keeps tree height small.
- Can reduce disk or storage page accesses.
B+ tree
- Internal nodes act as routing/index structures.
- Records or record references are stored in leaves.
- Leaves are commonly linked for efficient sequential range scans.
Simplified B+ tree. Linked leaf nodes allow efficient range scanning after a starting key is located.
Database indexes commonly use B-tree-family structures because high branching factors help minimize page accesses.
