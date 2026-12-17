---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-zoho-string-compression-lc-443-31324afca7",
  "slug": "string-compression-lc-443",
  "title": "String Compression — LC 443.",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 443,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Compress consecutive character runs in place and return the used length.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Build a separate compressed string then copy back: O(n) storage.

**Chosen approach and correctness:** read identifies the next run; end finds its boundary; write stores the run character and decimal count only when count>1. The compressed prefix never overtakes unread input.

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

static int compress(char[] a){int read=0,write=0;while(read<a.length){int end=read;while(end<a.length && a[end]==a[read])end++;a[write++]=a[read];int count=end-read;if(count>1)for(char digit:Integer.toString(count).toCharArray())a[write++]=digit;read=end;}return write;}
public static void main(String[] args) {
char[] a="aaabbc".toCharArray();int n=compress(a);System.out.println(new String(a,0,n));
}
}
```

## Expected output

```text
a3b2c
```

## Code explanation and dry run

aaa -> a3; bb -> b2; c -> c. write finishes5 and prefix is a3b2c.

read identifies the next run; end finds its boundary; write stores the run character and decimal count only when count>1. The compressed prefix never overtakes unread input.

## Time and space complexity

O(n) time and O(log n) transient digits, bounded for Java array lengths.

## Edge cases and common mistakes

Test a count >=10 and single characters. Only the first returned-length characters are meaningful.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
