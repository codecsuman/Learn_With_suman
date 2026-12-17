---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-construct-binary-tree-lc-105-d21a89273b",
  "slug": "construct-binary-tree-lc-105",
  "title": "Construct Binary Tree — LC 105",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 105,
  "sourceStartLine": 13131,
  "sourceEndLine": 13167,
  "sourceHeading": "Construct Binary Tree — LC 105"
}
---
### 13.18 Construct Binary Tree — LC 105

Preorder identifies the root. Inorder determines which elements belong to the left and right subtrees.

```java
int preIndex;

Map<Integer, Integer> positions;

public TreeNode buildTree(int[] preorder, int[] inorder) {

    preIndex = 0;

    positions = new HashMap<>();

    for (int i = 0; i < inorder.length; i++)
        positions.put(inorder[i], i);

    return build(preorder, 0, inorder.length - 1);
}

TreeNode build(int[] pre, int l, int r) {

    if (l > r) return null;

    int value = pre[preIndex++];

    TreeNode root = new TreeNode(value);

    int mid = positions.get(value);

    root.left = build(pre, l, mid - 1);

    root.right = build(pre, mid + 1, r);

    return root;
}
```

Requires unique node values and valid traversal arrays.

Time: O(n) average. Space: O(n).
