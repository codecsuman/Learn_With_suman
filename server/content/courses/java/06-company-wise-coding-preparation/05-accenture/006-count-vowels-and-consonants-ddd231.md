---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-accenture-count-vowels-and-consonants-ddd2312c6a",
  "slug": "count-vowels-and-consonants",
  "title": "Count vowels and consonants.",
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

Count ASCII English vowels and consonants, ignoring nonletters and case.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** A switch on upper/lowercase vowels can avoid allocating a lowercase copy.

**Chosen approach and correctness:** Normalize with Locale.ROOT, skip characters outside a-z, then classify membership in the five vowels.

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

static int[] vowels(String s){int v=0,c=0;for(char ch:s.toLowerCase(Locale.ROOT).toCharArray())if(ch>='a'&&ch<='z'){if("aeiou".indexOf(ch)>=0)v++;else c++;}return new int[]{v,c};}
public static void main(String[] args) {
System.out.println(Arrays.toString(vowels("Java 17!")));
}
}
```

## Expected output

```text
[2, 2]
```

## Code explanation and dry run

j consonant,a vowel,v consonant,a vowel; spaces/digits/punctuation skipped.

Normalize with Locale.ROOT, skip characters outside a-z, then classify membership in the five vowels.

## Time and space complexity

O(n) time and O(n) lowercase-copy space.

## Edge cases and common mistakes

The letter y is a consonant here. Non-English linguistic vowel rules need a different definition.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
