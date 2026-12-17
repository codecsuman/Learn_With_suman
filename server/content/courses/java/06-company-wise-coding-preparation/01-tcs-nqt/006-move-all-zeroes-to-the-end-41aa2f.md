---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-tcs-nqt-move-all-zeroes-to-the-end-41aa2f6e30",
  "slug": "move-all-zeroes-to-the-end",
  "title": "Move all zeroes to the end",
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

Move zeros to the end while preserving nonzero order.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Create a nonzero list and copy it back: O(n) space.

**Chosen approach and correctness:** Copy each nonzero to the next write position. Then fill the remaining suffix with zeros. Each write either retains a survivor or sets final padding.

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

static void moveZeroes(int[] a){int write=0;for(int x:a)if(x!=0)a[write++]=x;while(write<a.length)a[write++]=0;}
public static void main(String[] args) {
int[] a={0,3,0,2};moveZeroes(a);System.out.println(Arrays.toString(a));
}
}
```

## Expected output

```text
[3, 2, 0, 0]
```

## Code explanation and dry run

3 writes0;2 writes1; suffix positions2,3 fill with0.

Copy each nonzero to the next write position. Then fill the remaining suffix with zeros. Each write either retains a survivor or sets final padding.

## Time and space complexity

O(n) time, O(1) space.

## Edge cases and common mistakes

Test all zeros, no zeros and negative nonzeros. The input array is modified.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
