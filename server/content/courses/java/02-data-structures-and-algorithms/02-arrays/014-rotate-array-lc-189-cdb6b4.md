---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-rotate-array-lc-189-cdb6b482d5",
  "slug": "rotate-array-lc-189",
  "title": "Rotate Array — LC 189",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Medium",
  "leetcode": 189,
  "difficulty": "medium",
  "sourceStartLine": 5474,
  "sourceEndLine": 5502,
  "sourceHeading": "Rotate Array — LC 189",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 2.14 Rotate Array — LC 189

Approach: Three reversals.

```java
public void rotate(int[] nums, int k) {

    int n = nums.length;

    if (n == 0) return;

    k %= n;

    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
}

private void reverse(int[] nums, int l, int r) {

    while (l < r) {

        int temp = nums[l];
        nums[l++] = nums[r];
        nums[r--] = temp;
    }
}
```

Input [1,2,3,4,5,6,7], k = 3.
Reverse all:      [7,6,5,4,3,2,1]
Reverse first 3:  [5,6,7,4,3,2,1]
Reverse rest:     [5,6,7,1,2,3,4]
Time: O(n). Space: O(1).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Rotate an array right by nonnegative k positions in place.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Copy to a new array with destination (i+k)%n: O(n) space; repeated one-step shifts cost O(nk).

**Chosen approach and correctness:** Reduce k modulo n, reverse the whole array, then reverse the first k and remaining n-k values. Reversing the two chunks restores their internal order while swapping chunk positions.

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

static void reverse(int[] a,int l,int r){while(l<r){int t=a[l];a[l++]=a[r];a[r--]=t;}}
static void rotate(int[] a,int k){if(k<0)throw new IllegalArgumentException();if(a.length==0)return;k%=a.length;reverse(a,0,a.length-1);reverse(a,0,k-1);reverse(a,k,a.length-1);}
public static void main(String[] args) {
int[] a={1,2,3,4,5};rotate(a,2);System.out.println(Arrays.toString(a));
}
}
```

## Expected output

```text
[4, 5, 1, 2, 3]
```

## Code explanation and dry run

[1,2,3,4,5] -> [5,4,3,2,1] -> [4,5,3,2,1] -> [4,5,1,2,3].

Reduce k modulo n, reverse the whole array, then reverse the first k and remaining n-k values. Reversing the two chunks restores their internal order while swapping chunk positions.

## Time and space complexity

O(n) time, O(1) space.

## Edge cases and common mistakes

Test k=0, k>n, empty and single-element arrays. Check empty before modulo n.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
