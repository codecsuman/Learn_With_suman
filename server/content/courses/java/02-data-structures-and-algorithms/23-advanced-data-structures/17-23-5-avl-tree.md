---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-advanced-data-structures-23-5-avl-tree",
  "slug": "23-5-avl-tree",
  "title": "23.5 AVL Tree",
  "order": 17,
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
## 23.5 AVL Tree

An AVL tree is a self-balancing Binary Search Tree.

### Balance factor

\[
BF=Height(left)-Height(right)
\]

Valid values:

```text
-1, 0, 1
```

When the balance factor becomes invalid, rotations restore balance.

### Rotation types

| Imbalance | Required rotation |
|---|---|
| LL | Right rotation |
| RR | Left rotation |
| LR | Left rotation followed by right rotation |
| RL | Right rotation followed by left rotation |

### Example

Before rotation:

```mermaid
flowchart TD
    A["30"] --> B["20"]
    B --> C["10"]
```

After right rotation:

```mermaid
flowchart TD
    A["20"] --> B["10"]
    A --> C["30"]
```

Search, insertion and deletion take O(log n).
