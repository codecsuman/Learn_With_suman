---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-cognizant-rotate-array-lc-189-92c55b411a",
  "slug": "rotate-array-lc-189",
  "title": "Rotate Array — LC 189.",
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
  "leetcode": 189,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Rotate an array right by nonnegative k positions in place.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Copy to a new array with destination (i+k)%n: O(n) space; repeated one-step shifts cost O(nk).

**Chosen approach and correctness:** Reduce k modulo n, reverse the whole array, then reverse the first k and remaining n-k values. Reversing the two chunks restores their internal order while swapping chunk positions.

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

static void reverse(int[] a,int l,int r){while(l<r){int t=a[l];a[l++]=a[r];a[r--]=t;}}
static void rotate(int[] a,int k){if(k<0)throw new IllegalArgumentException();if(a.length==0)return;k%=a.length;reverse(a,0,a.length-1);reverse(a,0,k-1);reverse(a,k,a.length-1);}
public static void main(String[] args) {
int[] a={1,2,3,4,5};rotate(a,2);System.out.println(Arrays.toString(a));
}
}
```

## Expected output

```text
[4, 5, 1, 2, 3]
```

## Code explanation and dry run

[1,2,3,4,5] -> [5,4,3,2,1] -> [4,5,3,2,1] -> [4,5,1,2,3].

Reduce k modulo n, reverse the whole array, then reverse the first k and remaining n-k values. Reversing the two chunks restores their internal order while swapping chunk positions.

## Time and space complexity

O(n) time, O(1) space.

## Edge cases and common mistakes

Test k=0, k>n, empty and single-element arrays. Check empty before modulo n.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
