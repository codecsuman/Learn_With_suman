---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-middle-of-the-linked-list-lc-876-51df93e8ac",
  "slug": "middle-of-the-linked-list-lc-876",
  "title": "Middle of the Linked List — LC 876",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 876,
  "sourceStartLine": 10290,
  "sourceEndLine": 10314,
  "sourceHeading": "Middle of the Linked List — LC 876",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 10.7 Middle of the Linked List — LC 876

Use fast and slow pointers.
- Slow moves one node at a time.
- Fast moves two nodes at a time.
- When fast reaches the end, slow reaches the middle.
public ListNode middleNode(ListNode head) {

    ListNode slow = head;

    ListNode fast = head;


```java
    while (fast != null && fast.next != null) {

        slow = slow.next;

        fast = fast.next.next;
    }

    return slow;
}
```

For [1,2,3,4,5], the middle is 3.

For [1,2,3,4,5,6], this version returns the second middle: 4.

Time: O(n). Space: O(1).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the middle node; for even length return the second middle.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Count nodes in one pass and advance n/2 in a second: still O(n), but two traversals.

**Chosen approach and correctness:** Move slow once and fast twice. When fast cannot advance two edges, slow has covered half the list; the loop condition naturally picks the second middle for even lengths.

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

static ListNode middleNode(ListNode head){ListNode slow=head,fast=head;while(fast!=null && fast.next!=null){slow=slow.next;fast=fast.next.next;}return slow;}
public static void main(String[] args) {
System.out.println(middleNode(list(1,2,3,4)).val);
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

Start both at1; first move slow2/fast3; second move slow3/fastnull; return3.

Move slow once and fast twice. When fast cannot advance two edges, slow has covered half the list; the loop condition naturally picks the second middle for even lengths.

## Time and space complexity

O(n) time and O(1) space.

## Edge cases and common mistakes

An empty list returns null; callers must check before dereferencing. Test odd length and one node.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
