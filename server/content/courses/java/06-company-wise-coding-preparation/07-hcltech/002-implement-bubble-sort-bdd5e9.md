---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-hcltech-implement-bubble-sort-bdd5e9fca9",
  "slug": "implement-bubble-sort",
  "title": "Implement bubble sort.",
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
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Sort an array in place with an early-exit bubble sort.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** This educational algorithm is slower than O(n log n) comparison sorts for large random input.

**Chosen approach and correctness:** Swap adjacent inversions. Each full pass moves the largest remaining value to the end of the unsorted prefix; a pass without swaps proves all adjacent pairs are ordered.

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

static void bubbleSort(int[] a){for(int end=a.length-1;end>0;end--){boolean swapped=false;for(int i=0;i<end;i++)if(a[i]>a[i+1]){int t=a[i];a[i]=a[i+1];a[i+1]=t;swapped=true;}if(!swapped)return;}}
public static void main(String[] args) {
int[] a={3,1,2};bubbleSort(a);System.out.println(Arrays.toString(a));
}
}
```

## Expected output

```text
[1, 2, 3]
```

## Code explanation and dry run

Pass1:3,1 swap ->1,3,2;3,2 swap ->1,2,3. Pass2 no swaps ->stop.

Swap adjacent inversions. Each full pass moves the largest remaining value to the end of the unsorted prefix; a pass without swaps proves all adjacent pairs are ordered.

## Time and space complexity

O(n²) worst-case, O(n) best-case time; O(1) space.

## Edge cases and common mistakes

Strict > preserves equal-value order, so the algorithm is stable. Test empty and already sorted arrays.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
