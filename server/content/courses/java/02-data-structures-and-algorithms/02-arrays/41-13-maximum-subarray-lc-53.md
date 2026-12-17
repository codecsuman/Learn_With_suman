---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-13-maximum-subarray-lc-53",
  "slug": "13-maximum-subarray-lc-53",
  "title": "13. Maximum Subarray — LC 53",
  "order": 41,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Medium",
  "difficulty": "medium",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 13. Maximum Subarray — LC 53

[Practice on LeetCode](https://leetcode.com/problems/maximum-subarray/)

### Problem

Find the contiguous subarray having the maximum sum.

```text
Input: [-2,1,-3,4,-1,2,1,-5,4]
Output: 6

Subarray: [4,-1,2,1]
```

### Approaches

| Approach | Time | Space |
|---|---|---|
| Generate and sum every subarray | O(n³) | O(1) |
| Maintain running sum | O(n²) | O(1) |
| Kadane's algorithm | O(n) | O(1) |

### Optimal approach — Kadane's algorithm

At every position, decide whether extending the previous subarray or starting a new subarray produces a greater sum.

```java
public int maxSubArray(int[] nums) {

    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.length; i++) {

        // Start fresh or extend the previous subarray
        currentSum = Math.max(
            nums[i],
            currentSum + nums[i]
        );

        // Update the overall maximum
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}
```

### Dry run

| Number | Current sum | Maximum sum |
|---:|---:|---:|
| -2 | -2 | -2 |
| 1 | 1 | 1 |
| -3 | -2 | 1 |
| 4 | 4 | 4 |
| -1 | 3 | 4 |
| 2 | 5 | 5 |
| 1 | 6 | 6 |
| -5 | 1 | 6 |
| 4 | 5 | 6 |

**Important:** Initializing with `nums[0]` handles arrays containing only negative numbers.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the largest sum of a nonempty contiguous subarray.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate starts and incrementally extend ends: O(n²) time.

**Chosen approach and correctness:** Kadane keeps ending, the best sum ending exactly at the current index, and best, the maximum over all endings. Either extend the previous subarray or start at the current value.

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

static int maxSubArray(int[] a) {
    if (a.length==0) throw new IllegalArgumentException("Nonempty array required");
    int ending=a[0], best=a[0];
    for(int i=1;i<a.length;i++) { ending=Math.max(a[i],ending+a[i]); best=Math.max(best,ending); }
    return best;
}
public static void main(String[] args) {
System.out.println(maxSubArray(new int[]{-3,4,-1,2,-5}));
}
}
```

## Expected output

```text
5
```

## Code explanation and dry run

ending/best: -3/-3 -> 4/4 -> 3/4 -> 5/5 -> 0/5.

Kadane keeps ending, the best sum ending exactly at the current index, and best, the maximum over all endings. Either extend the previous subarray or start at the current value.

## Time and space complexity

O(n) time, O(1) extra space.

## Edge cases and common mistakes

All-negative arrays return the largest negative element, not zero. Use long if an adapted input can overflow int.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
