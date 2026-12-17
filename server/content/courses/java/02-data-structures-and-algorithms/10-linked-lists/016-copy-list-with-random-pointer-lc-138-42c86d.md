---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-linked-lists-copy-list-with-random-pointer-lc-138-42c86daf0b",
  "slug": "copy-list-with-random-pointer-lc-138",
  "title": "Copy List with Random Pointer — LC 138",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 138,
  "sourceStartLine": 10775,
  "sourceEndLine": 10893,
  "sourceHeading": "Copy List with Random Pointer — LC 138",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 10.17 Copy List with Random Pointer — LC 138


### Each node contains:

- An integer value.
- A next reference.
- A random reference that may point to any node in the original list or null.
We need to create a deep copy.
Node structure

```java
class Node {

    int val;

    Node next;

    Node random;

    Node(int val) {

        this.val = val;
    }
}
```

Approach 1: HashMap

```java
public Node copyRandomList(Node head) {

    Map<Node, Node> map = new HashMap<>();

    Node current = head;

    // Create a separate copy of every node
    while (current != null) {

        map.put(current, new Node(current.val));

        current = current.next;
    }

    current = head;

    // Connect copied next and random references
    while (current != null) {

        Node copy = map.get(current);

        copy.next = map.get(current.next);

        copy.random = map.get(current.random);

        current = current.next;
    }

    return map.get(head);
}
```

Time: O(n) average. Space: O(n) auxiliary.
Approach 2: Interleaving — O(1) auxiliary space
Insert every copied node immediately after its original.
OriginalA
B
C
↓ Insert every copy after its original
A
A′
B
B′
C
C′
↓ Assign random references and separate lists
OriginalA → B → C
CopiedA′ → B′ → C′

```java
public Node copyRandomList(Node head) {

    if (head == null) return null;

    Node current = head;

    // Step 1: Interleave copied nodes
    while (current != null) {

        Node copy = new Node(current.val);

        copy.next = current.next;

        current.next = copy;

        current = copy.next;
    }

    // Step 2: Assign random references
    current = head;

    while (current != null) {

        if (current.random != null) {

            current.next.random = current.random.next;
        }

        current = current.next.next;
    }

    // Step 3: Separate original and copied lists
    Node copyHead = head.next;

    current = head;

    while (current != null) {

        Node copy = current.next;

        current.next = copy.next;

        copy.next = current.next == null
            ? null
            : current.next.next;

        current = current.next;
    }

    return copyHead;
}
```

Time: O(n). Auxiliary space: O(1), excluding copied nodes.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Deep-copy a linked list whose nodes have next and random pointers.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Find each random target by rescanning the original list: O(n²) time. Interleaving copies can reduce auxiliary space but temporarily mutates input.

**Chosen approach and correctness:** First allocate one new node per original using identity mapping. Then wire next/random through the map. Two passes ensure forward-pointing random targets already have copies.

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

static Node copyRandomList(Node head){Map<Node,Node> copies=new IdentityHashMap<>();for(Node p=head;p!=null;p=p.next)copies.put(p,new Node(p.val));for(Node p=head;p!=null;p=p.next){Node c=copies.get(p);c.next=copies.get(p.next);c.random=copies.get(p.random);}return copies.get(head);}
public static void main(String[] args) {
Node a=new Node(1),b=new Node(2);a.next=b;a.random=b;b.random=a;Node c=copyRandomList(a);System.out.println(c!=a && c.random==c.next && c.next.random==c);
}
}
```

## Expected output

```text
true
```

## Code explanation and dry run

Allocate a->aCopy,b->bCopy; set aCopy.next=bCopy,aCopy.random=bCopy,bCopy.random=aCopy.

First allocate one new node per original using identity mapping. Then wire next/random through the map. Two passes ensure forward-pointing random targets already have copies.

## Time and space complexity

O(n) expected time and O(n) auxiliary space plus copied nodes.

## Edge cases and common mistakes

Null head works. All random targets must belong to the original next-chain or be null. Compare object identity, not just values.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
