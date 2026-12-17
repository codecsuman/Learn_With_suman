---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-validate-binary-search-tree-lc-98-0c20c8e5e7",
  "slug": "validate-binary-search-tree-lc-98",
  "title": "Validate Binary Search Tree — LC 98",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 98,
  "sourceStartLine": 13318,
  "sourceEndLine": 13335,
  "sourceHeading": "Validate Binary Search Tree — LC 98"
}
---
### 14.5 Validate Binary Search Tree — LC 98

The entire subtree must obey inherited bounds, not just its parent relationship.

```java
public boolean isValidBST(TreeNode root) {

    return valid(root, Long.MIN_VALUE, Long.MAX_VALUE);
}

boolean valid(TreeNode node, long min, long max) {

    if (node == null) return true;

    if (node.val <= min || node.val >= max)
        return false;

    return valid(node.left, min, node.val)
        && valid(node.right, node.val, max);
}
```

Time: O(n). Space: O(h).
