---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-recover-binary-search-tree-lc-99-1141f38379",
  "slug": "recover-binary-search-tree-lc-99",
  "title": "Recover Binary Search Tree — LC 99",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 99,
  "sourceStartLine": 13445,
  "sourceEndLine": 13484,
  "sourceHeading": "Recover Binary Search Tree — LC 99"
}
---
### 14.10 Recover Binary Search Tree — LC 99

Two node values have been swapped.

Use inorder traversal and find violations where the previous value exceeds the current value.

```java
TreeNode previous, first, second;

void detect(TreeNode root) {

    if (root == null) return;

    detect(root.left);

    if (previous != null && previous.val > root.val) {

        if (first == null) first = previous;

        second = root;
    }

    previous = root;

    detect(root.right);
}

public void recoverTree(TreeNode root) {

    previous = first = second = null;

    detect(root);

    if (first != null && second != null) {

        int temp = first.val;

        first.val = second.val;

        second.val = temp;
    }
}
```

Time: O(n). Space: O(h). Morris inorder traversal offers an O(1) auxiliary-space alternative.
