---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-reverse-linked-list-lc-206-d2d32ff5da",
  "slug": "reverse-linked-list-lc-206",
  "title": "Reverse Linked List — LC 206",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 206,
  "sourceStartLine": 10234,
  "sourceEndLine": 10289,
  "sourceHeading": "Reverse Linked List — LC 206",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 10.6 Reverse Linked List — LC 206

Essential linked-list technique
Approach: Three pointers
public ListNode reverseList(ListNode head) {

    ListNode prev = null;

    ListNode current = head;


```java
    while (current != null) {

        // Save next node before changing the link
        ListNode next = current.next;

        // Reverse current node's link
        current.next = prev;

        // Move prev forward
        prev = current;

        // Move current forward
        current = next;
    }

    // New head is previous tail
    return prev;
}
```

Interactive pointer-by-pointer dry run
Reverse Linked List
Reversed portionnull
Remaining portion1 → 2 → 3 → 4
Save next, connect node 1 to prev, then advance both pointers.
ResetPreviousReverse next link
Why save the next node?

### If we do this:

current.next = prev;
before saving current.next, we lose the reference to the remaining original list.

Time: O(n). Space: O(1).
Recursive alternative
public ListNode reverseList(ListNode head) {


```java
    if (head == null || head.next == null) {

        return head;
    }

    ListNode newHead = reverseList(head.next);

    head.next.next = head;

    head.next = null;

    return newHead;
}
```

Time: O(n). Recursive space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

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
