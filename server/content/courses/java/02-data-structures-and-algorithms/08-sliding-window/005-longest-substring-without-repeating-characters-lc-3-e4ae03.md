---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-longest-substring-without-repeating-character-e4ae03b4ed",
  "slug": "longest-substring-without-repeating-characters-lc-3",
  "title": "Longest Substring Without Repeating Characters — LC 3",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 3,
  "sourceStartLine": 9117,
  "sourceEndLine": 9159,
  "sourceHeading": "Longest Substring Without Repeating Characters — LC 3",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 8.5 Longest Substring Without Repeating Characters — LC 3

Very important
Find the length of the longest substring containing no repeated characters.

```java
public int lengthOfLongestSubstring(String s) {

    Map<Character, Integer> map = new HashMap<>();

    int left = 0;
    int max = 0;

    for (int right = 0; right < s.length(); right++) {

        char ch = s.charAt(right);

        if (map.containsKey(ch)) {

            // Never move left pointer backward
            left = Math.max(left, map.get(ch) + 1);
        }

        map.put(ch, right);

        max = Math.max(max, right - left + 1);
    }

    return max;
}
```


### Dry run

Input: &quot;abcabcbb&quot;.

| Right character | Left index | Current window | Maximum |
| --- | --- | --- | --- |
| a | 0 | abc&#x27;s first character: a | 1 |
| b | 0 | ab | 2 |
| c | 0 | abc | 3 |
| a | 1 | bca | 3 |
| b | 2 | cab | 3 |
| c | 3 | abc | 3 |
| b | 5 | cb | 3 |
| b | 7 | b | 3 |

Answer: 3.
Why use Math.max()?
For &quot;abba&quot;, the previously seen a is outside the current window when the last a is processed. Without Math.max(), the left pointer could incorrectly move backward.

Time: O(n) average. Space: O(min(n, alphabet size)).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the longest substring containing no repeated characters. This implementation indexes Java UTF-16 char values.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** For each start extend until a duplicate: O(n²) worst-case.

**Chosen approach and correctness:** Use a variable sliding window. last records the latest index of each character; left only moves forward. After moving left past a duplicate, the current window is unique again.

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

static int lengthOfLongestSubstring(String s) {
    Map<Character,Integer> last=new HashMap<>(); int left=0,best=0;
    for(int right=0;right<s.length();right++) {
        char c=s.charAt(right);
        left=Math.max(left,last.getOrDefault(c,-1)+1);
        last.put(c,right); best=Math.max(best,right-left+1);
    }
    return best;
}
public static void main(String[] args) {
System.out.println(lengthOfLongestSubstring("abba"));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

a: [0,0] length1; b: [0,1] length2; second b moves left to2; final a keeps left2, length2.

Use a variable sliding window. last records the latest index of each character; left only moves forward. After moving left past a duplicate, the current window is unique again.

## Time and space complexity

Expected O(n) time, O(min(n, character alphabet)) space.

## Edge cases and common mistakes

Empty string returns zero. Math.max prevents left moving backward. Unicode code-point requirements need a codePoints-based variant.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
