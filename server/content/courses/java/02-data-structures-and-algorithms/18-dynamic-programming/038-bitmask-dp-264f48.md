---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-bitmask-dp-264f48246f",
  "slug": "bitmask-dp",
  "title": "Bitmask DP",
  "order": 38,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "sourceStartLine": 15943,
  "sourceEndLine": 15979,
  "sourceHeading": "Bitmask DP",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 18.37 Bitmask DP

Bitmask DP represents a subset of selected or visited items using binary bits.

Example: Traveling Salesman Problem.


### State:

dp[mask][last]
Minimum cost to visit the subset represented by mask, ending at vertex last.


### Transition:


```java
if ((mask & (1 << next)) == 0) {

    int newMask = mask | (1 << next);

    dp[newMask][next] = Math.min(
        dp[newMask][next],
        dp[mask][last] + cost[last][next]
    );
}
```

Initialize the starting state with cost zero and all other states with infinity. Iterate over masks, then current last vertex, then each unvisited next vertex. For a tour, add the cost of returning to the start.

Time: O(n² × 2ⁿ). Space: O(n × 2ⁿ).

Practical for relatively small n, not large arrays.
DP Pattern Recognition Cheat Sheet

| Category | State definition | Main recurrence |
| --- | --- | --- |
| 1D DP | Position i | Previous states |
| Grid DP | Row and column | Neighboring cells |
| Two-robot DP | Row, col1, col2 | Nine movement combinations |
| Subset Sum | Index and target | Choose or skip |
| Knapsack | Item and capacity | Take or not take |
| String DP | Two prefix lengths | Match or skip |
| LIS | Ending index / subsequence length | Extend earlier sequence |
| Stock DP | Day, holding, transactions | Buy, sell, skip |
| Interval DP | Left and right boundaries | Try partition points |
| Bitmask DP | Visited set and last item | Visit another item |

For placements, mastering the state definitions is more important than memorizing dozens of DP formulas independently.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Solve a small Traveling Salesman instance: start at vertex0, visit all vertices exactly once and return to0, minimizing total cost.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate all permutations of the remaining vertices: O(n!) tours. Memoization/tabulation merges repeated visited-set/last states.

**Chosen approach and correctness:** dp[mask][last] is the best cost of a path starting at0, visiting exactly mask and ending at last. Extend to one unvisited next vertex. Every valid path decomposes into a smaller path plus its final edge, so the recurrence examines all tours. Only states containing vertex0 are reachable.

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

static long travelingSalesman(int[][] cost){int n=cost.length;if(n==0)return 0;if(n>18)throw new IllegalArgumentException("Exponential DP: use at most 18 vertices");for(int[] row:cost)if(row.length!=n)throw new IllegalArgumentException("Square cost matrix required");if(n==1)return 0;int states=1<<n;long inf=Long.MAX_VALUE/4;long[][] dp=new long[states][n];for(long[] row:dp)Arrays.fill(row,inf);dp[1][0]=0;for(int mask=1;mask<states;mask++)for(int last=0;last<n;last++)if(dp[mask][last]!=inf)for(int next=1;next<n;next++)if((mask&(1<<next))==0){int expanded=mask|(1<<next);dp[expanded][next]=Math.min(dp[expanded][next],dp[mask][last]+cost[last][next]);}long answer=inf;for(int last=1;last<n;last++)answer=Math.min(answer,dp[states-1][last]+cost[last][0]);return answer;}
public static void main(String[] args) {
System.out.println(travelingSalesman(new int[][]{{0,10,15},{10,0,20},{15,20,0}}));
}
}
```

## Expected output

```text
45
```

## Code explanation and dry run

dp001,0=0;extend1 ->dp011,1=10;extend2 ->dp111,2=30;return edge2->0 cost15 gives45. Alternate0->2->1->0 also costs45.

dp[mask][last] is the best cost of a path starting at0, visiting exactly mask and ending at last. Extend to one unvisited next vertex. Every valid path decomposes into a smaller path plus its final edge, so the recurrence examines all tours. Only states containing vertex0 are reachable.

## Time and space complexity

O(n²*2^n) time and O(n*2^n) space.

## Edge cases and common mistakes

All off-diagonal entries represent existing finite edges; missing-edge graphs need explicit sentinels and transition checks. Empty/singleton graphs cost0 here. Validate the exponential size before allocating.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
