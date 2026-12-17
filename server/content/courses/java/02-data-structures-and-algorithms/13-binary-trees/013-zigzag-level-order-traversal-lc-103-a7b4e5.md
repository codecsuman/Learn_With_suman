---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-zigzag-level-order-traversal-lc-103-a7b4e5cf42",
  "slug": "zigzag-level-order-traversal-lc-103",
  "title": "Zigzag Level Order Traversal — LC 103",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 103,
  "sourceStartLine": 13001,
  "sourceEndLine": 13021,
  "sourceHeading": "Zigzag Level Order Traversal — LC 103"
}
---
### 13.13 Zigzag Level Order Traversal — LC 103

Perform BFS normally. For alternate levels, place values in the reverse order.
List&lt;Integer&gt; level =
    new ArrayList&lt;&gt;(Collections.nCopies(size, 0));


```java
for (int i = 0; i < size; i++) {

    TreeNode node = q.poll();

    int index = leftToRight ? i : size - 1 - i;

    level.set(index, node.val);

    if (node.left != null) q.offer(node.left);
    if (node.right != null) q.offer(node.right);
}

leftToRight = !leftToRight;
```

Initialize leftToRight = true, then add every level to the result.

Time: O(n). Auxiliary space: O(w).
