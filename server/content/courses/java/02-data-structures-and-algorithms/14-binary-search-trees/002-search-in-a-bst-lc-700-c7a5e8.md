---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-search-in-a-bst-lc-700-c7a5e888fe",
  "slug": "search-in-a-bst-lc-700",
  "title": "Search in a BST — LC 700",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 700,
  "sourceStartLine": 13253,
  "sourceEndLine": 13281,
  "sourceHeading": "BST Implementation, Search and Insertion"
}
---
### 14.1–14.3 BST Implementation, Search and Insertion

Search in a BST — LC 700

```java
public TreeNode searchBST(TreeNode root, int val) {

    while (root != null && root.val != val) {

        root = val < root.val ? root.left : root.right;
    }

    return root;
}
```

Insert into a BST — LC 701

```java
public TreeNode insertIntoBST(TreeNode root, int val) {

    if (root == null) return new TreeNode(val);

    if (val < root.val)

        root.left = insertIntoBST(root.left, val);

    else if (val > root.val)

        root.right = insertIntoBST(root.right, val);

    return root;
}
```

Search and insertion take O(h) time.

Balanced tree: O(log n). Skewed tree: O(n).
