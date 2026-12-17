---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-edit-distance-lc-72-3cbcd2737e",
  "slug": "edit-distance-lc-72",
  "title": "Edit Distance — LC 72",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 72,
  "sourceStartLine": 15547,
  "sourceEndLine": 15579,
  "sourceHeading": "Edit Distance — LC 72",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 18.25 Edit Distance — LC 72

Find the minimum insertions, deletions and replacements required to transform one string into another.

```java
public int minDistance(String a, String b) {

    int m = a.length(), n = b.length();

    int[][] dp = new int[m+1][n+1];

    for (int i = 0; i <= m; i++) dp[i][0] = i;

    for (int j = 0; j <= n; j++) dp[0][j] = j;

    for (int i = 1; i <= m; i++) {

        for (int j = 1; j <= n; j++) {

            if (a.charAt(i-1) == b.charAt(j-1)) {

                dp[i][j] = dp[i-1][j-1];

            } else {

                dp[i][j] = 1 + Math.min(
                    dp[i-1][j-1],
                    Math.min(dp[i-1][j], dp[i][j-1])
                );
            }
        }
    }

    return dp[m][n];
}
```

Time: O(mn). Space: O(mn).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the minimum insertions, deletions and replacements to transform one string into another.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Try all operation sequences recursively: exponential without memoization.

**Chosen approach and correctness:** dp[i][j] is the edit distance between prefixes. Matching final letters reuse the diagonal; otherwise take one plus the minimum of deletion, insertion and replacement predecessors.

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

static int minDistance(String a,String b){int[][] dp=new int[a.length()+1][b.length()+1];for(int i=0;i<=a.length();i++)dp[i][0]=i;for(int j=0;j<=b.length();j++)dp[0][j]=j;for(int i=1;i<=a.length();i++)for(int j=1;j<=b.length();j++)dp[i][j]=a.charAt(i-1)==b.charAt(j-1)?dp[i-1][j-1]:1+Math.min(dp[i-1][j-1],Math.min(dp[i-1][j],dp[i][j-1]));return dp[a.length()][b.length()];}
public static void main(String[] args) {
System.out.println(minDistance("horse","ros"));
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

One optimal sequence: horse -> rorse (replace h), -> rose (delete r), -> ros (delete e):3 edits.

dp[i][j] is the edit distance between prefixes. Matching final letters reuse the diagonal; otherwise take one plus the minimum of deletion, insertion and replacement predecessors.

## Time and space complexity

O(mn) time and O(mn) space; rolling rows can reduce space.

## Edge cases and common mistakes

An empty prefix requires deleting/inserting all characters of the other. This is unit-cost Levenshtein distance, without transpositions.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
