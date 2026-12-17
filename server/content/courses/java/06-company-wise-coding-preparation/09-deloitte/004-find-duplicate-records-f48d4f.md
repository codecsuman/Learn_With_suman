---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-deloitte-find-duplicate-records-f48d4f9fc7",
  "slug": "find-duplicate-records",
  "title": "Find duplicate records.",
  "order": 4,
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

Identify duplicate employee IDs while preserving the first occurrence of each duplicate ID.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Compare every record pair by ID: O(n²).

**Chosen approach and correctness:** Define duplicate identity explicitly as id. seen tracks encountered IDs and duplicates records a repeated key once. Do not rely on record equality, which compares every component.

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
static Set<Integer> duplicateIds(List<Employee> staff){Set<Integer> seen=new HashSet<>(),duplicates=new LinkedHashSet<>();for(Employee e:staff)if(!seen.add(e.id()))duplicates.add(e.id());return duplicates;}
public static void main(String[] args) {
List<Employee> staff=employees();staff.add(new Employee(1,"Updated","IT",950));System.out.println(duplicateIds(staff));
}
}
```

## Expected output

```text
[1]
```

## Code explanation and dry run

IDs1,2,3 first seen;last1 already present ->duplicates{1}.

Define duplicate identity explicitly as id. seen tracks encountered IDs and duplicates records a repeated key once. Do not rely on record equality, which compares every component.

## Time and space complexity

Expected O(n) time and O(d) space.

## Edge cases and common mistakes

Duplicate key and duplicate full record are different definitions. Decide before implementing.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
