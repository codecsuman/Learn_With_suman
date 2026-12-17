---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-maximal-rectangle-lc-85-48c3e0ad13",
  "slug": "maximal-rectangle-lc-85",
  "title": "Maximal Rectangle — LC 85",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 85,
  "sourceStartLine": 16764,
  "sourceEndLine": 16791,
  "sourceHeading": "Maximal Rectangle — LC 85",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 21.10 Maximal Rectangle — LC 85

Convert every binary matrix row into a histogram by accumulating consecutive ones.

```java
public int maximalRectangle(char[][] matrix) {

    int[] heights = new int[matrix[0].length];

    int max = 0;

    for (char[] row : matrix) {

        for (int j = 0; j < row.length; j++) {

            heights[j] = row[j] == '1'
                ? heights[j] + 1
                : 0;
        }

        max = Math.max(
            max,
            largestRectangleArea(heights)
        );
    }

    return max;
}
```

Reuse Largest Rectangle in Histogram from Module 11.

Time: O(mn). Space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the largest all-ones rectangle in a binary matrix.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate rectangles and inspect cells: much slower polynomial time; prefix sums can speed validity checks but still enumerate many rectangles.

**Chosen approach and correctness:** For each row update column heights of consecutive ones ending there. Every all-ones rectangle has a bottom row and appears as a histogram rectangle at that row; take the maximum over rows.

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

static int histogram(int[] h){Deque<Integer> stack=new ArrayDeque<>();int best=0;for(int i=0;i<=h.length;i++){int current=i==h.length?0:h[i];while(!stack.isEmpty()&&h[stack.peek()]>current){int height=h[stack.pop()],left=stack.isEmpty()?-1:stack.peek();best=Math.max(best,height*(i-left-1));}stack.push(i);}return best;}
static int maximalRectangle(char[][] matrix){if(matrix.length==0)return 0;int[] heights=new int[matrix[0].length];int best=0;for(char[] row:matrix){for(int c=0;c<heights.length;c++)heights[c]=row[c]=='1'?heights[c]+1:0;best=Math.max(best,histogram(heights));}return best;}
public static void main(String[] args) {
System.out.println(maximalRectangle(new char[][]{{'1','0','1'},{'1','1','1'}}));
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

Row1 heights[1,0,1] best1; row2[2,1,2] gives full width3 at height1 -> area3.

For each row update column heights of consecutive ones ending there. Every all-ones rectangle has a bottom row and appears as a histogram rectangle at that row; take the maximum over rows.

## Time and space complexity

O(rows*cols) time and O(cols) auxiliary space.

## Edge cases and common mistakes

Test all zeros, empty rows and one column. Rows must be rectangular.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
