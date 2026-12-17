---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-14-2-search-in-a-bst-lc-700",
  "slug": "14-2-search-in-a-bst-lc-700",
  "title": "14.2 Search in a BST — LC 700",
  "order": 14,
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
## 14.2 Search in a BST — LC 700

```java
public TreeNode searchBST(TreeNode root, int val) {

    while (root != null) {

        if (root.val == val) {
            return root;
        }

        if (val < root.val) {

            root = root.left;

        } else {

            root = root.right;
        }
    }

    return null;
}
```
