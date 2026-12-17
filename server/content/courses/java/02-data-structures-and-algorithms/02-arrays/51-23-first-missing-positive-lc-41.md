---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-23-first-missing-positive-lc-41",
  "slug": "23-first-missing-positive-lc-41",
  "title": "23. First Missing Positive — LC 41",
  "order": 51,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hard",
  "difficulty": "hard",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 23. First Missing Positive — LC 41

[Practice on LeetCode](https://leetcode.com/problems/first-missing-positive/)

```text
Input: [3,4,-1,1]
Output: 2
```

### Approach — Cyclic placement

For an array of length `n`, the first missing positive must be between `1` and `n + 1`.

Place each valid number `x` at index `x - 1`.

```java
public int firstMissingPositive(int[] nums) {

    int n = nums.length;

    for (int i = 0; i < n; i++) {

        while (nums[i] > 0 &&
               nums[i] <= n &&
               nums[i] != nums[nums[i] - 1]) {

            int correct = nums[i] - 1;

            int temp = nums[i];
            nums[i] = nums[correct];
            nums[correct] = temp;
        }
    }

    // Find the first incorrect position
    for (int i = 0; i < n; i++) {

        if (nums[i] != i + 1) {
            return i + 1;
        }
    }

    return n + 1;
}
```

### Dry run

| Operation | Array |
|---|---|
| Original | `[3,4,-1,1]` |
| Place 3 | `[-1,4,3,1]` |
| Place 4 | `[-1,1,3,4]` |
| Place 1 | `[1,-1,3,4]` |

Index 1 should contain 2. Therefore, the answer is 2.

**Time:** O(n)

**Space:** O(1)


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the smallest missing positive integer in O(n) time and constant extra space.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Use a set of positives and scan1..n+1: O(n) extra space.

**Chosen approach and correctness:** A value x in 1..n belongs at index x-1. Swap until each usable value is in place or its target already contains the same value. The first mismatch identifies the missing positive.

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

static int firstMissingPositive(int[] a){for(int i=0;i<a.length;i++)while(a[i]>=1&&a[i]<=a.length&&a[a[i]-1]!=a[i]){int target=a[i]-1,t=a[target];a[target]=a[i];a[i]=t;}for(int i=0;i<a.length;i++)if(a[i]!=i+1)return i+1;return a.length+1;}
public static void main(String[] args) {
System.out.println(firstMissingPositive(new int[]{3,4,-1,1}));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

[3,4,-1,1] -> [-1,4,3,1] -> [-1,1,3,4] -> [1,-1,3,4]; mismatch at1 -> missing2.

A value x in 1..n belongs at index x-1. Swap until each usable value is in place or its target already contains the same value. The first mismatch identifies the missing positive.

## Time and space complexity

O(n) time because each swap places a value correctly; O(1) space.

## Edge cases and common mistakes

Check bounds before indexing. The equality guard prevents infinite swapping on duplicates. Input is modified.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
