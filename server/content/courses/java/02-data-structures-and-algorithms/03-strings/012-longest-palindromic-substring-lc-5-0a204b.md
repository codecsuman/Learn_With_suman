---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-longest-palindromic-substring-lc-5-0a204b502e",
  "slug": "longest-palindromic-substring-lc-5",
  "title": "Longest Palindromic Substring — LC 5",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 5,
  "sourceStartLine": 6363,
  "sourceEndLine": 6413,
  "sourceHeading": "Longest Palindromic Substring — LC 5",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 3.12 Longest Palindromic Substring — LC 5

Technique: Expand around every possible center.

A palindrome may have an odd-length center at one character or an even-length center between two characters.

```java
public String longestPalindrome(String s) {

    if (s.isEmpty()) return "";

    int start = 0;
    int end = 0;

    for (int i = 0; i < s.length(); i++) {

        int odd = expand(s, i, i);

        int even = expand(s, i, i + 1);

        int len = Math.max(odd, even);

        if (len > end - start + 1) {

            start = i - (len - 1) / 2;
            end = i + len / 2;
        }
    }

    return s.substring(start, end + 1);
}

private int expand(String s, int l, int r) {

    while (l >= 0 && r < s.length() &&
           s.charAt(l) == s.charAt(r)) {

        l--;
        r++;
    }

    return r - l - 1;
}
```

Odd-length palindrome — center at index 2r
a
c
a
r
← Expand outwards from c →
Even-length palindrome — center between indices 1 and 2a
b
b
a
Time: O(n²). Space: O(1), excluding output. Manacher&#x27;s algorithm can achieve O(n) time.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return one longest palindromic substring.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate substrings and test each: O(n³). Manacher can achieve O(n) but is more involved.

**Chosen approach and correctness:** Every palindrome has either a character center or a gap center. Expand around both centers at each index and retain the longest interval.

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

static int expand(String s,int l,int r){while(l>=0&&r<s.length()&&s.charAt(l)==s.charAt(r)){l--;r++;}return r-l-1;}
static String longestPalindrome(String s){int start=0,best=0;for(int i=0;i<s.length();i++){int length=Math.max(expand(s,i,i),expand(s,i,i+1));if(length>best){best=length;start=i-(length-1)/2;}}return s.substring(start,start+best);}
public static void main(String[] args) {
System.out.println(longestPalindrome("cbbd"));
}
}
```

## Expected output

```text
bb
```

## Code explanation and dry run

Centers c,b,b,d give odd length1; gap between the two b characters expands to bb length2.

Every palindrome has either a character center or a gap center. Expand around both centers at each index and retain the longest interval.

## Time and space complexity

O(n²) worst-case time and O(1) auxiliary space excluding output.

## Edge cases and common mistakes

Empty input returns empty; ties return the first retained maximum. Java char comparisons are UTF-16 based.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
