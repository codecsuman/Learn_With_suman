---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-merge-k-sorted-lists-lc-23-1edd49f8f6",
  "slug": "merge-k-sorted-lists-lc-23",
  "title": "Merge k Sorted Lists — LC 23",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 23,
  "sourceStartLine": 11094,
  "sourceEndLine": 11159,
  "sourceHeading": "Merge k Sorted Lists — LC 23",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 10.21 Merge k Sorted Lists — LC 23

Hard — PriorityQueue
Merge k individually sorted linked lists.
Approach
Use a min heap to track the smallest available node from each list.
public ListNode mergeKLists(ListNode[] lists) {

    PriorityQueue&lt;ListNode&gt; pq =
        new PriorityQueue&lt;&gt;(
            (a, b) -&gt; Integer.compare(a.val, b.val)
        );


```java
    // Insert the first node of each nonempty list
    for (ListNode node : lists) {

        if (node != null) {

            pq.offer(node);
        }
    }

    ListNode dummy = new ListNode(0);

    ListNode tail = dummy;

    while (!pq.isEmpty()) {

        // Get the smallest available node
        ListNode node = pq.poll();

        tail.next = node;

        tail = tail.next;

        // Insert next node from the same list
        if (node.next != null) {

            pq.offer(node.next);
        }
    }

    tail.next = null;

    return dummy.next;
}
```


### Example:

List 1: 1 → 4 → 5
List 2: 1 → 3 → 4
List 3: 2 → 6
List 11
4
5
List 21
3
4
List 32
6
↓ Initial heads enter the min heap
Min heap: 1, 1, 2
↓ Repeatedly poll and insert successor

### 1 → 1 → 2 → 3 → 4 → 4 → 5 → 6

Time: O(N log(k+1)), where N is the total number of nodes and k is the number of lists.

Space: O(k).

An alternative divide-and-conquer approach repeatedly merges pairs of lists and also achieves O(N log k) for k greater than one.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Merge k sorted singly linked lists.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Concatenate all values, sort and rebuild: O(N log N) time and O(N) space.

**Chosen approach and correctness:** The heap contains the smallest unread node from each active list. Its minimum is globally next because every other unread value is no smaller than its own list head.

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

static ListNode mergeKLists(ListNode[] lists){PriorityQueue<ListNode> heap=new PriorityQueue<>(Comparator.comparingInt(n->n.val));for(ListNode node:lists)if(node!=null)heap.add(node);ListNode dummy=new ListNode(0),tail=dummy;while(!heap.isEmpty()){ListNode node=heap.remove();if(node.next!=null)heap.add(node.next);tail.next=node;tail=node;}return dummy.next;}
public static void main(String[] args) {
System.out.println(show(mergeKLists(new ListNode[]{list(1,4),list(2,3),null})));
}
}
```

## Expected output

```text
[1, 2, 3, 4]
```

## Code explanation and dry run

Heap1,2 -> emit1,add4 -> emit2,add3 -> emit3 -> emit4.

The heap contains the smallest unread node from each active list. Its minimum is globally next because every other unread value is no smaller than its own list head.

## Time and space complexity

O(N log k) time, O(k) heap space; N is total node count.

## Edge cases and common mistakes

Lists must be acyclic and disjoint; nodes are reused. Empty list-array returns null.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
