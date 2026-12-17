---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-hcltech-detect-a-linked-list-cycle-lc-141-2341e63140",
  "slug": "detect-a-linked-list-cycle-lc-141",
  "title": "Detect a linked list cycle — LC 141.",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 141,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Detect a cycle without modifying the linked list.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Record visited node identities in a set: O(n) extra space.

**Chosen approach and correctness:** Floyd uses a slow pointer moving one edge and a fast pointer moving two. In a cycle their relative distance changes by one modulo the cycle length, so they eventually meet. A null fast pointer proves termination.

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

static boolean hasCycle(ListNode head){ListNode slow=head,fast=head;while(fast!=null && fast.next!=null){slow=slow.next;fast=fast.next.next;if(slow==fast)return true;}return false;}
public static void main(String[] args) {
ListNode a=list(1,2,3);a.next.next.next=a.next;System.out.println(hasCycle(a));
}
}
```

## Expected output

```text
true
```

## Code explanation and dry run

After one move slow=2, fast=3; after two slow=3, fast=3, so a cycle exists.

Floyd uses a slow pointer moving one edge and a fast pointer moving two. In a cycle their relative distance changes by one modulo the cycle length, so they eventually meet. A null fast pointer proves termination.

## Time and space complexity

O(n) time and O(1) space.

## Edge cases and common mistakes

Compare node identity, not val. Test self-loop, null and a two-node acyclic list.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
