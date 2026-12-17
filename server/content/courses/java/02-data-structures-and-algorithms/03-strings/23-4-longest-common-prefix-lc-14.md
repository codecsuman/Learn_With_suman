---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-strings-4-longest-common-prefix-lc-14",
  "slug": "4-longest-common-prefix-lc-14",
  "title": "4. Longest Common Prefix — LC 14",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Strings",
  "difficulty": "beginner",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 4. Longest Common Prefix — LC 14

[Practice on LeetCode](https://leetcode.com/problems/longest-common-prefix/)

```text
Input: ["flower","flow","flight"]
Output: "fl"
```

### Approach — Vertical scanning

Compare characters at the same position across all strings.

```java
public String longestCommonPrefix(String[] strs) {

    if (strs.length == 0) {
        return "";
    }

    for (int i = 0; i < strs[0].length(); i++) {

        char current = strs[0].charAt(i);

        for (int j = 1; j < strs.length; j++) {

            if (i >= strs[j].length() ||
                strs[j].charAt(i) != current) {

                return strs[0].substring(0, i);
            }
        }
    }

    return strs[0];
}
```

**Time:** O(S), where S is the total input length.

**Auxiliary space:** O(1), excluding the returned string.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the common prefix shared by all strings.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate candidate prefixes and check every string; repeated prefix construction adds unnecessary copying.

**Chosen approach and correctness:** Use the first string as a candidate. For every later string shorten the shared length at its first mismatch. The prefix length never increases.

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

static String longestCommonPrefix(String[] words){if(words.length==0)return "";int length=words[0].length();for(int i=1;i<words.length;i++){int j=0;while(j<length && j<words[i].length() && words[0].charAt(j)==words[i].charAt(j))j++;length=j;}return words[0].substring(0,length);}
public static void main(String[] args) {
System.out.println(longestCommonPrefix(new String[]{"flower","flow","flight"}));
}
}
```

## Expected output

```text
fl
```

## Code explanation and dry run

flower candidate6; compare flow -> length4; compare flight -> length2; return fl.

Use the first string as a candidate. For every later string shorten the shared length at its first mismatch. The prefix length never increases.

## Time and space complexity

O(total characters inspected) time and O(1) auxiliary space excluding returned substring.

## Edge cases and common mistakes

Test no words, one word and an empty member. Inputs are non-null strings.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
