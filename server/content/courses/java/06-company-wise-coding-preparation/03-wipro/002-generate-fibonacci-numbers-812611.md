---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-wipro-generate-fibonacci-numbers-812611ba24",
  "slug": "generate-fibonacci-numbers",
  "title": "Generate Fibonacci numbers.",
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
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Generate the first n Fibonacci numbers starting with 0,1 using exact arithmetic.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Recompute each term recursively without memoization: exponential arithmetic work.

**Chosen approach and correctness:** Maintain the two previous values as BigInteger. Append a before shifting (a,b) to (b,a+b). BigInteger avoids silent primitive overflow.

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

static List<java.math.BigInteger> fibonacci(int n){if(n<0)throw new IllegalArgumentException();List<java.math.BigInteger> out=new ArrayList<>();java.math.BigInteger a=java.math.BigInteger.ZERO,b=java.math.BigInteger.ONE;for(int i=0;i<n;i++){out.add(a);java.math.BigInteger next=a.add(b);a=b;b=next;}return out;}
public static void main(String[] args) {
System.out.println(fibonacci(7));
}
}
```

## Expected output

```text
[0, 1, 1, 2, 3, 5, 8]
```

## Code explanation and dry run

(0,1)->emit0;(1,1)->emit1;(1,2)->emit1;(2,3)->emit2; continue3,5,8.

Maintain the two previous values as BigInteger. Append a before shifting (a,b) to (b,a+b). BigInteger avoids silent primitive overflow.

## Time and space complexity

n additions; bit-cost grows with output magnitude. O(n²) total output bits, O(n) bits of working state beyond output.

## Edge cases and common mistakes

n=0 returns empty. Primitive long overflows past its Fibonacci range.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
