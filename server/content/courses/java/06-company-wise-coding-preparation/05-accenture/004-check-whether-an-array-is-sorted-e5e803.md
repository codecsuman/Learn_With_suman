---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-accenture-check-whether-an-array-is-sorted-e5e803159d",
  "slug": "check-whether-an-array-is-sorted",
  "title": "Check whether an array is sorted.",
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
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Check whether an array is nondecreasing.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sorting a copy and comparing costs O(n log n) time and O(n) space.

**Chosen approach and correctness:** The array is sorted exactly when no adjacent pair decreases. Stop at the first inversion.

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

static boolean sorted(int[] a){for(int i=1;i<a.length;i++)if(a[i]<a[i-1])return false;return true;}
public static void main(String[] args) {
System.out.println(sorted(new int[]{1,1,3}));System.out.println(sorted(new int[]{2,1}));
}
}
```

## Expected output

```text
true
false
```

## Code explanation and dry run

[1,1,3]:1>=1,3>=1 so true. [2,1]:1<2 so false.

The array is sorted exactly when no adjacent pair decreases. Stop at the first inversion.

## Time and space complexity

O(n) worst-case time and O(1) space.

## Edge cases and common mistakes

Equality is allowed. Empty and one-element arrays are sorted by convention.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
