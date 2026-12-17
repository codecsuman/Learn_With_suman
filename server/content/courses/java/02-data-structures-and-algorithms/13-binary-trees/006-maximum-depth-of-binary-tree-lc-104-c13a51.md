---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-maximum-depth-of-binary-tree-lc-104-c13a51159d",
  "slug": "maximum-depth-of-binary-tree-lc-104",
  "title": "Maximum Depth of Binary Tree — LC 104",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 104,
  "sourceStartLine": 12887,
  "sourceEndLine": 12897,
  "sourceHeading": "Maximum Depth — LC 104"
}
---
### 13.6 Maximum Depth — LC 104


```java
public int maxDepth(TreeNode root) {

    if (root == null) return 0;

    return 1 + Math.max(
        maxDepth(root.left),
        maxDepth(root.right)
    );
}
```

Time: O(n). Space: O(h).
