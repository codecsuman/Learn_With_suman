# MODULE 13 — Binary Trees

## 13.1 Introduction

A binary tree is a hierarchical data structure where each node has at most two children.

```mermaid
flowchart TD
    A["1"] --> B["2"]
    A --> C["3"]
    B --> D["4"]
    B --> E["5"]
    C --> F["6"]
    C --> G["7"]
```

### Important terminology

| Term | Meaning |
|---|---|
| Root | Topmost node |
| Parent | Node directly above another node |
| Child | Node directly below another node |
| Leaf | Node without children |
| Depth | Distance from root |
| Height | Longest downward distance to a leaf |
| Subtree | A node and all its descendants |
| Diameter | Longest path between two nodes |

### Java implementation

```java
class TreeNode {

    int val;

    TreeNode left;

    TreeNode right;

    TreeNode(int val) {

        this.val = val;
    }
}
```

```java
TreeNode root = new TreeNode(1);

root.left = new TreeNode(2);

root.right = new TreeNode(3);

root.left.left = new TreeNode(4);

root.left.right = new TreeNode(5);

root.right.left = new TreeNode(6);

root.right.right = new TreeNode(7);
```

---

## 13.2 Depth-First Traversals

### Preorder

Root → Left → Right

```java
void preorder(TreeNode root) {

    if (root == null) return;

    System.out.print(root.val + " ");

    preorder(root.left);

    preorder(root.right);
}
```

Output: `1 2 4 5 3 6 7`

### Inorder

Left → Root → Right

```java
void inorder(TreeNode root) {

    if (root == null) return;

    inorder(root.left);

    System.out.print(root.val + " ");

    inorder(root.right);
}
```

Output: `4 2 5 1 6 3 7`

### Postorder

Left → Right → Root

```java
void postorder(TreeNode root) {

    if (root == null) return;

    postorder(root.left);

    postorder(root.right);

    System.out.print(root.val + " ");
}
```

Output: `4 5 2 6 7 3 1`

All three require O(n) time and O(h) recursion space, where `h` is tree height.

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

---

## 13.6 Binary Tree Practice Problems

| Problem | Solution approach |
|---|---|
| LC 110 — Balanced Binary Tree | Return height or failure marker `-1` |
| LC 100 — Same Tree | Compare corresponding nodes recursively |
| LC 101 — Symmetric Tree | Compare mirrored children |
| LC 226 — Invert Binary Tree | Swap children recursively |
| LC 199 — Right Side View | Last node of each BFS level |
| LC 103 — Zigzag Traversal | Alternate traversal direction |
| Top View | First node at each horizontal distance using BFS |
| Bottom View | Last node at each horizontal distance using BFS |
| Boundary Traversal | Root, left boundary, leaves, reversed right boundary |
| LC 987 — Vertical Traversal | Sort by column, row and node value |
| LC 112 — Path Sum | Subtract node values until a leaf |
| LC 236 — Lowest Common Ancestor | Combine results from left and right |
| LC 105 — Construct Binary Tree | Preorder root and inorder index map |
| LC 124 — Maximum Path Sum | Maximum downward gain and global best |
| LC 297 — Serialize and Deserialize | Encode structure with null markers |

### Important tree patterns

- Recursive DFS
- Iterative DFS
- Level-order BFS
- Height calculation
- Returning information from children
- Global maximum tracking
- Root-to-leaf paths
- Horizontal distance
- Tree construction
