---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-8-group-anagrams-lc-49",
  "slug": "6-8-group-anagrams-lc-49",
  "title": "6.8 Group Anagrams — LC 49",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "intermediate",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 6.8 Group Anagrams — LC 49

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/group-anagrams/)

### Problem statement

Group strings containing the same characters with the same frequencies.

```text
Input: ["eat","tea","tan","ate","nat","bat"]

Output:
[
  ["eat","tea","ate"],
  ["tan","nat"],
  ["bat"]
]
```

### Approach

Anagrams produce identical strings after sorting their characters.

| Word | Sorted key |
|---|---|
| eat | aet |
| tea | aet |
| ate | aet |
| tan | ant |
| nat | ant |
| bat | abt |

### Java solution

```java
import java.util.*;

class Solution {

    public List<List<String>> groupAnagrams(
            String[] strs) {

        Map<String, List<String>> map = new HashMap<>();

        for (String word : strs) {

            // Convert string into characters
            char[] chars = word.toCharArray();

            // Generate a common key
            Arrays.sort(chars);

            String key = new String(chars);

            // Create a group if it does not exist
            map.putIfAbsent(key, new ArrayList<>());

            // Add original word to its group
            map.get(key).add(word);
        }

        return new ArrayList<>(map.values());
    }
}
```

### Complexity

For `n` strings of maximum length `k`,

- Time — O(n × k log k)
- Space — O(n × k)

### Further optimization

For lowercase English letters, use a frequency array of size `26` and generate an unambiguous frequency key.

This reduces expected time complexity to O(n × k) for non-empty strings.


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
