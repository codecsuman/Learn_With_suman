---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-adobe-longest-increasing-subsequence-lc-300-a2544ee997",
  "slug": "longest-increasing-subsequence-lc-300",
  "title": "Longest Increasing Subsequence — LC 300",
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
  "leetcode": 300,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Return the length of the longest strictly increasing subsequence.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** DP over all earlier smaller values takes O(n²) time and O(n) space.

**Chosen approach and correctness:** tails[len-1] is the smallest possible final value of an increasing subsequence of length len. Lower-bound replacement keeps future extension easiest; appending extends the longest known length.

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

static int lengthOfLIS(int[] a){int[] tails=new int[a.length];int size=0;for(int x:a){int low=0,high=size;while(low<high){int mid=(low+high)/2;if(tails[mid]<x)low=mid+1;else high=mid;}tails[low]=x;if(low==size)size++;}return size;}
public static void main(String[] args) {
System.out.println(lengthOfLIS(new int[]{3,1,2,5,4}));
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

tails: [3] -> [1] -> [1,2] -> [1,2,5] -> [1,2,4]; size3.

tails[len-1] is the smallest possible final value of an increasing subsequence of length len. Lower-bound replacement keeps future extension easiest; appending extends the longest known length.

## Time and space complexity

O(n log n) time and O(n) space.

## Edge cases and common mistakes

Equal values replace an existing tail rather than extending. tails itself is not necessarily an actual subsequence of the input.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
