---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-find-median-from-data-stream-lc-295-08aa168fb4",
  "slug": "find-median-from-data-stream-lc-295",
  "title": "Find Median from Data Stream — LC 295",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 295,
  "sourceStartLine": 13722,
  "sourceEndLine": 13761,
  "sourceHeading": "Find Median from Data Stream — LC 295",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 15.8 Find Median from Data Stream — LC 295

Use two heaps.
- Max heap stores the smaller half.
- Min heap stores the larger half.
- Their sizes differ by at most one.

```java
class MedianFinder {

    PriorityQueue<Integer> left =
        new PriorityQueue<>(Comparator.reverseOrder());

    PriorityQueue<Integer> right = new PriorityQueue<>();

    public void addNum(int num) {

        left.offer(num);

        right.offer(left.poll());

        if (right.size() > left.size())
            left.offer(right.poll());
    }

    public double findMedian() {

        if (left.size() > right.size())
            return left.peek();

        return ((double) left.peek() + right.peek()) / 2;
    }
}
```

Two-heap median simulation
Max heap — lower half4
Root4, 2
Min heap — upper half5
Root5, 10
Add numberReset
Current median
4.5
Values are displayed in sorted half order for clarity, rather than their actual heap-array arrangement.
Insertion: O(log n). Median query: O(1). Space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Maintain the median of a stream of integers.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Keep a sorted array and shift on every insertion: O(n) insertion, O(1) median.

**Chosen approach and correctness:** A max-heap lower holds the lower half and a min-heap upper holds the upper half. Keep lower the same size as upper or one larger; all lower values stay <= all upper values.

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

static class MedianFinder {
    PriorityQueue<Integer> lower=new PriorityQueue<>(Comparator.reverseOrder()),upper=new PriorityQueue<>();
    public void addNum(int x){lower.add(x);upper.add(lower.remove());if(upper.size()>lower.size())lower.add(upper.remove());}
    public double findMedian(){if(lower.isEmpty())throw new NoSuchElementException();if(lower.size()>upper.size())return lower.peek();return ((long)lower.peek()+upper.peek())/2.0;}
}
public static void main(String[] args) {
MedianFinder f=new MedianFinder();f.addNum(1);f.addNum(4);System.out.println(f.findMedian());f.addNum(2);System.out.println(f.findMedian());
}
}
```

## Expected output

```text
2.5
2.0
```

## Code explanation and dry run

After1: lower[1]. Add4: lower[1],upper[4] ->2.5. Add2: lower top2 with two elements,upper[4] ->2.

A max-heap lower holds the lower half and a min-heap upper holds the upper half. Keep lower the same size as upper or one larger; all lower values stay <= all upper values.

## Time and space complexity

O(log n) insertion, O(1) median query and O(n) space.

## Edge cases and common mistakes

Cast before averaging to avoid overflow. Empty query throws. Deleting stream items requires a different structure or lazy deletion.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
