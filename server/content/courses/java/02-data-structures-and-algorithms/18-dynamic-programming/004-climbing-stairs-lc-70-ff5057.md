---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-climbing-stairs-lc-70-ff5057ec55",
  "slug": "climbing-stairs-lc-70",
  "title": "Climbing Stairs — LC 70",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "1D Dynamic Programming",
  "leetcode": 70,
  "sourceStartLine": 14987,
  "sourceEndLine": 15006,
  "sourceHeading": "Climbing Stairs — LC 70",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 18.3 Climbing Stairs — LC 70

At every step, climb either one stair or two stairs.

```text
\[
dp[i]=dp[i-1]+dp[i-2]
\]
```


```java
public int climbStairs(int n) {

    int a = 1, b = 1;

    for (int i = 2; i <= n; i++) {

        int current = a + b;

        a = b;
        b = current;
    }

    return b;
}
```

Time: O(n). Space: O(1).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Count ways to reach n steps with moves of one or two; use the LC range 1..45.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Recursive Fibonacci-style branching takes exponential time without memoization.

**Chosen approach and correctness:** Every route ends with one step from n-1 or two from n-2. These disjoint possibilities add. Two previous counts suffice.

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

static int climbStairs(int n) {
    if(n<1 || n>45) throw new IllegalArgumentException("n must be 1..45");
    int a=1,b=1;
    for(int step=2;step<=n;step++){int next=a+b;a=b;b=next;}
    return b;
}
public static void main(String[] args) {
System.out.println(climbStairs(4));
}
}
```

## Expected output

```text
5
```

## Code explanation and dry run

ways(1)=1; ways(2)=2; ways(3)=3; ways(4)=5.

Every route ends with one step from n-1 or two from n-2. These disjoint possibilities add. Two previous counts suffice.

## Time and space complexity

O(n) time, O(1) space.

## Edge cases and common mistakes

The int limit is deliberate; use BigInteger for much larger n. An empty staircase variant commonly defines one empty route.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
