---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-capgemini-implement-a-stack-using-arrays-8559297110",
  "slug": "implement-a-stack-using-arrays",
  "title": "Implement a stack using arrays.",
  "order": 7,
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

Implement a fixed-capacity stack supporting push, pop and peek.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Using a growing ArrayList provides amortized O(1) push with dynamic capacity.

**Chosen approach and correctness:** size is both the element count and the next free index. Push writes then increments; pop decrements then reads. Validate before changing size.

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

static class IntStack {
    final int[] values; int size;
    IntStack(int capacity){values=new int[capacity];}
    void push(int x){if(size==values.length)throw new IllegalStateException("Full");values[size++]=x;}
    int pop(){if(size==0)throw new NoSuchElementException();return values[--size];}
    int peek(){if(size==0)throw new NoSuchElementException();return values[size-1];}
}
public static void main(String[] args) {
IntStack s=new IntStack(2);s.push(4);s.push(8);System.out.println(s.pop());System.out.println(s.peek());
}
}
```

## Expected output

```text
8
4
```

## Code explanation and dry run

push4 writes0,size1;push8 writes1,size2;pop decrements1 and reads8;peek index0 gives4.

size is both the element count and the next free index. Push writes then increments; pop decrements then reads. Validate before changing size.

## Time and space complexity

O(1) operations; O(capacity) allocated space.

## Edge cases and common mistakes

Test overflow, underflow and capacity0. Negative capacity is rejected by array allocation.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
