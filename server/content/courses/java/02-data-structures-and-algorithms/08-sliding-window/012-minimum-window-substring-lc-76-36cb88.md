---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-minimum-window-substring-lc-76-36cb88999f",
  "slug": "minimum-window-substring-lc-76",
  "title": "Minimum Window Substring — LC 76",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 76,
  "sourceStartLine": 9427,
  "sourceEndLine": 9507,
  "sourceHeading": "Minimum Window Substring — LC 76",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 8.12 Minimum Window Substring — LC 76

Hard — Frequency Map + Sliding Window
Find the smallest substring of s containing every required character in t, including repeated characters.
Approach

### 1. Count the required frequencies.


### 2. Expand the right pointer.


### 3. Track how many required characters are satisfied.


### 4. When all requirements are satisfied, shrink from the left.


### 5. Record the smallest valid window.


```java
public String minWindow(String s, String t) {

    if (t.isEmpty() || t.length() > s.length()) {

        return "";
    }

    // Covers all Java char values
    int[] need = new int[65536];

    for (int i = 0; i < t.length(); i++) {

        need[t.charAt(i)]++;
    }

    int required = t.length();

    int left = 0;
    int start = 0;

    int minLen = Integer.MAX_VALUE;

    for (int right = 0; right < s.length(); right++) {

        char ch = s.charAt(right);

        // Character contributes to the requirement
        if (need[ch] > 0) {

            required--;
        }

        need[ch]--;

        while (required == 0) {

            int len = right - left + 1;

            if (len < minLen) {

                minLen = len;

                start = left;
            }

            char removed = s.charAt(left++);

            need[removed]++;

            // Removing it creates a missing requirement
            if (need[removed] > 0) {

                required++;
            }
        }
    }

    return minLen == Integer.MAX_VALUE
        ? ""
        : s.substring(start, start + minLen);
}
```

A frequency array of size 128 is sufficient for LC 76&#x27;s English-letter input constraints. The wider array above works with arbitrary Java char code units.

### Example

s = &quot;ADOBECODEBANC&quot;
t = &quot;ABC&quot;

| Valid window | Length |
| --- | --- |
| ADOBEC | 6 |
| CODEBA | 6 |
| BANC | 4 |

Answer: &quot;BANC&quot;.

Time: O(n+m+alphabet size). Space: O(alphabet size).


<!-- owner-authorized-completion:2026-12-18 -->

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
