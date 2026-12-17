---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-group-anagrams-lc-49-56bde8db63",
  "slug": "group-anagrams-lc-49",
  "title": "Group Anagrams — LC 49",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 49,
  "sourceStartLine": 8047,
  "sourceEndLine": 8074,
  "sourceHeading": "Group Anagrams — LC 49",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 6.7 Group Anagrams — LC 49

The sorted-key approach was explained in Module 3.
Frequency-key approach

```java
public List<List<String>> groupAnagrams(String[] strs) {

    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {

        int[] count = new int[26];

        for (int i = 0; i < word.length(); i++) {

            count[word.charAt(i) - 'a']++;
        }

        String key = Arrays.toString(count);

        map.computeIfAbsent(
            key, k -> new ArrayList<>()
        ).add(word);
    }

    return new ArrayList<>(map.values());
}
```

Time: Expected O(total characters + number of words) for a fixed alphabet and fixed-width counts.

Auxiliary space: O(number of words) plus stored keys and group structures.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Group lowercase English strings that are anagrams.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Compare each word against representatives by frequency: potentially quadratic in number of words.

**Chosen approach and correctness:** The sorted letters of a word are a canonical key shared by exactly its anagrams. Use insertion-ordered groups for deterministic fixture output; group ordering is not required by LC.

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

static List<List<String>> groupAnagrams(String[] words) {
    Map<String,List<String>> groups=new LinkedHashMap<>();
    for(String word:words){char[] key=word.toCharArray();Arrays.sort(key);groups.computeIfAbsent(new String(key),x->new ArrayList<>()).add(word);}
    return new ArrayList<>(groups.values());
}
public static void main(String[] args) {
System.out.println(groupAnagrams(new String[]{"eat","tea","bat"}));
}
}
```

## Expected output

```text
[[eat, tea], [bat]]
```

## Code explanation and dry run

eat -> aet creates group; tea -> aet appends; bat -> abt creates second group.

The sorted letters of a word are a canonical key shared by exactly its anagrams. Use insertion-ordered groups for deterministic fixture output; group ordering is not required by LC.

## Time and space complexity

O(n*k log k) time for n words of maximum length k; O(nk) stored keys/references plus output.

## Edge cases and common mistakes

Empty strings share the empty key. Duplicates remain duplicate elements in the same group.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
