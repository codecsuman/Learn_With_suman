---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-binary-tree-maximum-path-sum-lc-124-d0c4538ff2",
  "slug": "binary-tree-maximum-path-sum-lc-124",
  "title": "Binary Tree Maximum Path Sum — LC 124",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 124,
  "sourceStartLine": 13168,
  "sourceEndLine": 13195,
  "sourceHeading": "Binary Tree Maximum Path Sum — LC 124"
}
---
### 13.19 Binary Tree Maximum Path Sum — LC 124

Track the best path through each node. Return only a one-sided path to the parent.

```java
int best;

public int maxPathSum(TreeNode root) {

    best = Integer.MIN_VALUE;

    gain(root);

    return best;
}

int gain(TreeNode node) {

    if (node == null) return 0;

    int left = Math.max(0, gain(node.left));

    int right = Math.max(0, gain(node.right));

    best = Math.max(best, node.val + left + right);

    return node.val + Math.max(left, right);
}
```

Why ignore negative branch contributions? They would reduce the path sum.

Time: O(n). Space: O(h).
