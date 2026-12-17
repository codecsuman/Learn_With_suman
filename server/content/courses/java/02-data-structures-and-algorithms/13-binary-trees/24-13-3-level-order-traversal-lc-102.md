---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-13-3-level-order-traversal-lc-102",
  "slug": "13-3-level-order-traversal-lc-102",
  "title": "13.3 Level Order Traversal — LC 102",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Trees",
  "difficulty": "beginner"
}
---
## 13.3 Level Order Traversal — LC 102

Use Breadth-First Search with a queue.

```java
class Solution {

    public List<List<Integer>> levelOrder(TreeNode root) {

        List<List<Integer>> result = new ArrayList<>();

        if (root == null) return result;

        Queue<TreeNode> queue = new ArrayDeque<>();

        queue.offer(root);

        while (!queue.isEmpty()) {

            int size = queue.size();

            List<Integer> level = new ArrayList<>();

            for (int i = 0; i < size; i++) {

                TreeNode node = queue.poll();

                level.add(node.val);

                if (node.left != null) {

                    queue.offer(node.left);
                }

                if (node.right != null) {

                    queue.offer(node.right);
                }
            }

            result.add(level);
        }

        return result;
    }
}
```

Output:

```text
[[1],[2,3],[4,5,6,7]]
```

Time O(n), extra queue space O(maximum width).
