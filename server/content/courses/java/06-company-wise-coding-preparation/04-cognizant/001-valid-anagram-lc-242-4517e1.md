---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-cognizant-valid-anagram-lc-242-4517e10c6b",
  "slug": "valid-anagram-lc-242",
  "title": "Valid Anagram — LC 242.",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 242,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Determine whether two lowercase English strings are anagrams.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort both character arrays and compare: O(n log n) time and array-copy space.

**Chosen approach and correctness:** Equal strings must have equal lengths and identical counts for every letter. Increment for s and decrement for t, then verify every net count is zero.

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

static boolean isAnagram(String s,String t) {
    if(s.length()!=t.length())return false; int[] count=new int[26];
    for(int i=0;i<s.length();i++){count[s.charAt(i)-'a']++;count[t.charAt(i)-'a']--;}
    for(int x:count)if(x!=0)return false; return true;
}
public static void main(String[] args) {
System.out.println(isAnagram("silent","listen"));
}
}
```

## Expected output

```text
true
```

## Code explanation and dry run

After silent increments, each of s,i,l,e,n,t is1; listen decrements each to0.

Equal strings must have equal lengths and identical counts for every letter. Increment for s and decrement for t, then verify every net count is zero.

## Time and space complexity

O(n) time and O(1) space for 26 letters.

## Edge cases and common mistakes

The 26-count version requires lowercase a-z. Use a code-point map for broader Unicode requirements.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
