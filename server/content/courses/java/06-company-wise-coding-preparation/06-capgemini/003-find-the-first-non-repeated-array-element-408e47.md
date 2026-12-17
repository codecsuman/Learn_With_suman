---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-capgemini-find-the-first-non-repeated-array-element-408e475e50",
  "slug": "find-the-first-non-repeated-array-element",
  "title": "Find the first non-repeated array element.",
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

Return the first array value occurring exactly once.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** For each index count its value by rescanning: O(n²).

**Chosen approach and correctness:** Count frequencies in one pass and scan original order in a second. Return OptionalInt.empty when no answer exists rather than choosing an ambiguous sentinel.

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

static OptionalInt firstUnique(int[] a){Map<Integer,Integer> count=new HashMap<>();for(int x:a)count.merge(x,1,Integer::sum);for(int x:a)if(count.get(x)==1)return OptionalInt.of(x);return OptionalInt.empty();}
public static void main(String[] args) {
System.out.println(firstUnique(new int[]{4,2,4,3,2}).orElseThrow());
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

Counts4:2,2:2,3:1; skip4,2,4 and return3.

Count frequencies in one pass and scan original order in a second. Return OptionalInt.empty when no answer exists rather than choosing an ambiguous sentinel.

## Time and space complexity

Expected O(n) time and O(d) space.

## Edge cases and common mistakes

Test empty and all repeated input. Integer.MIN_VALUE remains a valid answer because absence is explicit.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
