---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-microsoft-median-of-two-sorted-arrays-lc-4-b70b6cb799",
  "slug": "median-of-two-sorted-arrays-lc-4",
  "title": "Median of Two Sorted Arrays — LC 4",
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
  "leetcode": 4,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Find the median of two sorted arrays in logarithmic time; at least one is nonempty.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Merge in O(m+n) time; keeping only the middle values uses constant extra space.

**Chosen approach and correctness:** Binary-search a partition in the shorter array. The left half contains half the combined elements. A partition is valid when both left maxima are <= the opposite right minima.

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

static double findMedianSortedArrays(int[] a,int[] b){if(a.length>b.length)return findMedianSortedArrays(b,a);int m=a.length,n=b.length;if(m+n==0)throw new IllegalArgumentException();int low=0,high=m;while(low<=high){int i=(low+high)/2,j=(m+n+1)/2-i;int al=i==0?Integer.MIN_VALUE:a[i-1],ar=i==m?Integer.MAX_VALUE:a[i],bl=j==0?Integer.MIN_VALUE:b[j-1],br=j==n?Integer.MAX_VALUE:b[j];if(al<=br&&bl<=ar){if((m+n)%2==1)return Math.max(al,bl);return ((long)Math.max(al,bl)+Math.min(ar,br))/2.0;}if(al>br)high=i-1;else low=i+1;}throw new IllegalArgumentException("Sorted arrays required");}
public static void main(String[] args) {
System.out.println(findMedianSortedArrays(new int[]{1,3},new int[]{2,4}));
}
}
```

## Expected output

```text
2.5
```

## Code explanation and dry run

Partition i1,j1: left max2, right min3; valid -> average2.5.

Binary-search a partition in the shorter array. The left half contains half the combined elements. A partition is valid when both left maxima are <= the opposite right minima.

## Time and space complexity

O(log(min(m,n)+1)) time and O(1) extra space.

## Edge cases and common mistakes

The arrays must already be sorted. Test one empty array, odd total and extreme int values; cast before averaging avoids overflow.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
