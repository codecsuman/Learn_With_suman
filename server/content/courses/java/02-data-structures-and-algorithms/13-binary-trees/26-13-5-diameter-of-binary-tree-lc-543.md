---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-13-5-diameter-of-binary-tree-lc-543",
  "slug": "13-5-diameter-of-binary-tree-lc-543",
  "title": "13.5 Diameter of Binary Tree — LC 543",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Trees",
  "difficulty": "intermediate"
}
---
## 13.5 Diameter of Binary Tree — LC 543

```java
class Solution {

    private int diameter;

    public int diameterOfBinaryTree(TreeNode root) {

        diameter = 0;

        height(root);

        return diameter;
    }

    private int height(TreeNode root) {

        if (root == null) {
            return 0;
        }

        int left = height(root.left);

        int right = height(root.right);

        diameter = Math.max(diameter, left + right);

        return 1 + Math.max(left, right);
    }
}
```

The method returns subtree height while updating the longest path measured in edges.

Time O(n), space O(h).
