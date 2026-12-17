---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-accenture-count-the-digits-in-an-integer-8d9a4e2e23",
  "slug": "count-the-digits-in-an-integer",
  "title": "Count the digits in an integer.",
  "order": 1,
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

Count decimal digits in an int, ignoring its sign; zero has one digit.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** String conversion and optional sign removal uses O(d) extra space.

**Chosen approach and correctness:** Widen before abs so Integer.MIN_VALUE is handled. A do-while processes zero once, then repeated division removes one digit per iteration.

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

static int digits(int n){long value=Math.abs((long)n);int count=0;do{count++;value/=10;}while(value>0);return count;}
public static void main(String[] args) {
System.out.println(digits(0));System.out.println(digits(Integer.MIN_VALUE));
}
}
```

## Expected output

```text
1
10
```

## Code explanation and dry run

0 executes once ->count1. Magnitude2147483648 removes ten digits ->count10.

Widen before abs so Integer.MIN_VALUE is handled. A do-while processes zero once, then repeated division removes one digit per iteration.

## Time and space complexity

O(d) time, O(1) space.

## Edge cases and common mistakes

Avoid log10 for zero and precision-sensitive boundaries. The sign is not a digit.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
