---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-directed-and-undirected-graphs-c6d2fc4d48",
  "slug": "directed-and-undirected-graphs",
  "title": "Directed and undirected graphs",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Represent directed and undirected graphs and traverse all reachable vertices from a start vertex.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** An adjacency matrix uses O(V²) storage and scans O(V) entries per visited vertex, useful for dense graphs but expensive for sparse ones.

**Chosen approach and correctness:** An edge u->v inserts v into adjacency[u]. An undirected edge additionally inserts u into adjacency[v]. BFS marks a vertex when enqueuing, so cycles do not cause repeated visits. A directed path need not have a reverse path.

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

static class Graph {
    final List<List<Integer>> adjacency=new ArrayList<>(); final boolean directed;
    Graph(int vertices,boolean directed){if(vertices<0)throw new IllegalArgumentException();this.directed=directed;for(int i=0;i<vertices;i++)adjacency.add(new ArrayList<>());}
    void check(int v){if(v<0||v>=adjacency.size())throw new IllegalArgumentException("Invalid vertex");}
    void addEdge(int u,int v){check(u);check(v);adjacency.get(u).add(v);if(!directed)adjacency.get(v).add(u);}
    List<Integer> bfs(int start){check(start);boolean[] seen=new boolean[adjacency.size()];Deque<Integer> queue=new ArrayDeque<>();List<Integer> out=new ArrayList<>();seen[start]=true;queue.add(start);while(!queue.isEmpty()){int u=queue.remove();out.add(u);for(int v:adjacency.get(u))if(!seen[v]){seen[v]=true;queue.add(v);}}return out;}
}
public static void main(String[] args) {
Graph d=new Graph(3,true);d.addEdge(0,1);d.addEdge(1,2);System.out.println(d.bfs(2));Graph u=new Graph(3,false);u.addEdge(0,1);u.addEdge(1,2);System.out.println(u.bfs(2));
}
}
```

## Expected output

```text
[2]
[2, 1, 0]
```

## Code explanation and dry run

Directed0->1->2: from2 no outgoing edge, so only[2]. Undirected0--1--2: queue2, visit1, visit0 ->[2,1,0].

An edge u->v inserts v into adjacency[u]. An undirected edge additionally inserts u into adjacency[v]. BFS marks a vertex when enqueuing, so cycles do not cause repeated visits. A directed path need not have a reverse path.

## Time and space complexity

O(1) amortized edge insertion; O(V+E) BFS time and O(V) traversal storage. Adjacency lists take O(V+E) space; undirected edges are stored twice.

## Edge cases and common mistakes

Self-loops and parallel edges are allowed here and seen prevents repeated BFS visits. Traversing from one vertex does not visit disconnected components; loop over unvisited vertices to cover the whole graph. Undirected cycle detection needs parent/edge tracking, while directed cycle detection needs recursion-state or indegree logic.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
