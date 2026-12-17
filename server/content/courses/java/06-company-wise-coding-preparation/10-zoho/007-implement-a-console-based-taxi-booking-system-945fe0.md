---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-zoho-implement-a-console-based-taxi-booking-system-945fe0a276",
  "slug": "implement-a-console-based-taxi-booking-system",
  "title": "Implement a console-based taxi booking system.",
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

Implement a console-demo taxi allocator using availability, nearest pickup, earnings and ID tie-breaks.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort all eligible taxis before selecting: O(t log t), unnecessary when only the minimum is needed.

**Chosen approach and correctness:** A taxi is eligible when availableAt<=requested start time. Choose minimum pickup distance, then lower earnings, then ID. Update its ending position, availability and earnings only after choosing it.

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

static class Taxi {
    final int id; int position,availableAt; long earnings;
    Taxi(int id,int position){this.id=id;this.position=position;}
}
static Taxi bookTaxi(List<Taxi> taxis,int pickup,int destination,int start){if(start<0)throw new IllegalArgumentException();Taxi selected=taxis.stream().filter(t->t.availableAt<=start).min(Comparator.comparingLong((Taxi t)->Math.abs((long)t.position-pickup)).thenComparingLong(t->t.earnings).thenComparingInt(t->t.id)).orElseThrow(()->new IllegalStateException("No taxi"));long distance=Math.abs((long)destination-pickup);selected.earnings+=100+distance*10;selected.availableAt=Math.toIntExact(start+distance);selected.position=destination;return selected;}
public static void main(String[] args) {
List<Taxi> taxis=List.of(new Taxi(1,0),new Taxi(2,5));Taxi chosen=bookTaxi(taxis,4,8,0);System.out.println(chosen.id);System.out.println(chosen.earnings);
}
}
```

## Expected output

```text
2
140
```

## Code explanation and dry run

Pickup4:taxi1 distance4,taxi2 distance1 ->choose2. Trip distance4,fare100+40=140,position8,availableAt4.

A taxi is eligible when availableAt<=requested start time. Choose minimum pickup distance, then lower earnings, then ID. Update its ending position, availability and earnings only after choosing it.

## Time and space complexity

O(t) selection time for t taxis; O(t) fleet storage, constant per booking apart from stream machinery.

## Edge cases and common mistakes

This model assumes available taxis can reach pickup by the requested time without charging travel time; a realistic version must include pickup travel and scheduling. Fare and time units are exercise assumptions, not claimed company rules.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
