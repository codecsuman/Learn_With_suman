---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-word-ladder-lc-127-854c2ec3eb",
  "slug": "word-ladder-lc-127",
  "title": "Word Ladder — LC 127",
  "order": 25,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 127,
  "sourceStartLine": 14779,
  "sourceEndLine": 14836,
  "sourceHeading": "Word Ladder — LC 127",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 17.23 Word Ladder — LC 127

Use BFS over an implicit graph of words.

Two words are neighbors when exactly one character differs.
public int ladderLength(String beginWord, String endWord,

```java
                        List<String> wordList) {

    if (beginWord.equals(endWord)) return 1;

    Set<String> dict = new HashSet<>(wordList);

    if (!dict.contains(endWord)) return 0;

    Queue<String> q = new ArrayDeque<>();

    q.offer(beginWord);
    dict.remove(beginWord);

    int level = 1;

    while (!q.isEmpty()) {

        int size = q.size();

        while (size-- > 0) {

            String word = q.poll();

            if (word.equals(endWord)) return level;

            char[] chars = word.toCharArray();

            for (int i = 0; i < chars.length; i++) {

                char old = chars[i];

                for (char c = 'a'; c <= 'z'; c++) {

                    chars[i] = c;

                    String next = new String(chars);

                    if (dict.remove(next)) {

                        q.offer(next);
                    }
                }

                chars[i] = old;
            }
        }

        level++;
    }

    return 0;
}
```

For n words of length L, the implementation takes O(n × 26 × L²) expected time, including string construction and hashing.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Find the number of words in the shortest one-letter transformation from beginWord to endWord using dictionary words.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Build all pairwise one-letter edges: O(N²L), then BFS.

**Chosen approach and correctness:** All transformations cost one edge, so BFS discovers the shortest path. Remove a word when enqueuing to avoid repeats. End must be in the supplied dictionary.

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

static int ladderLength(String begin,String end,List<String> words){Set<String> remaining=new HashSet<>(words);if(!remaining.contains(end))return 0;Deque<String> q=new ArrayDeque<>();q.add(begin);remaining.remove(begin);int length=1;while(!q.isEmpty()){for(int count=q.size();count>0;count--){String word=q.remove();if(word.equals(end))return length;char[] chars=word.toCharArray();for(int i=0;i<chars.length;i++){char original=chars[i];for(char c='a';c<='z';c++){chars[i]=c;String next=new String(chars);if(remaining.remove(next))q.add(next);}chars[i]=original;}}length++;}return 0;}
public static void main(String[] args) {
System.out.println(ladderLength("hit","cog",Arrays.asList("hot","dot","dog","lot","log","cog")));
}
}
```

## Expected output

```text
5
```

## Code explanation and dry run

Levels: hit(1), hot(2), dot/lot(3), dog/log(4), cog(5).

All transformations cost one edge, so BFS discovers the shortest path. Remove a word when enqueuing to avoid repeats. End must be in the supplied dictionary.

## Time and space complexity

O(N*26*L²) time including candidate string construction, O(NL) string/queue storage.

## Edge cases and common mistakes

Strings are lowercase with equal lengths. Missing end or unreachable end returns0. Restore each changed character before moving position.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
