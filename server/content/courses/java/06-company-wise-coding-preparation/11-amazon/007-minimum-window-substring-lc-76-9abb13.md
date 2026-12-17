---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-amazon-minimum-window-substring-lc-76-9abb13eb6f",
  "slug": "minimum-window-substring-lc-76",
  "title": "Minimum Window Substring — LC 76",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 76,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Return the shortest substring of s containing all characters of t with their multiplicities; strings use UTF-16 char units.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate all windows and count coverage: O(n²) windows plus checking work.

**Chosen approach and correctness:** need stores remaining counts. missing counts unmet character occurrences. Expand right until missing=0, then shrink left while recording the shortest valid window. Removing a required occurrence makes the window invalid again.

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

static String minWindow(String s,String t){if(t.isEmpty())return "";Map<Character,Integer> need=new HashMap<>();for(char c:t.toCharArray())need.merge(c,1,Integer::sum);int missing=t.length(),left=0,start=0,best=Integer.MAX_VALUE;for(int right=0;right<s.length();right++){char c=s.charAt(right);if(need.getOrDefault(c,0)>0)missing--;need.merge(c,-1,Integer::sum);while(missing==0){if(right-left+1<best){best=right-left+1;start=left;}char gone=s.charAt(left++);need.merge(gone,1,Integer::sum);if(need.get(gone)>0)missing++;}}return best==Integer.MAX_VALUE?"":s.substring(start,start+best);}
public static void main(String[] args) {
System.out.println(minWindow("ADOBECODEBANC","ABC"));
}
}
```

## Expected output

```text
BANC
```

## Code explanation and dry run

First valid window ADOBEC covers A,B,C; shrinking loses A. Later A makes a window valid again; final shrink yields BANC length4.

need stores remaining counts. missing counts unmet character occurrences. Expand right until missing=0, then shrink left while recording the shortest valid window. Removing a required occurrence makes the window invalid again.

## Time and space complexity

Expected O(|s|+|t|) time; O(number of distinct chars processed) map space.

## Edge cases and common mistakes

Repeated target letters require repeated coverage. Empty target returns empty. No solution returns empty.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
