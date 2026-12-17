---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-14-4-delete-node-in-a-bst-lc-450",
  "slug": "14-4-delete-node-in-a-bst-lc-450",
  "title": "14.4 Delete Node in a BST — LC 450",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search Trees",
  "difficulty": "intermediate"
}
---
## 14.4 Delete Node in a BST — LC 450

There are three deletion cases.

1. Node with no children.
2. Node with one child.
3. Node with two children.

For two children, replace the node value with its inorder successor and delete that successor.

```java
public TreeNode deleteNode(TreeNode root, int key) {

    if (root == null) return null;

    if (key < root.val) {

        root.left = deleteNode(root.left, key);

    } else if (key > root.val) {

        root.right = deleteNode(root.right, key);

    } else {

        if (root.left == null) {
            return root.right;
        }

        if (root.right == null) {
            return root.left;
        }

        TreeNode successor = root.right;

        while (successor.left != null) {

            successor = successor.left;
        }

        root.val = successor.val;

        root.right = deleteNode(
            root.right,
            successor.val
        );
    }

    return root;
}
```
