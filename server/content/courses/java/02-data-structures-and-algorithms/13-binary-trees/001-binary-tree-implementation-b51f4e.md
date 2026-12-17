---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-binary-tree-implementation-b51f4e3342",
  "slug": "binary-tree-implementation",
  "title": "Binary tree implementation",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 12783,
  "sourceEndLine": 12812,
  "sourceHeading": "Binary Tree Implementation"
}
---
### 13.1 Binary Tree Implementation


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


### Creating a tree:


```java
TreeNode root = new TreeNode(1);

```

root.left = new TreeNode(2);
root.right = new TreeNode(3);

root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
Root = 1. Leaf nodes = 3, 4 and 5. Maximum depth = 3.
Common terminology

| Term | Meaning |
| --- | --- |
| Root | First node |
| Parent | Node directly above another |
| Child | Node directly below another |
| Leaf | Node with no children |
| Depth | Distance from root, typically measured in edges |
| Height | Longest downward path |
| Subtree | A node and all its descendants |
| Diameter | Longest path connecting two nodes |
