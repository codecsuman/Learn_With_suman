---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-ltimindtree-sort-colors-lc-75-091bbfab51",
  "slug": "sort-colors-lc-75",
  "title": "Sort Colors — LC 75.",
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
  "leetcode": 75,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Sort an array containing only 0, 1 and 2 in place.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** General comparison sorting costs O(n log n); counting 0/1/2 is also linear but needs a second write pass.

**Chosen approach and correctness:** Dutch National Flag maintains zeros before low, ones in [low,mid), unknowns in [mid,high], and twos after high. A swapped-in unknown from high must be examined before mid advances.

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

static void sortColors(int[] a){int low=0,mid=0,high=a.length-1;while(mid<=high){if(a[mid]==0){int t=a[low];a[low++]=a[mid];a[mid++]=t;}else if(a[mid]==1)mid++;else if(a[mid]==2){int t=a[high];a[high--]=a[mid];a[mid]=t;}else throw new IllegalArgumentException("Only 0,1,2");}}
public static void main(String[] args) {
int[] a={2,0,1};sortColors(a);System.out.println(Arrays.toString(a));
}
}
```

## Expected output

```text
[0, 1, 2]
```

## Code explanation and dry run

[2,0,1] -> swap2 with last -> [1,0,2], high1; see1 mid1; see0 swap low -> [0,1,2].

Dutch National Flag maintains zeros before low, ones in [low,mid), unknowns in [mid,high], and twos after high. A swapped-in unknown from high must be examined before mid advances.

## Time and space complexity

O(n) time, O(1) space.

## Edge cases and common mistakes

Test all twos and empty input. Incrementing mid after the high swap skips an unclassified value.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
