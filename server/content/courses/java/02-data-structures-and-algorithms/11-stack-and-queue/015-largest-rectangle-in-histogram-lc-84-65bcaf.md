---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-largest-rectangle-in-histogram-lc-84-65bcaf4de7",
  "slug": "largest-rectangle-in-histogram-lc-84",
  "title": "Largest Rectangle in Histogram — LC 84",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 84,
  "sourceStartLine": 12054,
  "sourceEndLine": 12084,
  "sourceHeading": "Largest Rectangle in Histogram — LC 84",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 11.17 Largest Rectangle in Histogram — LC 84

For each bar, find the widest interval where every bar is at least as tall.

```java
public int largestRectangleArea(int[] heights) {

    Deque<Integer> stack = new ArrayDeque<>();

    int max = 0;

    for (int i = 0; i <= heights.length; i++) {

        int current = i == heights.length ? 0 : heights[i];

        while (!stack.isEmpty() &&
               heights[stack.peek()] > current) {

            int h = heights[stack.pop()];

            int left = stack.isEmpty() ? -1 : stack.peek();

            int width = i - left - 1;

            max = Math.max(max, h * width);
        }

        if (i < heights.length) stack.push(i);
    }

    return max;
}
```

Maximum rectangle: height 5 × width 2 = 10.
Time: O(n). Space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the maximum rectangle area under a histogram of nonnegative heights.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** For every start extend right while maintaining minimum height: O(n²).

**Chosen approach and correctness:** Keep increasing-height indices. When a smaller bar arrives, popped bars have found their right boundary; the new stack top is their previous smaller left boundary. A zero-height sentinel flushes remaining bars.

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

static int largestRectangleArea(int[] h){Deque<Integer> stack=new ArrayDeque<>();int best=0;for(int i=0;i<=h.length;i++){int current=i==h.length?0:h[i];while(!stack.isEmpty() && h[stack.peek()]>current){int height=h[stack.pop()],left=stack.isEmpty()?-1:stack.peek();best=Math.max(best,height*(i-left-1));}stack.push(i);}return best;}
public static void main(String[] args) {
System.out.println(largestRectangleArea(new int[]{2,1,5,6,2,3}));
}
}
```

## Expected output

```text
10
```

## Code explanation and dry run

When height2 arrives at i4, pop6 -> width1 area6; pop5 -> width2 area10; best10.

Keep increasing-height indices. When a smaller bar arrives, popped bars have found their right boundary; the new stack top is their previous smaller left boundary. A zero-height sentinel flushes remaining bars.

## Time and space complexity

O(n) time since each index is pushed/popped once; O(n) stack space.

## Edge cases and common mistakes

Equal heights may remain until a later smaller bar. Empty input returns0. Use long area for larger bounds.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
