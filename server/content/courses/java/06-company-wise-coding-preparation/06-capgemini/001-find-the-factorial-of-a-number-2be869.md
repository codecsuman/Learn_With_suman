---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-capgemini-find-the-factorial-of-a-number-2be8691e54",
  "slug": "find-the-factorial-of-a-number",
  "title": "Find the factorial of a number.",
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

Compute n! exactly for nonnegative n.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Recursive multiplication has the same arithmetic work plus O(n) call-stack depth.

**Chosen approach and correctness:** Multiply all integers2..n using BigInteger. The empty product handles0!=1.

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

static java.math.BigInteger factorial(int n){if(n<0)throw new IllegalArgumentException();java.math.BigInteger out=java.math.BigInteger.ONE;for(int i=2;i<=n;i++)out=out.multiply(java.math.BigInteger.valueOf(i));return out;}
public static void main(String[] args) {
System.out.println(factorial(6));
}
}
```

## Expected output

```text
720
```

## Code explanation and dry run

1*2=2;*3=6;*4=24;*5=120;*6=720.

Multiply all integers2..n using BigInteger. The empty product handles0!=1.

## Time and space complexity

n-1 big-integer multiplications; numeric bit-cost grows with n. Result storage is O(n log n) bits.

## Edge cases and common mistakes

Primitive long only holds factorials through20!. Reject negative inputs.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
