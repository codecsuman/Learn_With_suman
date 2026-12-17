---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-hcltech-implement-binary-search-0bfe4f82b1",
  "slug": "implement-binary-search",
  "title": "Implement binary search.",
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
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Find an element in a sorted ascending array, returning an index or -1.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Linear search costs O(n).

**Chosen approach and correctness:** Keep a closed candidate interval. The middle comparison discards the half that cannot contain target; low+(high-low)/2 avoids index-sum overflow.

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

static int binarySearch(int[] a,int target){int low=0,high=a.length-1;while(low<=high){int mid=low+(high-low)/2;if(a[mid]==target)return mid;if(a[mid]<target)low=mid+1;else high=mid-1;}return -1;}
public static void main(String[] args) {
System.out.println(binarySearch(new int[]{1,3,6,9},6));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

mid1 value3<6 ->low2;mid2 value6 ->return2.

Keep a closed candidate interval. The middle comparison discards the half that cannot contain target; low+(high-low)/2 avoids index-sum overflow.

## Time and space complexity

O(log n) time and O(1) space.

## Edge cases and common mistakes

Sorted input is required. With duplicates any matching index is acceptable under this contract.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
