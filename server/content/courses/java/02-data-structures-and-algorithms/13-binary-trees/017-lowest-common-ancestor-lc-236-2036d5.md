---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-lowest-common-ancestor-lc-236-2036d50c57",
  "slug": "lowest-common-ancestor-lc-236",
  "title": "Lowest Common Ancestor — LC 236",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 236,
  "sourceStartLine": 13110,
  "sourceEndLine": 13130,
  "sourceHeading": "Lowest Common Ancestor — LC 236"
}
---
### 13.17 Lowest Common Ancestor — LC 236


```java
public TreeNode lowestCommonAncestor(
        TreeNode root, TreeNode p, TreeNode q) {

    if (root == null || root == p || root == q)
        return root;

    TreeNode left = lowestCommonAncestor(root.left, p, q);

    TreeNode right = lowestCommonAncestor(root.right, p, q);

    if (left != null && right != null)
        return root;

    return left != null ? left : right;
}
```

If p and q are found in different subtrees, the current node is their LCA.

Assumes both requested nodes exist, as guaranteed by LC 236.

Time: O(n). Space: O(h).
