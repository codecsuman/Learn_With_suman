---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-k-closest-points-to-origin-lc-973-f4e78b0b14",
  "slug": "k-closest-points-to-origin-lc-973",
  "title": "K Closest Points to Origin — LC 973",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 973,
  "sourceStartLine": 13652,
  "sourceEndLine": 13673,
  "sourceHeading": "K Closest Points to Origin — LC 973",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 15.5 K Closest Points to Origin — LC 973

Distance comparison only needs squared distance, avoiding square roots.

```java
long dist(int[] p) {
    return (long) p[0] * p[0] + (long) p[1] * p[1];
}

public int[][] kClosest(int[][] points, int k) {

    PriorityQueue<int[]> pq =
        new PriorityQueue<>((a, b) -> Long.compare(dist(b), dist(a)));

    for (int[] p : points) {

        pq.offer(p);

        if (pq.size() > k)
            pq.poll();
    }

    return pq.toArray(new int[k][]);
}
```

Time: O(n log(k+1)). Space: O(k).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return k points nearest the origin by squared Euclidean distance.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort every point by distance: O(n log n) time.

**Chosen approach and correctness:** Keep a max-heap of size k: its root is the farthest retained point. When a closer point arrives, removing the maximum restores the nearest k among processed points. long multiplication prevents int overflow.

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

static long distance(int[] p){return (long)p[0]*p[0]+(long)p[1]*p[1];}
static int[][] kClosest(int[][] points,int k){if(k<0||k>points.length)throw new IllegalArgumentException();PriorityQueue<int[]> heap=new PriorityQueue<>((a,b)->Long.compare(distance(b),distance(a)));for(int[] p:points){heap.add(p);if(heap.size()>k)heap.remove();}int[][] out=heap.toArray(new int[0][]);Arrays.sort(out,Comparator.comparingLong(Main::distance));return out;}
public static void main(String[] args) {
System.out.println(Arrays.deepToString(kClosest(new int[][]{{3,4},{1,1},{0,2}},2)));
}
}
```

## Expected output

```text
[[1, 1], [0, 2]]
```

## Code explanation and dry run

Distances25,2,4. On third insertion remove25; retained2 and4.

Keep a max-heap of size k: its root is the farthest retained point. When a closer point arrives, removing the maximum restores the nearest k among processed points. long multiplication prevents int overflow.

## Time and space complexity

O(n log(k+1)+k log k) time including output sort, O(k) extra space.

## Edge cases and common mistakes

No square root is needed. Result points alias the input arrays; copy them if independent mutable output is required.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
