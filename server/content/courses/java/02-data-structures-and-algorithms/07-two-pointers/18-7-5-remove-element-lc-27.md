---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-5-remove-element-lc-27",
  "slug": "7-5-remove-element-lc-27",
  "title": "7.5 Remove Element — LC 27",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Two Pointers",
  "difficulty": "beginner",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 7.5 Remove Element — LC 27

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/remove-element/)

### Problem statement

Remove every occurrence of a given value in place and return the number of remaining elements.

```text
Input: nums = [3,2,2,3], val = 3
Output: 2

Valid prefix = [2,2]
```

### Java solution

```java
class Solution {

    public int removeElement(int[] nums, int val) {

        int slow = 0;

        for (int fast = 0; fast < nums.length; fast++) {

            // Keep only required elements
            if (nums[fast] != val) {

                nums[slow] = nums[fast];

                slow++;
            }
        }

        return slow;
    }
}
```

### Dry run

| Fast | Value | Slow after step | Valid prefix |
|---:|---:|---:|---|
| 0 | 3 | 0 | [] |
| 1 | 2 | 1 | [2] |
| 2 | 2 | 2 | [2,2] |
| 3 | 3 | 2 | [2,2] |

The remaining positions beyond the returned length can contain any values.

### Complexity

- Time — O(n)
- Space — O(1)


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Remove all occurrences of val in place and return the length of the retained prefix; the suffix is unspecified.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Copy survivors into a new list: O(n) auxiliary space.

**Chosen approach and correctness:** A write pointer marks the next retained slot. For every value different from val, copy it there and advance. The prefix always contains exactly the kept values from the processed input.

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

static int removeElement(int[] a,int val){int write=0;for(int x:a)if(x!=val)a[write++]=x;return write;}
public static void main(String[] args) {
int[] a={3,2,3,4};int n=removeElement(a,3);System.out.println(Arrays.toString(Arrays.copyOf(a,n)));
}
}
```

## Expected output

```text
[2, 4]
```

## Code explanation and dry run

3 skip; 2 writes index0; 3 skip; 4 writes index1; returned length2.

A write pointer marks the next retained slot. For every value different from val, copy it there and advance. The prefix always contains exactly the kept values from the processed input.

## Time and space complexity

O(n) time and O(1) extra space.

## Edge cases and common mistakes

Test all removed, none removed and empty input. Consumers must use only the returned prefix.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
