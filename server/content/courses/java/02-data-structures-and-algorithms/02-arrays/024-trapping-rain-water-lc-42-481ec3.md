---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-trapping-rain-water-lc-42-481ec360a8",
  "slug": "trapping-rain-water-lc-42",
  "title": "Trapping Rain Water — LC 42",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Hard",
  "leetcode": 42,
  "difficulty": "hard",
  "sourceStartLine": 5845,
  "sourceEndLine": 5883,
  "sourceHeading": "Trapping Rain Water — LC 42",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 2.24 Trapping Rain Water — LC 42

Water above each position depends on the shortest of its maximum left and right boundaries.

```text
\[
water_i=\min(leftMax_i,rightMax_i)-height_i
\]
```

HeightTrapped water: 6 units
Optimal two-pointer solution

```java
public int trap(int[] height) {

    int l = 0;
    int r = height.length - 1;

    int leftMax = 0;
    int rightMax = 0;
    int water = 0;

    while (l < r) {

        if (height[l] <= height[r]) {

            leftMax = Math.max(leftMax, height[l]);

            water += leftMax - height[l];

            l++;

        } else {

            rightMax = Math.max(rightMax, height[r]);

            water += rightMax - height[r];

            r--;
        }
    }

    return water;
}
```

Time: O(n). Space: O(1).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Compute trapped water above nonnegative unit-width elevations.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** For each index scan both sides for maxima: O(n²); prefix/suffix maxima improve to O(n) time with O(n) space.

**Chosen approach and correctness:** Water at a position is limited by the lower of its left and right maximum barriers. Process the side with the lower current barrier; the opposite side already supplies a sufficient boundary.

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

static int trap(int[] h){int left=0,right=h.length-1,lmax=0,rmax=0,water=0;while(left<=right){if(lmax<=rmax){lmax=Math.max(lmax,h[left]);water+=lmax-h[left++];}else{rmax=Math.max(rmax,h[right]);water+=rmax-h[right--];}}return water;}
public static void main(String[] args) {
System.out.println(trap(new int[]{3,0,2,0,4}));
}
}
```

## Expected output

```text
7
```

## Code explanation and dry run

Interior trapped depths are3,1,3; total7. Boundary bars trap0.

Water at a position is limited by the lower of its left and right maximum barriers. Process the side with the lower current barrier; the opposite side already supplies a sufficient boundary.

## Time and space complexity

O(n) time and O(1) space.

## Edge cases and common mistakes

Fewer than three bars and monotonic arrays trap0. Use long totals for larger adapted bounds.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
