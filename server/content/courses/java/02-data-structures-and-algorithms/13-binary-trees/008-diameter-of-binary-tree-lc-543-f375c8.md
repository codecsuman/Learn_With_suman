---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-diameter-of-binary-tree-lc-543-f375c856c5",
  "slug": "diameter-of-binary-tree-lc-543",
  "title": "Diameter of Binary Tree — LC 543",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 543,
  "sourceStartLine": 12921,
  "sourceEndLine": 12949,
  "sourceHeading": "Diameter of Binary Tree — LC 543"
}
---
### 13.8 Diameter of Binary Tree — LC 543


### At each node, the number of edges on the longest path through that node is:


```text
\[
leftHeight+rightHeight
\]
```


```java
int diameter;

public int diameterOfBinaryTree(TreeNode root) {

    diameter = 0;

    dfs(root);

    return diameter;
}

private int dfs(TreeNode root) {

    if (root == null) return 0;

    int left = dfs(root.left);

    int right = dfs(root.right);

    diameter = Math.max(diameter, left + right);

    return 1 + Math.max(left, right);
}
```

Time: O(n). Space: O(h).
