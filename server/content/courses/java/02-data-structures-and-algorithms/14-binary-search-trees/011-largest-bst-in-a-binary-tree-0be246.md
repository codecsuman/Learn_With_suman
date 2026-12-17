---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-largest-bst-in-a-binary-tree-0be24630a7",
  "slug": "largest-bst-in-a-binary-tree",
  "title": "Largest BST in a binary tree",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 13485,
  "sourceEndLine": 13518,
  "sourceHeading": "Largest BST in a Binary Tree"
}
---
### 14.11 Largest BST in a Binary Tree


### Perform postorder traversal. Each subtree returns:

- Whether it is a BST.
- Minimum value.
- Maximum value.
- Size of its largest BST.
record Info(boolean bst, long min, long max, int size) {}

Info largest(TreeNode root) {

    if (root == null)
        return new Info(true, Long.MAX_VALUE,
                        Long.MIN_VALUE, 0);

    Info l = largest(root.left);
    Info r = largest(root.right);

    if (l.bst() &amp;&amp; r.bst() &amp;&amp;

```java
        l.max() < root.val && root.val < r.min()) {

        return new Info(
            true,
            Math.min(l.min(), root.val),
            Math.max(r.max(), root.val),
            l.size() + r.size() + 1
        );
    }

    return new Info(false, 0, 0,
                    Math.max(l.size(), r.size()));
}
```

Return largest(root).size().

Time: O(n). Space: O(h).
