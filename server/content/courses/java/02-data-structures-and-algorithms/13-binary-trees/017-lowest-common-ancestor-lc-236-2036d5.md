---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-lowest-common-ancestor-lc-236-2036d50c57",
  "slug": "lowest-common-ancestor-lc-236",
  "title": "Lowest Common Ancestor — LC 236",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 236,
  "sourceStartLine": 13110,
  "sourceEndLine": 13130,
  "sourceHeading": "Lowest Common Ancestor — LC 236",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 13.17 Lowest Common Ancestor — LC 236


```java
public TreeNode lowestCommonAncestor(
        TreeNode root, TreeNode p, TreeNode q) {

    if (root == null || root == p || root == q)
        return root;

    TreeNode left = lowestCommonAncestor(root.left, p, q);

    TreeNode right = lowestCommonAncestor(root.right, p, q);

    if (left != null && right != null)
        return root;

    return left != null ? left : right;
}
```

If p and q are found in different subtrees, the current node is their LCA.

Assumes both requested nodes exist, as guaranteed by LC 236.

Time: O(n). Space: O(h).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the lowest common ancestor of two existing node references in a binary tree.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Record parent pointers and ancestor sets: O(n) extra storage.

**Chosen approach and correctness:** If root equals a target, return it. Recursively search both subtrees; two non-null results mean the targets split below this root, making it their lowest joining ancestor.

## Complete Java solution

Save as `Main.java`, then run `javac Main.java` and `java Main`. For LeetCode, copy the named method/class into its supplied skeleton; the judge supplies ListNode/TreeNode/Node where relevant. Remove the console fixture and unused helpers there.

```java
import java.util.*;

public class Main {

static class ListNode {
    int val; ListNode next;
    ListNode(int value) { val = value; }
    ListNode(int value, ListNode next) { val = value; this.next = next; }
}
static ListNode list(int... values) {
    ListNode dummy = new ListNode(0), tail = dummy;
    for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
    return dummy.next;
}
static String show(ListNode node) {
    List<Integer> values = new ArrayList<>();
    for (; node != null; node = node.next) values.add(node.val);
    return values.toString();
}
static class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int value) { val = value; }
}
static class Node {
    int val; Node next, random;
    Node(int value) { val = value; }
}

static TreeNode lowestCommonAncestor(TreeNode root,TreeNode p,TreeNode q){if(root==null||root==p||root==q)return root;TreeNode left=lowestCommonAncestor(root.left,p,q),right=lowestCommonAncestor(root.right,p,q);return left!=null&&right!=null?root:left!=null?left:right;}
public static void main(String[] args) {
TreeNode r=new TreeNode(3);r.left=new TreeNode(5);r.right=new TreeNode(1);System.out.println(lowestCommonAncestor(r,r.left,r.right).val);
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

Left returns node5, right returns node1; both non-null at3 -> return3.

If root equals a target, return it. Recursively search both subtrees; two non-null results mean the targets split below this root, making it their lowest joining ancestor.

## Time and space complexity

O(n) time, O(h) recursion space.

## Edge cases and common mistakes

Targets are guaranteed present in the LC problem. With missing targets, add explicit presence validation. Compare identity, not value.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
