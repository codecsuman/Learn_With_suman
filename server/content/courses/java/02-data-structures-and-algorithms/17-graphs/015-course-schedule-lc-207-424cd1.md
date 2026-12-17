---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-course-schedule-lc-207-424cd1d932",
  "slug": "course-schedule-lc-207",
  "title": "Course Schedule — LC 207",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 207,
  "sourceStartLine": 14473,
  "sourceEndLine": 14477,
  "sourceHeading": "Course Schedule — LC 207",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 17.13 Course Schedule — LC 207


### Build edges from prerequisite to dependent course:


```java
adj.get(prerequisite).add(course);
```

Run Kahn&#x27;s algorithm.

```java
return topoSort(adj).size() == numCourses;
```


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Determine whether all courses can be completed given prerequisite edges [course, prerequisite].

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate candidate course orders: factorial time; DFS cycle detection is another linear solution.

**Chosen approach and correctness:** Kahn topological sorting repeatedly removes a node with zero incoming prerequisite edges. If all nodes are removed the graph is acyclic; remaining nodes imply a directed cycle.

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

static boolean canFinish(int n,int[][] prerequisites){List<List<Integer>> adj=new ArrayList<>();for(int i=0;i<n;i++)adj.add(new ArrayList<>());int[] degree=new int[n];for(int[] e:prerequisites){adj.get(e[1]).add(e[0]);degree[e[0]]++;}Deque<Integer> q=new ArrayDeque<>();for(int i=0;i<n;i++)if(degree[i]==0)q.add(i);int done=0;while(!q.isEmpty()){int u=q.remove();done++;for(int v:adj.get(u))if(--degree[v]==0)q.add(v);}return done==n;}
public static void main(String[] args) {
System.out.println(canFinish(2,new int[][]{{1,0}}));System.out.println(canFinish(2,new int[][]{{1,0},{0,1}}));
}
}
```

## Expected output

```text
true
false
```

## Code explanation and dry run

Edge0->1: degree[0,1], pop0 then1 -> done2. Cycle0->1->0 has no zero-degree start -> done0.

Kahn topological sorting repeatedly removes a node with zero incoming prerequisite edges. If all nodes are removed the graph is acyclic; remaining nodes imply a directed cycle.

## Time and space complexity

O(V+E) time and O(V+E) space.

## Edge cases and common mistakes

Test disconnected components, no edges and self-loops. Edge direction is prerequisite -> course.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
