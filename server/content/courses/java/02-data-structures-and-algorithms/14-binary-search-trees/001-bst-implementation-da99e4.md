---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-bst-implementation-da99e4cfe9",
  "slug": "bst-implementation",
  "title": "BST implementation",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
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
