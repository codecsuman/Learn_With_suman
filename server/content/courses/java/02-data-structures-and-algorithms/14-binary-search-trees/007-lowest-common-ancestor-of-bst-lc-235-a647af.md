---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-lowest-common-ancestor-of-bst-lc-235-a647afa779",
  "slug": "lowest-common-ancestor-of-bst-lc-235",
  "title": "Lowest Common Ancestor of BST — LC 235",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 235,
  "sourceStartLine": 13361,
  "sourceEndLine": 13380,
  "sourceHeading": "Lowest Common Ancestor of BST — LC 235"
}
---
### 14.7 Lowest Common Ancestor of BST — LC 235


```java
public TreeNode lowestCommonAncestor(
        TreeNode root, TreeNode p, TreeNode q) {

    while (root != null) {

        if (p.val < root.val && q.val < root.val)

            root = root.left;

        else if (p.val > root.val && q.val > root.val)

            root = root.right;

        else return root;
    }

    return null;
}
```

Time: O(h). Space: O(1).
