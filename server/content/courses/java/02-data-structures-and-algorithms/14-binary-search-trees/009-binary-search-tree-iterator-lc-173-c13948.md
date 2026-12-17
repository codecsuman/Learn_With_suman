---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-binary-search-tree-iterator-lc-173-c13948a2a3",
  "slug": "binary-search-tree-iterator-lc-173",
  "title": "Binary Search Tree Iterator — LC 173",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 173,
  "sourceStartLine": 13409,
  "sourceEndLine": 13444,
  "sourceHeading": "Binary Search Tree Iterator — LC 173"
}
---
### 14.9 Binary Search Tree Iterator — LC 173

Maintain the left spine in a stack to simulate lazy inorder traversal.

```java
class BSTIterator {

    Deque<TreeNode> stack = new ArrayDeque<>();

    BSTIterator(TreeNode root) {

        pushLeft(root);
    }

    private void pushLeft(TreeNode node) {

        while (node != null) {

            stack.push(node);

            node = node.left;
        }
    }

    public int next() {

        TreeNode node = stack.pop();

        pushLeft(node.right);

        return node.val;
    }

    public boolean hasNext() {

        return !stack.isEmpty();
    }
}
```

Amortized next(): O(1). Space: O(h).
