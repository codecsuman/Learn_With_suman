---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-missing-number-lc-268-517468f7be",
  "slug": "missing-number-lc-268",
  "title": "Missing Number — LC 268",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 268,
  "difficulty": "easy",
  "sourceStartLine": 5351,
  "sourceEndLine": 5369,
  "sourceHeading": "Missing Number — LC 268",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 2.8 Missing Number — LC 268

Given distinct numbers from 0 through n with one missing value.

Approach: XOR cancellation.

```java
public int missingNumber(int[] nums) {

    int ans = nums.length;

    for (int i = 0; i < nums.length; i++) {

        ans ^= i ^ nums[i];
    }

    return ans;
}
```


### Properties:

x ^ x = 0
x ^ 0 = x
Time: O(n). Space: O(1).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

An array of n distinct values from 0..n is missing exactly one; find it.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort and find the first index differing from its value: O(n log n).

**Chosen approach and correctness:** XOR every index and every value, plus n. Matching occurrences cancel because x XOR x=0; only the missing value remains.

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

static int missingNumber(int[] a){int answer=a.length;for(int i=0;i<a.length;i++)answer^=i^a[i];return answer;}
public static void main(String[] args) {
System.out.println(missingNumber(new int[]{3,0,1}));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

0^1^2^3 XOR 3^0^1 cancels0,1,3 and leaves2.

XOR every index and every value, plus n. Matching occurrences cancel because x XOR x=0; only the missing value remains.

## Time and space complexity

O(n) time and O(1) space.

## Edge cases and common mistakes

The distinct 0..n contract is essential. Empty input returns0. XOR avoids sum overflow.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
