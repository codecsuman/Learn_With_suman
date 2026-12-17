---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-number-of-islands-lc-200-c27bd7a2e0",
  "slug": "number-of-islands-lc-200",
  "title": "Number of Islands — LC 200",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 200,
  "sourceStartLine": 14216,
  "sourceEndLine": 14254,
  "sourceHeading": "Number of Islands — LC 200",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 17.5 Number of Islands — LC 200

Treat every land cell as a vertex and every valid horizontal/vertical adjacency as an edge.

```java
public int numIslands(char[][] grid) {

    int count = 0;

    for (int r = 0; r < grid.length; r++) {

        for (int c = 0; c < grid[0].length; c++) {

            if (grid[r][c] == '1') {

                count++;

                sink(grid, r, c);
            }
        }
    }

    return count;
}

void sink(char[][] g, int r, int c) {

    if (r < 0 || c < 0 || r >= g.length ||
        c >= g[0].length || g[r][c] != '1')

        return;

    g[r][c] = '0';

    sink(g, r + 1, c);
    sink(g, r - 1, c);
    sink(g, r, c + 1);
    sink(g, r, c - 1);
}
```

Each new land cell starts one island traversal.

Time: O(rows × columns). Space: O(rows × columns) worst-case recursion. This version modifies the grid.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Count connected land components in a rectangular 0/1 grid; adjacency is orthogonal.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Build an explicit graph of all land cells and run component discovery; same asymptotic time with more graph storage.

**Chosen approach and correctness:** Each unvisited land cell starts a BFS and increments islands. Mark land as water when enqueuing, so no cell enters the queue twice. Every land cell belongs to exactly one discovered component.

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

static int numIslands(char[][] grid){if(grid.length==0||grid[0].length==0)return 0;int rows=grid.length,cols=grid[0].length,answer=0;int[] dr={1,-1,0,0},dc={0,0,1,-1};for(int r=0;r<rows;r++)for(int c=0;c<cols;c++)if(grid[r][c]=='1'){answer++;Deque<int[]> q=new ArrayDeque<>();q.add(new int[]{r,c});grid[r][c]='0';while(!q.isEmpty()){int[] p=q.remove();for(int d=0;d<4;d++){int nr=p[0]+dr[d],nc=p[1]+dc[d];if(nr>=0&&nr<rows&&nc>=0&&nc<cols&&grid[nr][nc]=='1'){grid[nr][nc]='0';q.add(new int[]{nr,nc});}}}}return answer;}
public static void main(String[] args) {
System.out.println(numIslands(new char[][]{{'1','1','0'},{'0','0','1'}}));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

BFS from(0,0) consumes(0,1). Later(1,2) starts a separate BFS. Answer2.

Each unvisited land cell starts a BFS and increments islands. Mark land as water when enqueuing, so no cell enters the queue twice. Every land cell belongs to exactly one discovered component.

## Time and space complexity

O(rows*cols) time and O(rows*cols) worst-case queue space.

## Edge cases and common mistakes

Input is modified; clone first if it must be preserved. Diagonal contact does not connect islands.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
