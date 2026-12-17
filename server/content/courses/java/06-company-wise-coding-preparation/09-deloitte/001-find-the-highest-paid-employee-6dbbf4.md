---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-deloitte-find-the-highest-paid-employee-6dbbf403a3",
  "slug": "find-the-highest-paid-employee",
  "title": "Find the highest-paid employee.",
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

Find all employees tied for the highest salary.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Sort all employees by salary: O(n log n).

**Chosen approach and correctness:** Compute the maximum salary, then filter every matching record. Returning all ties avoids an arbitrary employee selection.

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

record Employee(int id,String name,String department,int salary) {}
static List<Employee> employees(){return new ArrayList<>(List.of(new Employee(1,"Asha","IT",900),new Employee(2,"Ravi","IT",800),new Employee(3,"Mina","Sales",900)));}
static List<String> highest(List<Employee> staff){int max=staff.stream().mapToInt(Employee::salary).max().orElse(Integer.MIN_VALUE);return staff.stream().filter(e->e.salary()==max).map(Employee::name).toList();}
public static void main(String[] args) {
System.out.println(highest(employees()));
}
}
```

## Expected output

```text
[Asha, Mina]
```

## Code explanation and dry run

Maximum900; Asha900 kept,Ravi800 skipped,Mina900 kept.

Compute the maximum salary, then filter every matching record. Returning all ties avoids an arbitrary employee selection.

## Time and space complexity

O(n) time and O(t) output space for t ties.

## Edge cases and common mistakes

Empty input returns empty. The fixture uses integer salary units; real money needs an explicit currency/precision model.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
