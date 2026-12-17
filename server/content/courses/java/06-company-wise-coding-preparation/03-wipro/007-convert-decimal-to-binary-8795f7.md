---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-wipro-convert-decimal-to-binary-8795f75dbb",
  "slug": "convert-decimal-to-binary",
  "title": "Convert decimal to binary.",
  "order": 7,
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

Convert a nonnegative int to base-two text without leading zeros.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Integer.toBinaryString is the library alternative; repeated subtraction of powers is more cumbersome.

**Chosen approach and correctness:** Repeatedly collect remainders on division by two; they arrive least-significant-first, so reverse at the end. Handle zero explicitly.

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

static String binary(int n){if(n<0)throw new IllegalArgumentException();if(n==0)return "0";StringBuilder out=new StringBuilder();while(n>0){out.append(n%2);n/=2;}return out.reverse().toString();}
public static void main(String[] args) {
System.out.println(binary(13));
}
}
```

## Expected output

```text
1101
```

## Code explanation and dry run

13/2 rem1;6/2 rem0;3/2 rem1;1/2 rem1; reverse1011 ->1101.

Repeatedly collect remainders on division by two; they arrive least-significant-first, so reverse at the end. Handle zero explicitly.

## Time and space complexity

O(log(n+1)) time and output space.

## Edge cases and common mistakes

Negative two’s-complement formatting is a separate contract. Zero must produce0 rather than an empty string.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
