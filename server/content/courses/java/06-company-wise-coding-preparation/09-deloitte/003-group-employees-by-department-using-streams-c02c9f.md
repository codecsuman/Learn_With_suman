---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-deloitte-group-employees-by-department-using-streams-c02c9fac85",
  "slug": "group-employees-by-department-using-streams",
  "title": "Group employees by department using streams.",
  "order": 3,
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

Group employees by department using streams.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** A manual map loop offers the same grouping semantics without streams.

**Chosen approach and correctness:** groupingBy classifies each employee by department; a mapping collector stores names. A TreeMap supplier makes department-key iteration reproducible.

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
static Map<String,List<String>> group(List<Employee> staff){return staff.stream().collect(java.util.stream.Collectors.groupingBy(Employee::department,TreeMap::new,java.util.stream.Collectors.mapping(Employee::name,java.util.stream.Collectors.toList())));}
public static void main(String[] args) {
System.out.println(group(employees()));
}
}
```

## Expected output

```text
{IT=[Asha, Ravi], Sales=[Mina]}
```

## Code explanation and dry run

Asha creates IT;Ravi appends IT;Mina creates Sales.

groupingBy classifies each employee by department; a mapping collector stores names. A TreeMap supplier makes department-key iteration reproducible.

## Time and space complexity

O(n log d) time for TreeMap keys, O(n) grouped output.

## Edge cases and common mistakes

Null department values need an explicit normalization/rejection policy; groupingBy does not accept null classifier keys.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
