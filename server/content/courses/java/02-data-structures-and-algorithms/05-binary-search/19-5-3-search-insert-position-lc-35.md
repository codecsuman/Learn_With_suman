---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-3-search-insert-position-lc-35",
  "slug": "5-3-search-insert-position-lc-35",
  "title": "5.3 Search Insert Position — LC 35",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "beginner",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 5.3 Search Insert Position — LC 35

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/search-insert-position/)

### Problem statement

Return the target's index if it exists. Otherwise, return the position where it should be inserted to maintain sorted order.

```text
Input: nums = [1,3,5,6], target = 2
Output: 1
```

### Approach

Find the first element that is greater than or equal to the target.

### Java solution

```java
class Solution {
    public int searchInsert(int[] nums, int target) {

        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        // First valid insertion position
        return left;
    }
}
```

### Dry run

```text
nums = [1,3,5,6]
target = 2
```

| Left | Right | Mid | Value | Action |
|---:|---:|---:|---:|---|
| 0 | 3 | 1 | 3 | right = 0 |
| 0 | 0 | 0 | 1 | left = 1 |

The loop terminates because `left > right`.

**Output:** `1`

### Complexity

- Time — O(log n)
- Space — O(1)


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the first index with value >= target in an ascending array; return n if none.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Linear scan until the first value >= target: O(n) time.

**Chosen approach and correctness:** Use a lower-bound search over [low,high). Values before low are below target; values at or after high are at least target. Each comparison preserves the invariant and halves the range.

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

static int searchInsert(int[] a,int target) {
    int low=0,high=a.length;
    while(low<high){int mid=low+(high-low)/2;if(a[mid]<target)low=mid+1;else high=mid;}
    return low;
}
public static void main(String[] args) {
System.out.println(searchInsert(new int[]{1,3,5,7},4));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

[0,4): mid2 value5 -> high2; mid1 value3 -> low2; meet at2.

Use a lower-bound search over [low,high). Values before low are below target; values at or after high are at least target. Each comparison preserves the invariant and halves the range.

## Time and space complexity

O(log n) time, O(1) space.

## Edge cases and common mistakes

Test insertion before first, after last and an empty array. With duplicates this returns the first equal position.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
