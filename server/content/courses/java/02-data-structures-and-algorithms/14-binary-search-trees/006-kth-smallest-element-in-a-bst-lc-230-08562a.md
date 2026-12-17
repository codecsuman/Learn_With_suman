---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-kth-smallest-element-in-a-bst-lc-230-08562acf45",
  "slug": "kth-smallest-element-in-a-bst-lc-230",
  "title": "Kth Smallest Element in a BST — LC 230",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 230,
  "sourceStartLine": 13336,
  "sourceEndLine": 13360,
  "sourceHeading": "Kth Smallest Element — LC 230"
}
---
### 14.6 Kth Smallest Element — LC 230

Inorder traversal of a strict BST visits elements in ascending order.

```java
public int kthSmallest(TreeNode root, int k) {

    Deque<TreeNode> stack = new ArrayDeque<>();

    while (root != null || !stack.isEmpty()) {

        while (root != null) {

            stack.push(root);

            root = root.left;
        }

        root = stack.pop();

        if (--k == 0) return root.val;

        root = root.right;
    }

    throw new IllegalArgumentException("Invalid k");
}
```

Time: O(h+k). Space: O(h).
