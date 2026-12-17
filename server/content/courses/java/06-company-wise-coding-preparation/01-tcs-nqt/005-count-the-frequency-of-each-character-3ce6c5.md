---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-tcs-nqt-count-the-frequency-of-each-character-3ce6c5226d",
  "slug": "count-the-frequency-of-each-character",
  "title": "Count the frequency of each character",
  "order": 5,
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

Count each Java char value and retain first-occurrence order.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** For each distinct character rescan the whole string: O(n*d).

**Chosen approach and correctness:** LinkedHashMap combines counting with predictable iteration order. merge adds one to the previous count or creates the first occurrence.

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

static Map<Character,Integer> frequencies(String s){Map<Character,Integer> counts=new LinkedHashMap<>();for(char c:s.toCharArray())counts.merge(c,1,Integer::sum);return counts;}
public static void main(String[] args) {
System.out.println(frequencies("banana"));
}
}
```

## Expected output

```text
{b=1, a=3, n=2}
```

## Code explanation and dry run

b creates1;a creates1;n creates1;a->2;n->2;a->3; order stays b,a,n.

LinkedHashMap combines counting with predictable iteration order. merge adds one to the previous count or creates the first occurrence.

## Time and space complexity

Expected O(n) time and O(d) space for d distinct char values.

## Edge cases and common mistakes

Spaces and case are counted literally. Use codePoints and integer keys if supplementary Unicode symbols count as one character.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
