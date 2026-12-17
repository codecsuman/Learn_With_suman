---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-deloitte-find-the-longest-word-in-a-sentence-55e16be673",
  "slug": "find-the-longest-word-in-a-sentence",
  "title": "Find the longest word in a sentence.",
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

Return the first longest whitespace-separated token in a sentence.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort tokens by descending length: O(w log w) comparisons, unnecessary for one maximum.

**Chosen approach and correctness:** Scan tokens, replacing best only on a strictly longer token. This preserves the first among ties. Punctuation is part of a token under the stated contract.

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

static String longestWord(String sentence){String best="";for(String word:sentence.trim().split("\\s+"))if(word.length()>best.length())best=word;return best;}
public static void main(String[] args) {
System.out.println(longestWord("learn Java programming"));
}
}
```

## Expected output

```text
programming
```

## Code explanation and dry run

learn length5 sets best;Java4 skipped;programming11 replaces best.

Scan tokens, replacing best only on a strictly longer token. This preserves the first among ties. Punctuation is part of a token under the stated contract.

## Time and space complexity

O(n) time and O(n) token storage.

## Edge cases and common mistakes

Empty/whitespace-only input returns empty. A punctuation-stripping or Unicode word-boundary variant needs separate tokenization.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
