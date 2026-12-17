---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-hcltech-find-the-frequency-of-array-elements-b432255232",
  "slug": "find-the-frequency-of-array-elements",
  "title": "Find the frequency of array elements.",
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

Count integer array frequencies, preserving first appearance order.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort then count equal runs: O(n log n) time and mutates input unless copied.

**Chosen approach and correctness:** Use LinkedHashMap and merge each occurrence. It retains insertion order while counting repeated keys.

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

static Map<Integer,Integer> arrayFrequency(int[] a){Map<Integer,Integer> count=new LinkedHashMap<>();for(int x:a)count.merge(x,1,Integer::sum);return count;}
public static void main(String[] args) {
System.out.println(arrayFrequency(new int[]{4,2,4,2,4}));
}
}
```

## Expected output

```text
{4=3, 2=2}
```

## Code explanation and dry run

4:1 ->2:1 ->4:2 ->2:2 ->4:3; first-appearance order4,2 remains.

Use LinkedHashMap and merge each occurrence. It retains insertion order while counting repeated keys.

## Time and space complexity

Expected O(n) time, O(d) space.

## Edge cases and common mistakes

Works for negatives and arbitrary int values without allocating a value-range-sized array.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
