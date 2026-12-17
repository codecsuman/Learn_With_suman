---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-deloitte-implement-an-employee-management-system-using-d33ebeb516",
  "slug": "implement-an-employee-management-system-using-collections",
  "title": "Implement an employee management system using collections.",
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

Implement in-memory employee create, read, update, delete and ordered listing with unique IDs.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** An ArrayList needs O(n) lookup per ID; a map makes identity enforcement explicit.

**Chosen approach and correctness:** A TreeMap is the source of truth. Validate names, reject duplicate inserts and missing updates/deletes, then expose copies for listing so callers cannot change the internal map.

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
static class EmployeeDirectory {
    private final Map<Integer,Employee> staff=new TreeMap<>();
    void validate(Employee e){if(e.id()<=0||e.name()==null||e.name().isBlank()||e.salary()<0)throw new IllegalArgumentException("Invalid employee");}
    void add(Employee e){validate(e);if(staff.putIfAbsent(e.id(),e)!=null)throw new IllegalArgumentException("Duplicate ID");}
    Employee get(int id){Employee e=staff.get(id);if(e==null)throw new NoSuchElementException();return e;}
    void update(Employee e){validate(e);if(!staff.containsKey(e.id()))throw new NoSuchElementException();staff.put(e.id(),e);}
    void delete(int id){if(staff.remove(id)==null)throw new NoSuchElementException();}
    List<Employee> list(){return List.copyOf(staff.values());}
}
public static void main(String[] args) {
EmployeeDirectory d=new EmployeeDirectory();d.add(new Employee(1,"Asha","IT",900));d.update(new Employee(1,"Asha","IT",950));System.out.println(d.get(1).salary());d.delete(1);System.out.println(d.list().size());
}
}
```

## Expected output

```text
950
0
```

## Code explanation and dry run

Add id1 salary900;update same id to950;read950;delete1;list empty.

A TreeMap is the source of truth. Validate names, reject duplicate inserts and missing updates/deletes, then expose copies for listing so callers cannot change the internal map.

## Time and space complexity

O(log n) create/read/update/delete; O(n) list snapshot and O(n) storage.

## Edge cases and common mistakes

Console in-memory exercise: state disappears on exit. Persistence and concurrent access require extra design, not pretending this is a complete HR product.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
