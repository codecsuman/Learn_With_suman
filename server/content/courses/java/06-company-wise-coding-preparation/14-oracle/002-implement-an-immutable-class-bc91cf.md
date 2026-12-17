---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-oracle-implement-an-immutable-class-bc91cfdaf7",
  "slug": "implement-an-immutable-class",
  "title": "Implement an immutable class.",
  "order": 2,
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

Implement an immutable employee profile with defensive collection copying.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Returning an unmodifiable view of the original list still exposes later caller mutations; a defensive snapshot prevents that.

**Chosen approach and correctness:** Make the class final, fields private final, and validate/copy mutable constructor arguments. Expose immutable values; otherwise final merely freezes a reference while its object can still change.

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

static final class Profile {
    private final String name;private final List<String> skills;
    Profile(String name,List<String> skills){this.name=Objects.requireNonNull(name);this.skills=List.copyOf(skills);}
    String name(){return name;}List<String> skills(){return skills;}
}
public static void main(String[] args) {
List<String> source=new ArrayList<>(List.of("Java"));Profile p=new Profile("Asha",source);source.add("SQL");System.out.println(p.skills());
}
}
```

## Expected output

```text
[Java]
```

## Code explanation and dry run

Constructor copies[Java];caller appendsSQL to original;profile retains[Java].

Make the class final, fields private final, and validate/copy mutable constructor arguments. Expose immutable values; otherwise final merely freezes a reference while its object can still change.

## Time and space complexity

O(n) construction copy and O(1) access; O(n) stored skill references.

## Edge cases and common mistakes

List.copyOf rejects null elements. Strings are immutable; mutable elements would need deep copies too.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
