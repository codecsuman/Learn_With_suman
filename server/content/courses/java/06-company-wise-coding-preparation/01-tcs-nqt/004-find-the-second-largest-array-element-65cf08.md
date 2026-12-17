---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-tcs-nqt-find-the-second-largest-array-element-65cf083bd1",
  "slug": "find-the-second-largest-array-element",
  "title": "Find the second-largest array element",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Find the second-largest distinct array value.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort then scan backward past duplicates: O(n log n) time.

**Chosen approach and correctness:** Keep the largest and second largest distinct values seen. A new maximum demotes the old maximum; a value between the two replaces only the second. Null state avoids sentinel collisions.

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

static int secondLargest(int[] a){Integer first=null,second=null;for(int x:a){if(first==null||x>first){second=first;first=x;}else if(x!=first&&(second==null||x>second))second=x;}if(second==null)throw new IllegalArgumentException("Need two distinct values");return second;}
public static void main(String[] args) {
System.out.println(secondLargest(new int[]{9,9,4,7}));
}
}
```

## Expected output

```text
7
```

## Code explanation and dry run

9 -> first9; duplicate9 ignored;4 -> second4;7 -> second7.

Keep the largest and second largest distinct values seen. A new maximum demotes the old maximum; a value between the two replaces only the second. Null state avoids sentinel collisions.

## Time and space complexity

O(n) time, O(1) space.

## Edge cases and common mistakes

Test all equal, two values and Integer.MIN_VALUE. Throw when a second distinct value does not exist.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
