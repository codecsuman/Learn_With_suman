---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-13-1-introduction",
  "slug": "13-1-introduction",
  "title": "13.1 Introduction",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Trees",
  "difficulty": "beginner"
}
---
## 13.1 Introduction

A binary tree is a hierarchical data structure where each node has at most two children.

```mermaid
flowchart TD
    A["1"] --> B["2"]
    A --> C["3"]
    B --> D["4"]
    B --> E["5"]
    C --> F["6"]
    C --> G["7"]
```

### Important terminology

| Term | Meaning |
|---|---|
| Root | Topmost node |
| Parent | Node directly above another node |
| Child | Node directly below another node |
| Leaf | Node without children |
| Depth | Distance from root |
| Height | Longest downward distance to a leaf |
| Subtree | A node and all its descendants |
| Diameter | Longest path between two nodes |

### Java implementation

```java
class TreeNode {

    int val;

    TreeNode left;

    TreeNode right;

    TreeNode(int val) {

        this.val = val;
    }
}
```

```java
TreeNode root = new TreeNode(1);

root.left = new TreeNode(2);

root.right = new TreeNode(3);

root.left.left = new TreeNode(4);

root.left.right = new TreeNode(5);

root.right.left = new TreeNode(6);

root.right.right = new TreeNode(7);
```
