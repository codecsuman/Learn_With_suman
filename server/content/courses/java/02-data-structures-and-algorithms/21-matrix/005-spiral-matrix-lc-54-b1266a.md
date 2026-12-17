---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-spiral-matrix-lc-54-b1266af9da",
  "slug": "spiral-matrix-lc-54",
  "title": "Spiral Matrix — LC 54",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 54,
  "sourceStartLine": 16599,
  "sourceEndLine": 16640,
  "sourceHeading": "Spiral Matrix — LC 54",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 21.5 Spiral Matrix — LC 54

Maintain four boundaries and shrink the unvisited rectangle.

```java
public List<Integer> spiralOrder(int[][] a) {

    List<Integer> ans = new ArrayList<>();

    int top = 0, bottom = a.length-1;

    int left = 0, right = a[0].length-1;

    while (top <= bottom && left <= right) {

        for (int j = left; j <= right; j++)
            ans.add(a[top][j]);

        top++;

        for (int i = top; i <= bottom; i++)
            ans.add(a[i][right]);

        right--;

        if (top <= bottom) {

            for (int j = right; j >= left; j--)
                ans.add(a[bottom][j]);

            bottom--;
        }

        if (left <= right) {

            for (int i = bottom; i >= top; i--)
                ans.add(a[i][left]);

            left++;
        }
    }

    return ans;
}
```

Time: O(mn). Space: O(1), excluding output.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return all values of a rectangular matrix in clockwise spiral order.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Use a visited grid and simulate turning: same time, O(rows*cols) extra space.

**Chosen approach and correctness:** top/bottom and left/right delimit the unvisited rectangle. Consume its four edges, shrinking a boundary after each; guard the last row/column to avoid duplicate visits.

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

static List<Integer> spiralOrder(int[][] a){List<Integer> out=new ArrayList<>();if(a.length==0 || a[0].length==0)return out;int top=0,bottom=a.length-1,left=0,right=a[0].length-1;while(top<=bottom && left<=right){for(int c=left;c<=right;c++)out.add(a[top][c]);top++;for(int r=top;r<=bottom;r++)out.add(a[r][right]);right--;if(top<=bottom){for(int c=right;c>=left;c--)out.add(a[bottom][c]);bottom--;}if(left<=right){for(int r=bottom;r>=top;r--)out.add(a[r][left]);left++;}}return out;}
public static void main(String[] args) {
System.out.println(spiralOrder(new int[][]{{1,2,3},{4,5,6}}));
}
}
```

## Expected output

```text
[1, 2, 3, 6, 5, 4]
```

## Code explanation and dry run

Top row1,2,3; right edge6; bottom row5,4; no remaining left edge.

top/bottom and left/right delimit the unvisited rectangle. Consume its four edges, shrinking a boundary after each; guard the last row/column to avoid duplicate visits.

## Time and space complexity

O(rows*cols) time, O(1) auxiliary space excluding output.

## Edge cases and common mistakes

Test 1x1, one row, one column and empty matrix. Input rows must have equal lengths.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
