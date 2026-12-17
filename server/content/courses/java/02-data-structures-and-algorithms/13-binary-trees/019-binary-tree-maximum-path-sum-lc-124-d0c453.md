---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-trees-binary-tree-maximum-path-sum-lc-124-d0c4538ff2",
  "slug": "binary-tree-maximum-path-sum-lc-124",
  "title": "Binary Tree Maximum Path Sum — LC 124",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 124,
  "sourceStartLine": 13168,
  "sourceEndLine": 13195,
  "sourceHeading": "Binary Tree Maximum Path Sum — LC 124",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 13.19 Binary Tree Maximum Path Sum — LC 124

Track the best path through each node. Return only a one-sided path to the parent.

```java
int best;

public int maxPathSum(TreeNode root) {

    best = Integer.MIN_VALUE;

    gain(root);

    return best;
}

int gain(TreeNode node) {

    if (node == null) return 0;

    int left = Math.max(0, gain(node.left));

    int right = Math.max(0, gain(node.right));

    best = Math.max(best, node.val + left + right);

    return node.val + Math.max(left, right);
}
```

Why ignore negative branch contributions? They would reduce the path sum.

Time: O(n). Space: O(h).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the maximum sum of a nonempty simple path in a binary tree; a path may start and end anywhere.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Start paths from every node and enumerate destinations: O(n²) traversal work.

**Chosen approach and correctness:** gain(node) returns the best downward single-branch path that can extend to the parent. The global best may join both positive child gains through node. A negative gain is discarded, but node itself is always included.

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

static int maxPathSum(TreeNode root){if(root==null)throw new IllegalArgumentException();int[] best={Integer.MIN_VALUE};gain(root,best);return best[0];}
static int gain(TreeNode node,int[] best){if(node==null)return 0;int left=Math.max(0,gain(node.left,best)),right=Math.max(0,gain(node.right,best));best[0]=Math.max(best[0],node.val+left+right);return node.val+Math.max(left,right);}
public static void main(String[] args) {
TreeNode r=new TreeNode(-10);r.left=new TreeNode(9);r.right=new TreeNode(20);r.right.left=new TreeNode(15);r.right.right=new TreeNode(7);System.out.println(maxPathSum(r));
}
}
```

## Expected output

```text
42
```

## Code explanation and dry run

At20: gains15,7 -> joined sum42; return35 upward. At-10 joining9 and35 gives34, so global42 remains.

gain(node) returns the best downward single-branch path that can extend to the parent. The global best may join both positive child gains through node. A negative gain is discarded, but node itself is always included.

## Time and space complexity

O(n) time and O(h) recursion space; h can be n for a skewed tree.

## Edge cases and common mistakes

All-negative trees must return the largest node, not0. Use long for sums beyond LC bounds.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
