---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-oracle-implement-a-thread-safe-singleton-f4cbb52f38",
  "slug": "implement-a-thread-safe-singleton",
  "title": "Implement a thread-safe Singleton.",
  "order": 1,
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

Implement a lazily initialized thread-safe Singleton without double-checked locking.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Synchronizing every accessor is correct but adds locking to all calls.

**Chosen approach and correctness:** The initialization-on-demand holder relies on JVM class initialization for safe, one-time publication. The private constructor prevents ordinary direct creation; getInstance triggers holder initialization only when called.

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

static final class Singleton {
    private Singleton() {}
    private static class Holder { static final Singleton INSTANCE=new Singleton(); }
    static Singleton getInstance(){return Holder.INSTANCE;}
}
public static void main(String[] args) {
System.out.println(Singleton.getInstance()==Singleton.getInstance());
}
}
```

## Expected output

```text
true
```

## Code explanation and dry run

First getInstance initializes Holder.INSTANCE;second returns the same reference, so identity comparison is true.

The initialization-on-demand holder relies on JVM class initialization for safe, one-time publication. The private constructor prevents ordinary direct creation; getInstance triggers holder initialization only when called.

## Time and space complexity

O(1) instance access after initialization; one instance plus class metadata.

## Edge cases and common mistakes

This applies per defining class loader. Reflection/serialization need further consideration; an enum singleton is another option. Singleton does not make its mutable fields automatically thread-safe.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
