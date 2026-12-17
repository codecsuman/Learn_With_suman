---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-postorder-traversal-fb3801463c",
  "slug": "postorder-traversal",
  "title": "Postorder traversal",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 12813,
  "sourceEndLine": 12851,
  "sourceHeading": "Tree Traversals"
}
---
### 13.2–13.4 Tree Traversals

Preorder — Root, Left, Right

```java
void preorder(TreeNode root) {

    if (root == null) return;

    System.out.print(root.val + " ");
    preorder(root.left);
    preorder(root.right);
}
```

Inorder — Left, Root, Right

```java
void inorder(TreeNode root) {

    if (root == null) return;

    inorder(root.left);
    System.out.print(root.val + " ");
    inorder(root.right);
}
```

Postorder — Left, Right, Root

```java
void postorder(TreeNode root) {

    if (root == null) return;

    postorder(root.left);
    postorder(root.right);
    System.out.print(root.val + " ");
}
```

All three traversals take O(n) time and O(h) recursive space, where h is tree height.
Interactive tree traversal visualization
PreorderInorderPostorderLevel
Traversal output4
—
—
—
—
—
—
ResetPreviousVisit next
