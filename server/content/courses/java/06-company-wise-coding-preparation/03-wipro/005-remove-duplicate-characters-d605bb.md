---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-wipro-remove-duplicate-characters-d605bb5e1d",
  "slug": "remove-duplicate-characters",
  "title": "Remove duplicate characters.",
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

Remove repeated char values while preserving the first occurrence of each.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Search the output string before each append: O(n²) worst case.

**Chosen approach and correctness:** A set records whether a character was seen. Append only when add returns true, meaning this is its first occurrence.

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

static String uniqueChars(String s){Set<Character> seen=new HashSet<>();StringBuilder out=new StringBuilder();for(char c:s.toCharArray())if(seen.add(c))out.append(c);return out.toString();}
public static void main(String[] args) {
System.out.println(uniqueChars("banana"));
}
}
```

## Expected output

```text
ban
```

## Code explanation and dry run

Append b,a,n; skip later a,n,a -> ban.

A set records whether a character was seen. Append only when add returns true, meaning this is its first occurrence.

## Time and space complexity

Expected O(n) time and O(d) storage plus output.

## Edge cases and common mistakes

Upper/lowercase differ and spaces count. Java char operates on UTF-16 units.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
