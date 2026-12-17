---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-implement-queue-using-stacks-lc-232-54745fc576",
  "slug": "implement-queue-using-stacks-lc-232",
  "title": "Implement Queue using Stacks — LC 232",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 232,
  "sourceStartLine": 11719,
  "sourceEndLine": 11756,
  "sourceHeading": "Implement Queue Using Stacks — LC 232",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 11.6 Implement Queue Using Stacks — LC 232

Use one stack for incoming elements and another for outgoing elements.

```java
class MyQueue {

    Deque<Integer> in = new ArrayDeque<>();
    Deque<Integer> out = new ArrayDeque<>();

    public void push(int x) {
        in.push(x);
    }

    private void transfer() {

        if (out.isEmpty()) {

            while (!in.isEmpty()) {
                out.push(in.pop());
            }
        }
    }

    public int pop() {
        transfer();
        return out.pop();
    }

    public int peek() {
        transfer();
        return out.peek();
    }

    public boolean empty() {
        return in.isEmpty() && out.isEmpty();
    }
}
```

Every element moves between stacks at most once.

Amortized time: O(1). Space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Implement FIFO queue operations using two LIFO stacks.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Using one stack and recursively removing its bottom needs O(n) per pop and stack space.

**Chosen approach and correctness:** Push into incoming. Transfer into outgoing only when outgoing is empty; reversing the insertion order exposes the oldest value at its top. Each item is transferred at most once.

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

static class MyQueue {
    Deque<Integer> incoming=new ArrayDeque<>(),outgoing=new ArrayDeque<>();
    void shift(){if(outgoing.isEmpty())while(!incoming.isEmpty())outgoing.push(incoming.pop());}
    public void push(int x){incoming.push(x);}
    public int pop(){shift();if(outgoing.isEmpty())throw new NoSuchElementException();return outgoing.pop();}
    public int peek(){shift();if(outgoing.isEmpty())throw new NoSuchElementException();return outgoing.peek();}
    public boolean empty(){return incoming.isEmpty() && outgoing.isEmpty();}
}
public static void main(String[] args) {
MyQueue q=new MyQueue();q.push(7);q.push(9);System.out.println(q.pop());System.out.println(q.peek());
}
}
```

## Expected output

```text
7
9
```

## Code explanation and dry run

push7,push9 -> incoming top9. Transfer -> outgoing top7. pop returns7; peek returns9 without removal.

Push into incoming. Transfer into outgoing only when outgoing is empty; reversing the insertion order exposes the oldest value at its top. Each item is transferred at most once.

## Time and space complexity

Amortized O(1) per operation, O(n) worst-case for one transfer, O(n) storage.

## Edge cases and common mistakes

Do not transfer while outgoing still holds items. Empty pop/peek throws in this implementation.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
