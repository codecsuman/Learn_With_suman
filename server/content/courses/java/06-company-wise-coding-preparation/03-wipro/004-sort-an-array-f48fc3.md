---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-wipro-sort-an-array-f48fc33bb8",
  "slug": "sort-an-array",
  "title": "Sort an array.",
  "order": 4,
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

Sort an integer array ascending with stable merge sort.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Bubble sort gives O(n²) worst-case time and constant auxiliary space.

**Chosen approach and correctness:** Recursively sort both half-open ranges, then merge the two sorted halves into a shared buffer. Choosing the left value on equality preserves stability.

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

static void sort(int[] a){mergeSort(a,new int[a.length],0,a.length);}
static void mergeSort(int[] a,int[] buffer,int low,int high){if(high-low<2)return;int mid=(low+high)/2;mergeSort(a,buffer,low,mid);mergeSort(a,buffer,mid,high);int i=low,j=mid,k=low;while(i<mid||j<high){if(j==high||(i<mid&&a[i]<=a[j]))buffer[k++]=a[i++];else buffer[k++]=a[j++];}System.arraycopy(buffer,low,a,low,high-low);}
public static void main(String[] args) {
int[] a={4,1,3,2};sort(a);System.out.println(Arrays.toString(a));
}
}
```

## Expected output

```text
[1, 2, 3, 4]
```

## Code explanation and dry run

Split[4,1] and[3,2]; sort to[1,4],[2,3]; merge1,2,3,4.

Recursively sort both half-open ranges, then merge the two sorted halves into a shared buffer. Choosing the left value on equality preserves stability.

## Time and space complexity

O(n log n) time, O(n) buffer plus O(log n) recursion space.

## Edge cases and common mistakes

Empty input and duplicate values work. The input is modified.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
