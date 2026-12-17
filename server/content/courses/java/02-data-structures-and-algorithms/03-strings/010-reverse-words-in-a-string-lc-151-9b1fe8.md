---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-reverse-words-in-a-string-lc-151-9b1fe8915e",
  "slug": "reverse-words-in-a-string-lc-151",
  "title": "Reverse Words in a String — LC 151",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 151,
  "sourceStartLine": 6286,
  "sourceEndLine": 6309,
  "sourceHeading": "Reverse Words in a String — LC 151",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 3.10 Reverse Words in a String — LC 151


```java
public String reverseWords(String s) {

    String[] words = s.trim().split("\\s+");

    StringBuilder ans = new StringBuilder();

    for (int i = words.length - 1; i >= 0; i--) {

        if (ans.length() > 0) {

            ans.append(" ");
        }

        ans.append(words[i]);
    }

    return ans.toString();
}
```

Input: &quot;  hello   Java world  &quot;

Output: &quot;world Java hello&quot;

Time: O(n) for the problem&#x27;s ordinary space-separated input. Auxiliary space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Reverse word order, removing leading/trailing spaces and collapsing separators to a single space.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Prepending each word to an immutable string can become O(n²) due to copying.

**Chosen approach and correctness:** Trim the text, split on one-or-more whitespace characters, and append words from the end. A StringBuilder avoids repeatedly copying the growing output.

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

static String reverseWords(String s) {
    s=s.trim(); if(s.isEmpty())return ""; String[] words=s.split("\\s+");
    StringBuilder out=new StringBuilder();
    for(int i=words.length-1;i>=0;i--){if(out.length()>0)out.append(' ');out.append(words[i]);}
    return out.toString();
}
public static void main(String[] args) {
System.out.println(reverseWords("  learn   Java now  "));
}
}
```

## Expected output

```text
now Java learn
```

## Code explanation and dry run

Tokens [learn,Java,now] -> append now -> now Java -> now Java learn.

Trim the text, split on one-or-more whitespace characters, and append words from the end. A StringBuilder avoids repeatedly copying the growing output.

## Time and space complexity

O(n) time and O(n) space including output.

## Edge cases and common mistakes

Test whitespace-only input and one word. This version treats tabs/newlines as separators as well as spaces.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
