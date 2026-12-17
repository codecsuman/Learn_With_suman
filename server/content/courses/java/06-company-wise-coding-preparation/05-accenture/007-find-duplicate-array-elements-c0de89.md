---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-accenture-find-duplicate-array-elements-c0de899d92",
  "slug": "find-duplicate-array-elements",
  "title": "Find duplicate array elements.",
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

Return each duplicated array value once in ascending order.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Compare all pairs then deduplicate results: O(n²).

**Chosen approach and correctness:** A seen set recognizes repeated values; a sorted duplicates set records only repeated keys. This is independent of how many times they repeat.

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

static List<Integer> duplicates(int[] a){Set<Integer> seen=new HashSet<>();Set<Integer> repeated=new TreeSet<>();for(int x:a)if(!seen.add(x))repeated.add(x);return new ArrayList<>(repeated);}
public static void main(String[] args) {
System.out.println(duplicates(new int[]{3,1,3,2,2,3}));
}
}
```

## Expected output

```text
[2, 3]
```

## Code explanation and dry run

3,1 first seen;second3 adds3;2 first seen;second2 adds2;third3 already recorded.

A seen set recognizes repeated values; a sorted duplicates set records only repeated keys. This is independent of how many times they repeat.

## Time and space complexity

Expected O(n log(d+1)) time and O(n) space, d distinct duplicates.

## Edge cases and common mistakes

Test no duplicates and every value equal. Input order is preserved because sorting happens in a separate set.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
