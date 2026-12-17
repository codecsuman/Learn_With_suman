---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-11-6-valid-parentheses-lc-20",
  "slug": "11-6-valid-parentheses-lc-20",
  "title": "11.6 Valid Parentheses — LC 20",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Stack and Queue",
  "difficulty": "intermediate",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 11.6 Valid Parentheses — LC 20

```java
import java.util.*;

class Solution {

    public boolean isValid(String s) {

        Deque<Character> stack = new ArrayDeque<>();

        for (char ch : s.toCharArray()) {

            if (ch == '(') {

                stack.push(')');

            } else if (ch == '{') {

                stack.push('}');

            } else if (ch == '[') {

                stack.push(']');

            } else {

                if (stack.isEmpty() || stack.pop() != ch) {

                    return false;
                }
            }
        }

        return stack.isEmpty();
    }
}
```

Time O(n), space O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Validate that brackets (), [] and {} are correctly nested. The input consists only of brackets.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Repeatedly remove matching adjacent pairs until unchanged: up to O(n²) time.

**Chosen approach and correctness:** Push opening brackets. Each closing bracket must match the most recent unmatched opening, which is the stack top. Successful processing must leave the stack empty.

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

static boolean isValid(String s) {
    Deque<Character> stack=new ArrayDeque<>();
    for(char c:s.toCharArray()) {
        if(c=='('||c=='['||c=='{')stack.push(c);
        else {if(stack.isEmpty())return false;char open=stack.pop();
            if(c==')'?open!='(':c==']'?open!='[':c=='}'?open!='{':true)return false;}
    }
    return stack.isEmpty();
}
public static void main(String[] args) {
System.out.println(isValid("([])"));System.out.println(isValid("([)]"));
}
}
```

## Expected output

```text
true
false
```

## Code explanation and dry run

([]): push(, push[, ] pops[, ) pops(, empty=true. ([)]: ) sees [ and rejects.

Push opening brackets. Each closing bracket must match the most recent unmatched opening, which is the stack top. Successful processing must leave the stack empty.

## Time and space complexity

O(n) time and O(n) space.

## Edge cases and common mistakes

Test a closing bracket first, unmatched opening brackets, and empty input. Filter non-bracket text only if the variant permits it.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
