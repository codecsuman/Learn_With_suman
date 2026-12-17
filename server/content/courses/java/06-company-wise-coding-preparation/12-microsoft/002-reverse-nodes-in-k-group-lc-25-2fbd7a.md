---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-microsoft-reverse-nodes-in-k-group-lc-25-2fbd7aaac4",
  "slug": "reverse-nodes-in-k-group-lc-25",
  "title": "Reverse Nodes in k-Group — LC 25",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 25,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Reverse every full group of k nodes; leave an incomplete final group unchanged.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Collect all node references in an array and reconnect groups: O(n) extra space.

**Chosen approach and correctness:** Locate the kth node before modifying links. Save groupNext as the boundary, reverse the group toward that boundary, then reconnect its previous head and tail. The dummy handles reversal at the original head.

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

static ListNode reverseKGroup(ListNode head,int k){if(k<=0)throw new IllegalArgumentException();ListNode dummy=new ListNode(0,head),before=dummy;while(true){ListNode kth=before;for(int i=0;i<k&&kth!=null;i++)kth=kth.next;if(kth==null)break;ListNode after=kth.next,oldHead=before.next,prev=after,current=oldHead;while(current!=after){ListNode next=current.next;current.next=prev;prev=current;current=next;}before.next=kth;before=oldHead;}return dummy.next;}
public static void main(String[] args) {
System.out.println(show(reverseKGroup(list(1,2,3,4,5),2)));
}
}
```

## Expected output

```text
[2, 1, 4, 3, 5]
```

## Code explanation and dry run

Confirm nodes1,2 -> reverse2,1; confirm3,4 -> reverse4,3; only5 remains, so stop.

Locate the kth node before modifying links. Save groupNext as the boundary, reverse the group toward that boundary, then reconnect its previous head and tail. The dummy handles reversal at the original head.

## Time and space complexity

O(n) time, O(1) extra space.

## Edge cases and common mistakes

Test k=1, k>n and empty list. Reverse links, not just values.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
