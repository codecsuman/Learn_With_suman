---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-13-4-maximum-depth-lc-104",
  "slug": "13-4-maximum-depth-lc-104",
  "title": "13.4 Maximum Depth — LC 104",
  "order": 25,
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
## 13.4 Maximum Depth — LC 104

```java
public int maxDepth(TreeNode root) {

    if (root == null) {
        return 0;
    }

    int left = maxDepth(root.left);

    int right = maxDepth(root.right);

    return 1 + Math.max(left, right);
}
```
