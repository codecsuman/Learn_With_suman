---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-invert-binary-tree-lc-226-eb4f4ef317",
  "slug": "invert-binary-tree-lc-226",
  "title": "Invert Binary Tree — LC 226",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 226,
  "sourceStartLine": 12976,
  "sourceEndLine": 12989,
  "sourceHeading": "Invert Binary Tree — LC 226"
}
---
### 13.11 Invert Binary Tree — LC 226


```java
public TreeNode invertTree(TreeNode root) {

    if (root == null) return null;

    TreeNode temp = root.left;

    root.left = invertTree(root.right);

    root.right = invertTree(temp);

    return root;
}
```

Time: O(n). Space: O(h).
