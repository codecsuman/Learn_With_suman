---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-6-red-black-tree",
  "slug": "23-6-red-black-tree",
  "title": "23.6 Red-Black Tree",
  "order": 18,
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
## 23.6 Red-Black Tree

A Red-Black Tree is a self-balancing BST that uses coloring rules.

### Properties

1. Every node is red or black.
2. The root is black.
3. Null leaves are black.
4. A red node cannot have a red child.
5. Every path from a node to its descendant null leaves has the same number of black nodes.

### Java applications

- `TreeMap`
- `TreeSet`

### AVL versus Red-Black Tree

| Feature | AVL | Red-Black |
|---|---|---|
| Balance | Stricter | Less strict |
| Search | O(log n) | O(log n) |
| Insert | O(log n) | O(log n) |
| Delete | O(log n) | O(log n) |
| Balancing information | Height or balance factor | Color |
