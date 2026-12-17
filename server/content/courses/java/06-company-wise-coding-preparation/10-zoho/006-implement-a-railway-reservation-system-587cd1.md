---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-zoho-implement-a-railway-reservation-system-587cd1f244",
  "slug": "implement-a-railway-reservation-system",
  "title": "Implement a railway reservation system.",
  "order": 6,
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

Implement an in-memory railway reservation model with unique booking IDs, seat allocation and cancellation.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Scan a boolean seat array for every booking: O(seats) allocation.

**Chosen approach and correctness:** A sorted free-seat set always allocates the smallest free seat. A booking map enforces unique booking IDs. Validate all conditions before removing a seat or creating a booking.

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

static class Railway {
    final NavigableSet<Integer> free=new TreeSet<>(); final Map<String,Integer> bookings=new HashMap<>();
    Railway(int seats){if(seats<0)throw new IllegalArgumentException();for(int i=1;i<=seats;i++)free.add(i);}
    int book(String id){if(id==null||id.isBlank())throw new IllegalArgumentException();if(bookings.containsKey(id))throw new IllegalArgumentException("Duplicate booking");if(free.isEmpty())throw new IllegalStateException("Full");int seat=free.pollFirst();bookings.put(id,seat);return seat;}
    void cancel(String id){Integer seat=bookings.remove(id);if(seat==null)throw new NoSuchElementException("Missing booking");free.add(seat);}
}
public static void main(String[] args) {
Railway r=new Railway(2);System.out.println(r.book("B1"));System.out.println(r.book("B2"));r.cancel("B1");System.out.println(r.book("B3"));
}
}
```

## Expected output

```text
1
2
1
```

## Code explanation and dry run

B1 takes1;B2 takes2;cancelB1 restores1;B3 takes1.

A sorted free-seat set always allocates the smallest free seat. A booking map enforces unique booking IDs. Validate all conditions before removing a seat or creating a booking.

## Time and space complexity

Expected O(log seats) reservation/cancellation and O(seats) memory.

## Edge cases and common mistakes

Full train, repeated cancellation and duplicate IDs must fail without leaking seats. This is a single-train teaching model; waiting lists, routes, payment and concurrency are extensions.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
