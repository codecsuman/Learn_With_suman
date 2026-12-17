---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-14-3-insert-into-a-bst-lc-701",
  "slug": "14-3-insert-into-a-bst-lc-701",
  "title": "14.3 Insert into a BST — LC 701",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search Trees",
  "difficulty": "beginner"
}
---
## 14.3 Insert into a BST — LC 701

```java
public TreeNode insertIntoBST(TreeNode root, int val) {

    if (root == null) {
        return new TreeNode(val);
    }

    if (val < root.val) {

        root.left = insertIntoBST(root.left, val);

    } else if (val > root.val) {

        root.right = insertIntoBST(root.right, val);
    }

    return root;
}
```

This implementation ignores duplicates.
