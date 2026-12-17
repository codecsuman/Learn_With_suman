---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-delete-node-in-a-bst-lc-450-86069d2834",
  "slug": "delete-node-in-a-bst-lc-450",
  "title": "Delete Node in a BST — LC 450",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 450,
  "sourceStartLine": 13282,
  "sourceEndLine": 13317,
  "sourceHeading": "Delete Node in a BST — LC 450"
}
---
### 14.4 Delete Node in a BST — LC 450


### Three cases:

- No children: remove node.
- One child: replace node with its child.
- Two children: replace value with the inorder successor, then delete that successor.

```java
public TreeNode deleteNode(TreeNode root, int key) {

    if (root == null) return null;

    if (key < root.val) {

        root.left = deleteNode(root.left, key);

    } else if (key > root.val) {

        root.right = deleteNode(root.right, key);

    } else {

        if (root.left == null) return root.right;

        if (root.right == null) return root.left;

        TreeNode successor = root.right;

        while (successor.left != null)
            successor = successor.left;

        root.val = successor.val;

        root.right = deleteNode(root.right, successor.val);
    }

    return root;
}
```

Time: O(h). Space: O(h) recursion.
