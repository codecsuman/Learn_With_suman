---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-21-4-rotate-image-lc-48",
  "slug": "21-4-rotate-image-lc-48",
  "title": "21.4 Rotate Image — LC 48",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Matrix",
  "difficulty": "beginner",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 21.4 Rotate Image — LC 48

Rotate a square matrix 90 degrees clockwise.

### Approach

1. Transpose the matrix.
2. Reverse every row.

```java
public void rotate(int[][] matrix) {

    int n = matrix.length;

    // Transpose
    for (int i = 0; i < n; i++) {

        for (int j = i + 1; j < n; j++) {

            int temp = matrix[i][j];

            matrix[i][j] = matrix[j][i];

            matrix[j][i] = temp;
        }
    }

    // Reverse each row
    for (int[] row : matrix) {

        int left = 0;

        int right = n - 1;

        while (left < right) {

            int temp = row[left];

            row[left] = row[right];

            row[right] = temp;

            left++;
            right--;
        }
    }
}
```

Time O(n²), space O(1).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Rotate an n by n matrix 90 degrees clockwise in place.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Write rotated coordinates to a new matrix: O(n²) extra space.

**Chosen approach and correctness:** Transpose across the main diagonal, then reverse each row. Coordinate (r,c) becomes (c,r), then (c,n-1-r), exactly the clockwise destination.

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

static void rotate(int[][] a){int n=a.length;for(int[] row:a)if(row.length!=n)throw new IllegalArgumentException("Square required");for(int r=0;r<n;r++)for(int c=r+1;c<n;c++){int t=a[r][c];a[r][c]=a[c][r];a[c][r]=t;}for(int[] row:a)for(int l=0,h=n-1;l<h;l++,h--){int t=row[l];row[l]=row[h];row[h]=t;}}
public static void main(String[] args) {
int[][] a={{1,2},{3,4}};rotate(a);System.out.println(Arrays.deepToString(a));
}
}
```

## Expected output

```text
[[3, 1], [4, 2]]
```

## Code explanation and dry run

Transpose [[1,3],[2,4]], then reverse rows -> [[3,1],[4,2]].

Transpose across the main diagonal, then reverse each row. Coordinate (r,c) becomes (c,r), then (c,n-1-r), exactly the clockwise destination.

## Time and space complexity

O(n²) time, O(1) extra space.

## Edge cases and common mistakes

Rectangular matrices cannot use this in-place square algorithm. Empty and 1x1 work.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
