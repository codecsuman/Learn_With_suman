---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-insert-search-and-delete-operations-e07569592d",
  "slug": "insert-search-and-delete-operations",
  "title": "Insert, search and delete operations",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Implement insert, exact search, prefix search and deletion for lowercase English words.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** A HashSet supports whole-word search but prefix search scans all words. A trie shares prefixes and makes prefix traversal proportional to prefix length.

**Chosen approach and correctness:** Each edge represents one letter; terminal distinguishes a complete word from a prefix. Delete only clears the requested word and prunes a child when it is nonterminal and has no children, preserving longer words that share its prefix. Duplicate insertion has set semantics.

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

static class Trie {
    static class TrieNode {TrieNode[] next=new TrieNode[26];boolean terminal;}
    final TrieNode root=new TrieNode();
    void validate(String s){Objects.requireNonNull(s);for(char c:s.toCharArray())if(c<'a'||c>'z')throw new IllegalArgumentException("Use a-z");}
    void insert(String word){validate(word);TrieNode p=root;for(char c:word.toCharArray()){int i=c-'a';if(p.next[i]==null)p.next[i]=new TrieNode();p=p.next[i];}p.terminal=true;}
    TrieNode find(String word){validate(word);TrieNode p=root;for(char c:word.toCharArray()){p=p.next[c-'a'];if(p==null)return null;}return p;}
    boolean search(String word){TrieNode p=find(word);return p!=null&&p.terminal;}
    boolean startsWith(String prefix){return find(prefix)!=null;}
    boolean delete(String word){validate(word);if(!search(word))return false;prune(root,word,0);return true;}
    boolean prune(TrieNode p,String word,int i){if(i==word.length())p.terminal=false;else{int edge=word.charAt(i)-'a';if(prune(p.next[edge],word,i+1))p.next[edge]=null;}if(p.terminal)return false;for(TrieNode child:p.next)if(child!=null)return false;return true;}
}
public static void main(String[] args) {
Trie t=new Trie();t.insert("app");t.insert("apple");System.out.println(t.search("app"));System.out.println(t.delete("app"));System.out.println(t.search("app"));System.out.println(t.search("apple"));System.out.println(t.startsWith("app"));System.out.println(t.delete("absent"));
}
}
```

## Expected output

```text
true
true
false
true
true
false
```

## Code explanation and dry run

Insert app: mark p terminal. Insert apple: extend l,e. Delete app clears its terminal but retains p because child l exists. apple remains searchable; app remains a prefix but not a word.

Each edge represents one letter; terminal distinguishes a complete word from a prefix. Delete only clears the requested word and prunes a child when it is nonterminal and has no children, preserving longer words that share its prefix. Duplicate insertion has set semantics.

## Time and space complexity

O(L) insert/search/prefix/delete time for word length L and fixed alphabet26. Delete uses O(L) recursive stack; nodes take O(total distinct prefix characters*26) reference slots.

## Edge cases and common mistakes

Empty string is supported via the root terminal flag. Deleting a missing word returns false. Deleting a prefix must not remove descendants. Very long words need iterative deletion to avoid recursion overflow.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
