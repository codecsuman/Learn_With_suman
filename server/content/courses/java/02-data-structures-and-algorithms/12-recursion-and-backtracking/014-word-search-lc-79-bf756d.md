---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-word-search-lc-79-bf756d6455",
  "slug": "word-search-lc-79",
  "title": "Word Search — LC 79",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 79,
  "sourceStartLine": 12610,
  "sourceEndLine": 12640,
  "sourceHeading": "Word Search — LC 79",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 12.12 Word Search — LC 79

Search for a word by moving horizontally or vertically through a grid without reusing a cell.
boolean search(char[][] board, String word,

```java
               int r, int c, int i) {

    if (r < 0 || c < 0 ||
        r >= board.length || c >= board[0].length ||
        board[r][c] != word.charAt(i)) {

        return false;
    }

    if (i == word.length() - 1) return true;

    char old = board[r][c];

    board[r][c] = '#';

    boolean found =
        search(board, word, r + 1, c, i + 1) ||
        search(board, word, r - 1, c, i + 1) ||
        search(board, word, r, c + 1, i + 1) ||
        search(board, word, r, c - 1, i + 1);

    board[r][c] = old;

    return found;
}
```

Call this helper from every matrix cell. The # marker is safe under the problem&#x27;s letter-only constraints.

Time: O(rows × columns × 3ᴸ) upper-bound style, with four choices for the first move and at most three non-revisiting choices subsequently. Space: O(L).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Check whether a word can be formed by orthogonal grid moves without reusing a cell.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate all paths from every cell, even after mismatch; pruning on the next required letter avoids unnecessary branches.

**Chosen approach and correctness:** DFS matches one character at a time and marks the current cell in a separate used matrix. Always undo the mark before returning, so other paths and starting cells are independent.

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

static boolean exist(char[][] board,String word){if(word.isEmpty())return true;if(board.length==0 || board[0].length==0)return false;boolean[][] used=new boolean[board.length][board[0].length];for(int r=0;r<board.length;r++)for(int c=0;c<board[0].length;c++)if(find(board,word,0,r,c,used))return true;return false;}
static boolean find(char[][] b,String w,int i,int r,int c,boolean[][] used){if(r<0||r==b.length||c<0||c==b[0].length||used[r][c]||b[r][c]!=w.charAt(i))return false;if(i==w.length()-1)return true;used[r][c]=true;boolean yes=find(b,w,i+1,r+1,c,used)||find(b,w,i+1,r-1,c,used)||find(b,w,i+1,r,c+1,used)||find(b,w,i+1,r,c-1,used);used[r][c]=false;return yes;}
public static void main(String[] args) {
System.out.println(exist(new char[][]{{'A','B'},{'C','D'}},"ABD"));
}
}
```

## Expected output

```text
true
```

## Code explanation and dry run

(0,0) A -> (0,1) B -> (1,1) D matches; no cell repeats.

DFS matches one character at a time and marks the current cell in a separate used matrix. Always undo the mark before returning, so other paths and starting cells are independent.

## Time and space complexity

O(rows*cols*4^L) loose upper bound; O(rows*cols+L) space for used grid and recursion.

## Edge cases and common mistakes

A one-character word needs one match. Test impossible words and paths that require backtracking. Large L risks recursive stack overflow.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
