---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-13-2-depth-first-traversals",
  "slug": "13-2-depth-first-traversals",
  "title": "13.2 Depth-First Traversals",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Trees",
  "difficulty": "beginner"
}
---
## 13.2 Depth-First Traversals

### Preorder

Root → Left → Right

```java
void preorder(TreeNode root) {

    if (root == null) return;

    System.out.print(root.val + " ");

    preorder(root.left);

    preorder(root.right);
}
```

Output: `1 2 4 5 3 6 7`

### Inorder

Left → Root → Right

```java
void inorder(TreeNode root) {

    if (root == null) return;

    inorder(root.left);

    System.out.print(root.val + " ");

    inorder(root.right);
}
```

Output: `4 2 5 1 6 3 7`

### Postorder

Left → Right → Root

```java
void postorder(TreeNode root) {

    if (root == null) return;

    postorder(root.left);

    postorder(root.right);

    System.out.print(root.val + " ");
}
```

Output: `4 5 2 6 7 3 1`

All three require O(n) time and O(h) recursion space, where `h` is tree height.
