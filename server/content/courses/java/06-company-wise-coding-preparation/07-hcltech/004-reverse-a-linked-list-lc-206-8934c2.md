---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-hcltech-reverse-a-linked-list-lc-206-8934c268e0",
  "slug": "reverse-a-linked-list-lc-206",
  "title": "Reverse a linked list — LC 206.",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 206,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Reverse a singly linked list in place.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Push node values to a stack and build a new reversed list: O(n) extra space.

**Chosen approach and correctness:** Keep prev as the reversed prefix and current as the unread suffix. Save next before redirecting current.next, otherwise the rest of the list would be lost.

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

static ListNode reverseList(ListNode head){ListNode prev=null;while(head!=null){ListNode next=head.next;head.next=prev;prev=head;head=next;}return prev;}
public static void main(String[] args) {
System.out.println(show(reverseList(list(1,2,3))));
}
}
```

## Expected output

```text
[3, 2, 1]
```

## Code explanation and dry run

prev=null -> 1->null -> 2->1->null -> 3->2->1->null.

Keep prev as the reversed prefix and current as the unread suffix. Save next before redirecting current.next, otherwise the rest of the list would be lost.

## Time and space complexity

O(n) time and O(1) auxiliary space.

## Edge cases and common mistakes

Null and one-node lists work. Cyclic inputs are outside this method contract.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
