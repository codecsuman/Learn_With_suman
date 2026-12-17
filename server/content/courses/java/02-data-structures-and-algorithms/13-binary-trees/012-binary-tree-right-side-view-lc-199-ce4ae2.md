---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-binary-tree-right-side-view-lc-199-ce4ae2cf4c",
  "slug": "binary-tree-right-side-view-lc-199",
  "title": "Binary Tree Right Side View — LC 199",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 199,
  "sourceStartLine": 12990,
  "sourceEndLine": 13000,
  "sourceHeading": "Binary Tree Right Side View — LC 199"
}
---
### 13.12 Binary Tree Right Side View — LC 199

Perform level-order traversal and add the last node of each level.


### Modify the level-order template:


```java
if (i == size - 1) {

    ans.add(node.val);
}
```

Alternatively, perform a right-first DFS and record the first visited node at every depth.

Time: O(n). Space: O(w) for BFS or O(h) for DFS.
