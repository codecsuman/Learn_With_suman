---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-7-b-tree-and-b-tree",
  "slug": "23-7-b-tree-and-b-tree",
  "title": "23.7 B-Tree and B+ Tree",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Advanced Data Structures",
  "difficulty": "advanced"
}
---
## 23.7 B-Tree and B+ Tree

Multiway balanced search trees are commonly used for storage and database indexing.

### B-Tree

- Multiple keys per node
- Multiple children
- Records or record references may appear in internal nodes
- All leaves are at the same depth
- High branching factor reduces tree height

### B+ Tree

- Internal nodes guide searching.
- Data entries are stored in leaves.
- Leaf nodes are typically linked.
- Sequential and range access are efficient.

| Feature | B-Tree | B+ Tree |
|---|---|---|
| Data entries | Internal and leaf nodes | Leaf nodes |
| Linked leaves | Optional | Typically present |
| Range queries | Supported | Particularly efficient |
| Common use | Storage indexing | Database indexes |
