---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-oracle-implement-an-lru-cache-lc-146-e1628dbf3c",
  "slug": "implement-an-lru-cache-lc-146",
  "title": "Implement an LRU cache — LC 146.",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 146,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Design a fixed-capacity cache with get and put in O(1) expected time; evict the least recently used key.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Store usage timestamps and scan all keys on eviction: O(capacity) per eviction.

**Chosen approach and correctness:** LinkedHashMap with accessOrder=true maintains least-to-most-recent order. Override removeEldestEntry to evict after insertion exceeds capacity. get also changes recency; updating an existing key refreshes it.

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

static class LRUCache {
    private final LinkedHashMap<Integer,Integer> map;
    LRUCache(int capacity){if(capacity<0)throw new IllegalArgumentException();map=new LinkedHashMap<>(16,0.75f,true){protected boolean removeEldestEntry(Map.Entry<Integer,Integer> e){return size()>capacity;}};}
    public int get(int key){return map.getOrDefault(key,-1);}
    public void put(int key,int value){map.put(key,value);}
}
public static void main(String[] args) {
LRUCache c=new LRUCache(2);c.put(1,10);c.put(2,20);System.out.println(c.get(1));c.put(3,30);System.out.println(c.get(2));
}
}
```

## Expected output

```text
10
-1
```

## Code explanation and dry run

Order after puts: [1,2]. get1 -> [2,1]. put3 -> [2,1,3], evict2 -> [1,3].

LinkedHashMap with accessOrder=true maintains least-to-most-recent order. Override removeEldestEntry to evict after insertion exceeds capacity. get also changes recency; updating an existing key refreshes it.

## Time and space complexity

Expected O(1) get/put and O(capacity) space.

## Edge cases and common mistakes

Capacity zero stores nothing. This cache is not thread-safe. In an interview prohibiting LinkedHashMap, use a hash map of nodes plus a doubly linked list.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
