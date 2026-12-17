---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-merge-two-sorted-lists-lc-21-e1e73d1a75",
  "slug": "merge-two-sorted-lists-lc-21",
  "title": "Merge Two Sorted Lists — LC 21",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 21,
  "sourceStartLine": 10315,
  "sourceEndLine": 10355,
  "sourceHeading": "Merge Two Sorted Lists — LC 21",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 10.8 Merge Two Sorted Lists — LC 21

Merge two sorted linked lists into a single sorted list.
public ListNode mergeTwoLists(ListNode list1,
                              ListNode list2) {


```java
    // Dummy node simplifies head management
    ListNode dummy = new ListNode(0);

    ListNode tail = dummy;

    while (list1 != null && list2 != null) {

        if (list1.val <= list2.val) {

            tail.next = list1;

            list1 = list1.next;

        } else {

            tail.next = list2;

            list2 = list2.next;
        }

        tail = tail.next;
    }

    // Attach remaining chain
    tail.next = list1 != null ? list1 : list2;

    return dummy.next;
}
```


### Input:

list1: 1 → 2 → 4
list2: 1 → 3 → 4
Output: 1 → 1 → 2 → 3 → 4 → 4.
Why use a dummy node?
It gives us a temporary starting point, avoiding special logic for inserting the first actual node.

Time: O(n+m). Space: O(1).


<!-- owner-authorized-completion:2026-12-18 -->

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
