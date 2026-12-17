# MODULE 14 — Binary Search Trees

## 14.1 Introduction

A Binary Search Tree follows an ordering rule.

For a BST with unique values:

- Left subtree values are smaller than the root.
- Right subtree values are greater than the root.
- Every subtree follows the same rule.

```mermaid
flowchart TD
    A["8"] --> B["3"]
    A --> C["10"]
    B --> D["1"]
    B --> E["6"]
    C --> F["14"]
    E --> G["4"]
    E --> H["7"]
```

Inorder traversal produces sorted values.

```text
1 3 4 6 7 8 10 14
```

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

---

## 14.5 Validate Binary Search Tree — LC 98

```java
public boolean isValidBST(TreeNode root) {

    return validate(
        root,
        Long.MIN_VALUE,
        Long.MAX_VALUE
    );
}

private boolean validate(
    TreeNode root, long min, long max
) {

    if (root == null) return true;

    if (root.val <= min || root.val >= max) {
        return false;
    }

    return validate(root.left, min, root.val)
        && validate(root.right, root.val, max);
}
```

Checking only immediate children is insufficient. Every node must satisfy all inherited bounds.

---

## 14.6 BST Practice Problems

| Problem | Approach | Time |
|---|---|---|
| LC 230 — Kth Smallest | Inorder traversal | O(h+k) |
| LC 235 — LCA of BST | Follow value comparisons | O(h) |
| Floor in BST | Track greatest value ≤ target | O(h) |
| Ceil in BST | Track smallest value ≥ target | O(h) |
| LC 173 — BST Iterator | Lazy inorder using stack | O(1) amortized per next |
| LC 99 — Recover BST | Detect inorder inversions | O(n) |
| Largest BST in Binary Tree | Postorder with minimum, maximum, size and validity | O(n) |

### BST complexities

| Operation | Balanced | Worst case |
|---|---|---|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Traversal | O(n) | O(n) |
