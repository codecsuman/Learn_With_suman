---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-14-5-validate-binary-search-tree-lc-98",
  "slug": "14-5-validate-binary-search-tree-lc-98",
  "title": "14.5 Validate Binary Search Tree — LC 98",
  "order": 17,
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
