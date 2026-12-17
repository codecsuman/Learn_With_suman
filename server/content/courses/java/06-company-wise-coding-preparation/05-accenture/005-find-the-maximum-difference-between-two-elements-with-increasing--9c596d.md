---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-accenture-find-the-maximum-difference-between-two-eleme-9c596d2c9d",
  "slug": "find-the-maximum-difference-between-two-elements-with-increasing-indices",
  "title": "Find the maximum difference between two elements with increasing indices.",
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
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Find max(a[j]-a[i]) with i<j; negative results are allowed.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Compare every ordered pair i<j: O(n²).

**Chosen approach and correctness:** At each j compare against the smallest earlier value before incorporating a[j] into the minimum. This preserves distinct increasing indices and handles decreasing arrays.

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

static long maxDifference(int[] a){if(a.length<2)throw new IllegalArgumentException();int minimum=a[0];long best=Long.MIN_VALUE;for(int j=1;j<a.length;j++){best=Math.max(best,(long)a[j]-minimum);minimum=Math.min(minimum,a[j]);}return best;}
public static void main(String[] args) {
System.out.println(maxDifference(new int[]{9,7,4}));
}
}
```

## Expected output

```text
-2
```

## Code explanation and dry run

j1:7-9=-2,best-2,min7;j2:4-7=-3,best remains-2.

At each j compare against the smallest earlier value before incorporating a[j] into the minimum. This preserves distinct increasing indices and handles decreasing arrays.

## Time and space complexity

O(n) time and O(1) space.

## Edge cases and common mistakes

This differs from stock-profit variants that return0 for no gain. Widen before subtracting.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
