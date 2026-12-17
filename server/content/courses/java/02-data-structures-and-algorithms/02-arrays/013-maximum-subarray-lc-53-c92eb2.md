---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-maximum-subarray-lc-53-c92eb24f49",
  "slug": "maximum-subarray-lc-53",
  "title": "Maximum Subarray — LC 53",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 53,
  "difficulty": "medium",
  "sourceStartLine": 5441,
  "sourceEndLine": 5473,
  "sourceHeading": "Maximum Subarray — LC 53",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 2.13 Maximum Subarray — LC 53

Kadane&#x27;s Algorithm
Find the maximum sum of a nonempty contiguous subarray.

```java
public int maxSubArray(int[] nums) {

    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.length; i++) {

        // Start a new subarray or extend existing one
        currentSum = Math.max(
            nums[i],
            currentSum + nums[i]
        );

        // Update global maximum
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}
```


### Dry run

Input: [-2,1,-3,4,-1,2,1,-5,4]
Kadane&#x27;s algorithm dry run
-21-34-121-54
Current value4
Current sum4
Best sum4
max(4, -2 + (4)) = 4PreviousNext
Maximum sum: 6, from [4,-1,2,1].

Time: O(n). Space: O(1).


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
