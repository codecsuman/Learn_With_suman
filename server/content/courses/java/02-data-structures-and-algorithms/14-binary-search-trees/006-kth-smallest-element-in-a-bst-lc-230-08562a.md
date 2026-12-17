---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-kth-smallest-element-in-a-bst-lc-230-08562acf45",
  "slug": "kth-smallest-element-in-a-bst-lc-230",
  "title": "Kth Smallest Element in a BST — LC 230",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 230,
  "sourceStartLine": 13336,
  "sourceEndLine": 13360,
  "sourceHeading": "Kth Smallest Element — LC 230",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 14.6 Kth Smallest Element — LC 230

Inorder traversal of a strict BST visits elements in ascending order.

```java
public int kthSmallest(TreeNode root, int k) {

    Deque<TreeNode> stack = new ArrayDeque<>();

    while (root != null || !stack.isEmpty()) {

        while (root != null) {

            stack.push(root);

            root = root.left;
        }

        root = stack.pop();

        if (--k == 0) return root.val;

        root = root.right;
    }

    throw new IllegalArgumentException("Invalid k");
}
```

Time: O(h+k). Space: O(h).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the kth smallest value in a BST, where k is 1-based and valid.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Collect and sort all tree values: O(n log n) time and O(n) space, ignoring BST structure.

**Chosen approach and correctness:** Inorder traversal visits a strict BST in ascending order. Use an explicit stack, decrementing k only when visiting a node, not when pushing it.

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

static int kthSmallest(TreeNode root,int k){if(k<=0)throw new IllegalArgumentException();Deque<TreeNode> stack=new ArrayDeque<>();while(root!=null||!stack.isEmpty()){while(root!=null){stack.push(root);root=root.left;}root=stack.pop();if(--k==0)return root.val;root=root.right;}throw new IllegalArgumentException("k exceeds node count");}
public static void main(String[] args) {
TreeNode r=new TreeNode(2);r.left=new TreeNode(1);r.right=new TreeNode(3);System.out.println(kthSmallest(r,2));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

Push2,1; pop1 -> k1; pop2 -> k0, return2.

Inorder traversal visits a strict BST in ascending order. Use an explicit stack, decrementing k only when visiting a node, not when pushing it.

## Time and space complexity

O(h+k) time and O(h) space.

## Edge cases and common mistakes

Validate k and handle null input. Repeated rank queries can use subtree-size augmentation.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
