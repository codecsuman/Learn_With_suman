---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-accenture-swap-two-numbers-461aa70fd9",
  "slug": "swap-two-numbers",
  "title": "Swap two numbers.",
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

Swap two local integer values.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** The temporary-variable method is already optimal; XOR swapping obscures intent and fails with aliased array slots.

**Chosen approach and correctness:** Store the first in a temporary variable before overwriting it. Java passes primitives by value, so a method returning the swapped pair is needed when the caller must receive updated values.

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

static int[] swap(int a,int b){int temporary=a;a=b;b=temporary;return new int[]{a,b};}
public static void main(String[] args) {
System.out.println(Arrays.toString(swap(5,9)));
}
}
```

## Expected output

```text
[9, 5]
```

## Code explanation and dry run

temporary5; a becomes9; b becomes5; return[9,5].

Store the first in a temporary variable before overwriting it. Java passes primitives by value, so a method returning the swapped pair is needed when the caller must receive updated values.

## Time and space complexity

O(1) time and space.

## Edge cases and common mistakes

Addition/subtraction swapping can overflow and is less clear. A void helper receiving primitives cannot update caller variables.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
