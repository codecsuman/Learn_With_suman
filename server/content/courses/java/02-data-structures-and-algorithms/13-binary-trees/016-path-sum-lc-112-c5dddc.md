---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-path-sum-lc-112-c5dddcb58e",
  "slug": "path-sum-lc-112",
  "title": "Path Sum — LC 112",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 112,
  "sourceStartLine": 13097,
  "sourceEndLine": 13109,
  "sourceHeading": "Path Sum — LC 112"
}
---
### 13.16 Path Sum — LC 112

Check whether a root-to-leaf path adds up to the target.

```java
public boolean hasPathSum(TreeNode root, int target) {

    if (root == null) return false;

    if (root.left == null && root.right == null)
        return target == root.val;

    return hasPathSum(root.left, target - root.val)
        || hasPathSum(root.right, target - root.val);
}
```

Time: O(n). Space: O(h).
