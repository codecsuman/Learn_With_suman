---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-first-unique-character-in-a-string-lc-387-1e07c7871e",
  "slug": "first-unique-character-in-a-string-lc-387",
  "title": "First Unique Character in a String — LC 387",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 387,
  "sourceStartLine": 6187,
  "sourceEndLine": 6209,
  "sourceHeading": "First Unique Character in a String — LC 387",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 3.7 First Unique Character in a String — LC 387


```java
public int firstUniqChar(String s) {

    int[] count = new int[26];

    for (char ch : s.toCharArray()) {

        count[ch - 'a']++;
    }

    for (int i = 0; i < s.length(); i++) {

        if (count[s.charAt(i) - 'a'] == 1) {

            return i;
        }
    }

    return -1;
}
```

For &quot;leetcode&quot;, output is 0.

Time: O(n). The frequency array uses O(1) space, although toCharArray() creates an O(n) temporary array. A charAt() loop avoids that allocation.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the first index whose lowercase English character occurs once, or -1.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Count each character by rescanning the string: O(n²) time.

**Chosen approach and correctness:** Count all characters, then scan in original order. The first count-one character is necessarily the earliest unique position.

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

static int firstUniqChar(String s) {
    int[] count=new int[26]; for(char c:s.toCharArray())count[c-'a']++;
    for(int i=0;i<s.length();i++)if(count[s.charAt(i)-'a']==1)return i; return -1;
}
public static void main(String[] args) {
System.out.println(firstUniqChar("aabbcde"));
}
}
```

## Expected output

```text
4
```

## Code explanation and dry run

Counts: a2,b2,c1,d1,e1. Indices0..3 are repeated; index4 is c, so return4.

Count all characters, then scan in original order. The first count-one character is necessarily the earliest unique position.

## Time and space complexity

O(n) time and O(1) space for the fixed alphabet.

## Edge cases and common mistakes

Test no unique letters and the empty string. A set alone cannot distinguish once from repeated.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
