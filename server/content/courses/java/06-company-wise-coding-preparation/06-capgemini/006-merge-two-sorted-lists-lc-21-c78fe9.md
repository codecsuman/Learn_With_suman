---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-capgemini-merge-two-sorted-lists-lc-21-c78fe99d50",
  "slug": "merge-two-sorted-lists-lc-21",
  "title": "Merge Two Sorted Lists — LC 21.",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 21,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Merge two ascending singly linked lists by reusing their nodes.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Collect values, sort and build a new list: O((m+n) log(m+n)) time and O(m+n) space.

**Chosen approach and correctness:** A dummy head removes the special case of the first output node. Link the smaller current node and advance that input; append the remaining suffix when one list ends.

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

static ListNode mergeTwoLists(ListNode a,ListNode b){ListNode dummy=new ListNode(0),tail=dummy;while(a!=null && b!=null){if(a.val<=b.val){tail.next=a;a=a.next;}else{tail.next=b;b=b.next;}tail=tail.next;}tail.next=a!=null?a:b;return dummy.next;}
public static void main(String[] args) {
System.out.println(show(mergeTwoLists(list(1,4),list(2,3))));
}
}
```

## Expected output

```text
[1, 2, 3, 4]
```

## Code explanation and dry run

Take1 from A,2 from B,3 from B; B ends, append A suffix4.

A dummy head removes the special case of the first output node. Link the smaller current node and advance that input; append the remaining suffix when one list ends.

## Time and space complexity

O(m+n) time, O(1) auxiliary space; reuses input nodes.

## Edge cases and common mistakes

Inputs must be acyclic and disjoint. Null inputs work. Do not expect original lists to remain structurally independent.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
