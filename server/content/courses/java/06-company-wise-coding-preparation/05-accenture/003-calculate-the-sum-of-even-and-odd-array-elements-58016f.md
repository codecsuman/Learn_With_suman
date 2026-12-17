---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-accenture-calculate-the-sum-of-even-and-odd-array-eleme-58016f53dc",
  "slug": "calculate-the-sum-of-even-and-odd-array-elements",
  "title": "Calculate the sum of even and odd array elements.",
  "order": 3,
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

Sum even and odd array values separately, including signed integers.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Two scans, one per parity, are still O(n); one pass avoids redundant traversal.

**Chosen approach and correctness:** Classify by remainder zero. Accumulate into long totals to prevent int-sum overflow for ordinary int arrays.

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

static long[] paritySums(int[] a){long even=0,odd=0;for(int x:a)if(x%2==0)even+=x;else odd+=x;return new long[]{even,odd};}
public static void main(String[] args) {
System.out.println(Arrays.toString(paritySums(new int[]{2,-3,4,5})));
}
}
```

## Expected output

```text
[6, 2]
```

## Code explanation and dry run

2 ->even2;-3 ->odd-3;4 ->even6;5 ->odd2.

Classify by remainder zero. Accumulate into long totals to prevent int-sum overflow for ordinary int arrays.

## Time and space complexity

O(n) time and O(1) space.

## Edge cases and common mistakes

Use remainder !=0 for odd negatives, not remainder ==1. Empty input yields[0,0].

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
