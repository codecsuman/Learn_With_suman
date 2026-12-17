---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-amazon-top-k-frequent-elements-lc-347-11cd2c2893",
  "slug": "top-k-frequent-elements-lc-347",
  "title": "Top K Frequent Elements — LC 347",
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
  "leetcode": 347,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Return k most frequent values; assume 1<=k<=number of distinct values.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort all distinct values by frequency: O(d log d) after counting.

**Chosen approach and correctness:** Count occurrences, then maintain a min-heap of at most k candidates ordered by frequency. Removing the least frequent when the heap grows discards a value that cannot improve the chosen top k.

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

static int[] topKFrequent(int[] a,int k){Map<Integer,Integer> count=new HashMap<>();for(int x:a)count.merge(x,1,Integer::sum);if(k<1||k>count.size())throw new IllegalArgumentException();PriorityQueue<Integer> heap=new PriorityQueue<>((x,y)->{int c=Integer.compare(count.get(x),count.get(y));return c!=0?c:Integer.compare(y,x);});for(int x:count.keySet()){heap.add(x);if(heap.size()>k)heap.remove();}int[] out=new int[k];for(int i=0;i<k;i++)out[i]=heap.remove();Arrays.sort(out);return out;}
public static void main(String[] args) {
System.out.println(Arrays.toString(topKFrequent(new int[]{4,4,4,2,2,9},2)));
}
}
```

## Expected output

```text
[2, 4]
```

## Code explanation and dry run

Counts4:3,2:2,9:1. Retain frequencies3 and2; return values2,4.

Count occurrences, then maintain a min-heap of at most k candidates ordered by frequency. Removing the least frequent when the heap grows discards a value that cannot improve the chosen top k.

## Time and space complexity

Expected O(n+d log k+k log k) time including deterministic output sorting; O(d+k) space for d distinct values.

## Edge cases and common mistakes

Result order is not part of LC correctness. Equal-frequency cutoff ties use the smaller value here; LC guarantees a unique set.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
