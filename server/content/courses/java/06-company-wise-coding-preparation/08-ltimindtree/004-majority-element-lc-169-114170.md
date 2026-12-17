---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-ltimindtree-majority-element-lc-169-1141704c55",
  "slug": "majority-element-lc-169",
  "title": "Majority Element — LC 169.",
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
  "leetcode": 169,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Find the element occurring more than n/2 times; the LC problem guarantees it exists.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Count all values in a map: O(n) extra space.

**Chosen approach and correctness:** Boyer-Moore cancels pairs of different values. A strict majority cannot be completely canceled, so the survivor is the majority. For variants without the guarantee, verify its frequency in a second pass.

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

static int majorityElement(int[] a){if(a.length==0)throw new IllegalArgumentException();int candidate=0,votes=0;for(int x:a){if(votes==0)candidate=x;votes+=x==candidate?1:-1;}int count=0;for(int x:a)if(x==candidate)count++;if(count<=a.length/2)throw new IllegalArgumentException("No majority");return candidate;}
public static void main(String[] args) {
System.out.println(majorityElement(new int[]{2,1,2,2}));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

2 -> candidate2/votes1; 1 -> votes0; 2 -> votes1; 2 -> votes2; verify count3>2.

Boyer-Moore cancels pairs of different values. A strict majority cannot be completely canceled, so the survivor is the majority. For variants without the guarantee, verify its frequency in a second pass.

## Time and space complexity

O(n) time, O(1) space including verification.

## Edge cases and common mistakes

More than half is strict. This method rejects empty input and no-majority inputs.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
