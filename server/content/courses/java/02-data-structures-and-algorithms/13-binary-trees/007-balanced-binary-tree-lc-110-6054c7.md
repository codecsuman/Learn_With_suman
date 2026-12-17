---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-balanced-binary-tree-lc-110-6054c7cfb0",
  "slug": "balanced-binary-tree-lc-110",
  "title": "Balanced Binary Tree — LC 110",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 110,
  "sourceStartLine": 12898,
  "sourceEndLine": 12920,
  "sourceHeading": "Balanced Binary Tree — LC 110"
}
---
### 13.7 Balanced Binary Tree — LC 110

A height-balanced tree has left and right subtree heights differing by at most one at every node.

```java
public boolean isBalanced(TreeNode root) {

    return height(root) != -1;
}

private int height(TreeNode root) {

    if (root == null) return 0;

    int left = height(root.left);

    if (left == -1) return -1;

    int right = height(root.right);

    if (right == -1 || Math.abs(left - right) > 1)
        return -1;

    return 1 + Math.max(left, right);
}
```

Time: O(n). Space: O(h). This avoids recalculating subtree heights.
