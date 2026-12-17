---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-symmetric-tree-lc-101-60910a3e21",
  "slug": "symmetric-tree-lc-101",
  "title": "Symmetric Tree — LC 101",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 101,
  "sourceStartLine": 12960,
  "sourceEndLine": 12975,
  "sourceHeading": "Symmetric Tree — LC 101"
}
---
### 13.10 Symmetric Tree — LC 101

Compare opposite sides of the tree rather than corresponding sides.

```java
public boolean isSymmetric(TreeNode root) {

    return root == null || mirror(root.left, root.right);
}

private boolean mirror(TreeNode a, TreeNode b) {

    if (a == null || b == null) return a == b;

    return a.val == b.val
        && mirror(a.left, b.right)
        && mirror(a.right, b.left);
}
```

Time: O(n). Space: O(h).
