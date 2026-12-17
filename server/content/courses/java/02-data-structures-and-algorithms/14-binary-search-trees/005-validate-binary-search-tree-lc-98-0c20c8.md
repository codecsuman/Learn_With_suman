---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-trees-validate-binary-search-tree-lc-98-0c20c8e5e7",
  "slug": "validate-binary-search-tree-lc-98",
  "title": "Validate Binary Search Tree — LC 98",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 98,
  "sourceStartLine": 13318,
  "sourceEndLine": 13335,
  "sourceHeading": "Validate Binary Search Tree — LC 98",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 14.5 Validate Binary Search Tree — LC 98

The entire subtree must obey inherited bounds, not just its parent relationship.

```java
public boolean isValidBST(TreeNode root) {

    return valid(root, Long.MIN_VALUE, Long.MAX_VALUE);
}

boolean valid(TreeNode node, long min, long max) {

    if (node == null) return true;

    if (node.val <= min || node.val >= max)
        return false;

    return valid(node.left, min, node.val)
        && valid(node.right, node.val, max);
}
```

Time: O(n). Space: O(h).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Validate strict BST ordering: every left descendant is smaller and every right descendant is greater.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** For each node scan entire left/right subtrees for extrema: O(n²) worst case.

**Chosen approach and correctness:** Carry an exclusive lower/upper bound inherited from all ancestors. Comparing only with the direct parent misses deeper violations. long sentinel bounds admit both extreme int values.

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

static boolean isValidBST(TreeNode root){return valid(root,Long.MIN_VALUE,Long.MAX_VALUE);}
static boolean valid(TreeNode node,long low,long high){return node==null || (low<node.val&&node.val<high&&valid(node.left,low,node.val)&&valid(node.right,node.val,high));}
public static void main(String[] args) {
TreeNode r=new TreeNode(2);r.left=new TreeNode(1);r.right=new TreeNode(3);System.out.println(isValidBST(r));
}
}
```

## Expected output

```text
true
```

## Code explanation and dry run

root2 within(-inf,+inf); left1 within(-inf,2); right3 within(2,+inf): valid.

Carry an exclusive lower/upper bound inherited from all ancestors. Comparing only with the direct parent misses deeper violations. long sentinel bounds admit both extreme int values.

## Time and space complexity

O(n) time, O(h) recursion space.

## Edge cases and common mistakes

Duplicates are invalid under strict LC BST rules. An empty tree is valid. Test a descendant violating a grandparent bound.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
