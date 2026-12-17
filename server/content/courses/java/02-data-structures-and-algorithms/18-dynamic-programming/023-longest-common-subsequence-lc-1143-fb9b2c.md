---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-longest-common-subsequence-lc-1143-fb9b2c67c5",
  "slug": "longest-common-subsequence-lc-1143",
  "title": "Longest Common Subsequence — LC 1143",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 1143,
  "sourceStartLine": 15477,
  "sourceEndLine": 15525,
  "sourceHeading": "Longest Common Subsequence — LC 1143",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 18.22 Longest Common Subsequence — LC 1143

A subsequence does not require contiguous characters.

Define dp[i][j] as the LCS length of the first i characters of s and first j characters of t.


### If characters match:


```text
\[
dp[i][j]=1+dp[i-1][j-1]
\]
```


### Otherwise:


```text
\[
dp[i][j]=\max(dp[i-1][j],dp[i][j-1])
\]
```


```java
public int longestCommonSubsequence(String a, String b) {

    int m = a.length(), n = b.length();

    int[][] dp = new int[m+1][n+1];

    for (int i = 1; i <= m; i++) {

        for (int j = 1; j <= n; j++) {

            if (a.charAt(i-1) == b.charAt(j-1)) {

                dp[i][j] = 1 + dp[i-1][j-1];

            } else {

                dp[i][j] = Math.max(
                    dp[i-1][j], dp[i][j-1]
                );
            }
        }
    }

    return dp[m][n];
}
```

LCS DP table

| String 1 = abcde, String 2 = ace | ∅ | a | c | e |
| --- | --- | --- | --- | --- |
| ∅ | 0 | 0 | 0 | 0 |
| a | 0 | 1 | 1 | 1 |
| b | 0 | 1 | 1 | 1 |
| c | 0 | 1 | 2 | 2 |
| d | 0 | 1 | 2 | 2 |
| e | 0 | 1 | 2 | 3 |

Characters match: c. Add 1 to the diagonal state 1.
Final LCS length3
Time: O(mn). Space: O(mn), optimizable to O(min(m,n)) for length only.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the length of the longest common subsequence of two strings; characters need not be contiguous.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Recursive skip-both search has exponential repeated subproblems; memoize or tabulate.

**Chosen approach and correctness:** dp[i][j] is the LCS length of the first i and j characters. Matching final characters extend the diagonal; otherwise skip one side and take the better prefix.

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

static int longestCommonSubsequence(String a,String b) {
    int[][] dp=new int[a.length()+1][b.length()+1];
    for(int i=1;i<=a.length();i++) for(int j=1;j<=b.length();j++)
        dp[i][j]=a.charAt(i-1)==b.charAt(j-1)?1+dp[i-1][j-1]:Math.max(dp[i-1][j],dp[i][j-1]);
    return dp[a.length()][b.length()];
}
public static void main(String[] args) {
System.out.println(longestCommonSubsequence("abc","ac"));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

Empty-prefix row is 0. For a: [1,1]; for ab: [1,1]; for abc: [1,2].

dp[i][j] is the LCS length of the first i and j characters. Matching final characters extend the diagonal; otherwise skip one side and take the better prefix.

## Time and space complexity

O(mn) time and O(mn) space; two rolling rows reduce space to O(min(m,n)).

## Edge cases and common mistakes

Empty inputs produce zero. Do not confuse subsequence with substring. Java char comparison uses UTF-16 units.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
