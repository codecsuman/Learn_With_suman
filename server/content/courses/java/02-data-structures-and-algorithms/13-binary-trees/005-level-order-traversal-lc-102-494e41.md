---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-level-order-traversal-lc-102-494e41038b",
  "slug": "level-order-traversal-lc-102",
  "title": "Level order traversal — LC 102",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 102,
  "sourceStartLine": 12852,
  "sourceEndLine": 12886,
  "sourceHeading": "Level Order Traversal — LC 102"
}
---
### 13.5 Level Order Traversal — LC 102

Use breadth-first search and a queue to process one level at a time.

```java
public List<List<Integer>> levelOrder(TreeNode root) {

    List<List<Integer>> ans = new ArrayList<>();

    if (root == null) return ans;

    Queue<TreeNode> q = new ArrayDeque<>();

    q.offer(root);

    while (!q.isEmpty()) {

        int size = q.size();

        List<Integer> level = new ArrayList<>();

        for (int i = 0; i < size; i++) {

            TreeNode node = q.poll();

            level.add(node.val);

            if (node.left != null) q.offer(node.left);

            if (node.right != null) q.offer(node.right);
        }

        ans.add(level);
    }

    return ans;
}
```

Time: O(n). Space: O(w), where w is the maximum width of the tree.
