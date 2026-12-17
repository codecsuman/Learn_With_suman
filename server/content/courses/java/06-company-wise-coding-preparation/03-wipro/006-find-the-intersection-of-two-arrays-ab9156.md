---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-wipro-find-the-intersection-of-two-arrays-ab9156df0d",
  "slug": "find-the-intersection-of-two-arrays",
  "title": "Find the intersection of two arrays.",
  "order": 6,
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

Return distinct common values from two arrays, in ascending order for reproducible output.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Nested comparison plus deduplication can take O(nm).

**Chosen approach and correctness:** Hash one array, scan the other and insert matching values into a TreeSet. The result set deduplicates and sorts only the matches.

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

static int[] intersection(int[] a,int[] b){Set<Integer> values=new HashSet<>();for(int x:a)values.add(x);Set<Integer> common=new TreeSet<>();for(int x:b)if(values.contains(x))common.add(x);return common.stream().mapToInt(Integer::intValue).toArray();}
public static void main(String[] args) {
System.out.println(Arrays.toString(intersection(new int[]{3,1,3},new int[]{3,3,2})));
}
}
```

## Expected output

```text
[3]
```

## Code explanation and dry run

First set{1,3}; second3 adds3, duplicate3 changes nothing,2 absent.

Hash one array, scan the other and insert matching values into a TreeSet. The result set deduplicates and sorts only the matches.

## Time and space complexity

Expected O(n+m log(d+1)) time and O(n+d) space for d distinct matches.

## Edge cases and common mistakes

This is set intersection, not multiplicity-preserving LC350. Empty input yields empty.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
