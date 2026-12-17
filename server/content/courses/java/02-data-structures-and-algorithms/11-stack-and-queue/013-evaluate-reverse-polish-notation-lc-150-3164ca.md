---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-evaluate-reverse-polish-notation-lc-150-3164ca3be6",
  "slug": "evaluate-reverse-polish-notation-lc-150",
  "title": "Evaluate Reverse Polish Notation — LC 150",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 150,
  "sourceStartLine": 11995,
  "sourceEndLine": 12027,
  "sourceHeading": "Evaluate Reverse Polish Notation — LC 150",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 11.15 Evaluate Reverse Polish Notation — LC 150

When an operator appears, pop the right operand first, then the left operand.

```java
public int evalRPN(String[] tokens) {

    Deque<Integer> stack = new ArrayDeque<>();

    for (String token : tokens) {

        if (token.equals("+") || token.equals("-") ||
            token.equals("*") || token.equals("/")) {

            int b = stack.pop();
            int a = stack.pop();

            int result = switch (token) {

                case "+" -> a + b;
                case "-" -> a - b;
                case "*" -> a * b;
                default -> a / b;
            };

            stack.push(result);

        } else {

            stack.push(Integer.parseInt(token));
        }
    }

    return stack.pop();
}
```

Time: O(n), treating bounded-size token operations as constant. Space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Evaluate a valid reverse Polish expression using integer arithmetic and truncation toward zero.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Repeatedly scan for a reducible operand/operand/operator triple: potentially O(n²).

**Chosen approach and correctness:** Push operands. On an operator pop the right operand first, then the left; apply left operator right and push the result.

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

static int evalRPN(String[] tokens){Deque<Integer> stack=new ArrayDeque<>();for(String t:tokens){if(t.equals("+")||t.equals("-")||t.equals("*")||t.equals("/")){int right=stack.pop(),left=stack.pop();stack.push(switch(t){case "+"->left+right;case "-"->left-right;case "*"->left*right;default->left/right;});}else stack.push(Integer.parseInt(t));}return stack.pop();}
public static void main(String[] args) {
System.out.println(evalRPN(new String[]{"8","3","-","2","*"}));
}
}
```

## Expected output

```text
10
```

## Code explanation and dry run

push8,push3; subtraction pushes5; push2; multiplication pushes10.

Push operands. On an operator pop the right operand first, then the left; apply left operator right and push the result.

## Time and space complexity

O(n) time, O(n) stack space.

## Edge cases and common mistakes

Subtraction/division order matters. The exercise guarantees valid tokens, nonzero divisors and bounded results.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
