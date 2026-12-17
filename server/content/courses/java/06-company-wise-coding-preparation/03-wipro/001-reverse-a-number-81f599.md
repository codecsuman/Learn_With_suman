---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-wipro-reverse-a-number-81f5995a83",
  "slug": "reverse-a-number",
  "title": "Reverse a number.",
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

Reverse the decimal digits of an int, preserving its sign; return long so reversed int values fit.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Convert to a string, reverse characters and parse a long: O(d) extra space.

**Chosen approach and correctness:** Widen before taking absolute value. Repeatedly append the last digit to result and remove that digit from the magnitude.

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

static long reverseNumber(int n){long value=Math.abs((long)n),answer=0;while(value>0){answer=answer*10+value%10;value/=10;}return n<0?-answer:answer;}
public static void main(String[] args) {
System.out.println(reverseNumber(-120));
}
}
```

## Expected output

```text
-21
```

## Code explanation and dry run

Magnitude120 -> digit0/result0;12 -> digit2/result2;1 -> digit1/result21; restore minus sign.

Widen before taking absolute value. Repeatedly append the last digit to result and remove that digit from the magnitude.

## Time and space complexity

O(d) time and O(1) space for d decimal digits.

## Edge cases and common mistakes

Zero returns0, trailing zeros disappear. For the LC int-return variant add explicit overflow checks.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
