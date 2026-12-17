---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-capgemini-check-whether-a-number-is-perfect-013a045737",
  "slug": "check-whether-a-number-is-perfect",
  "title": "Check whether a number is perfect.",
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

Determine whether a positive integer equals the sum of its proper positive divisors.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Try all candidate divisors1..n-1: O(n) time.

**Chosen approach and correctness:** Start with divisor1 for n>1. Scan factor pairs up to sqrt(n), adding both factors except a repeated square root. long sum avoids int accumulation overflow.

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

static boolean perfect(int n){if(n<=1)return false;long sum=1;for(int d=2;d<=n/d;d++)if(n%d==0){sum+=d;if(d!=n/d)sum+=n/d;}return sum==n;}
public static void main(String[] args) {
System.out.println(perfect(28));System.out.println(perfect(1));
}
}
```

## Expected output

```text
true
false
```

## Code explanation and dry run

28 divisors:1,2,14,4,7; sum28 ->true.

Start with divisor1 for n>1. Scan factor pairs up to sqrt(n), adding both factors except a repeated square root. long sum avoids int accumulation overflow.

## Time and space complexity

O(sqrt(n)) time and O(1) space.

## Edge cases and common mistakes

1 is not perfect. Test squares to ensure a square-root divisor is counted once.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
