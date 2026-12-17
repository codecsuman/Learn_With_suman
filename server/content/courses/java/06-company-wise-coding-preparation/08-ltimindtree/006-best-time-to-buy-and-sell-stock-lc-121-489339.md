---
{
  "schemaVersion": 1,
  "id": "java-company-wise-coding-preparation-ltimindtree-best-time-to-buy-and-sell-stock-lc-121-489339b351",
  "slug": "best-time-to-buy-and-sell-stock-lc-121",
  "title": "Best Time to Buy and Sell Stock — LC 121.",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "Placement"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Representative practice",
  "leetcode": 121,
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---


<!-- owner-authorized-completion:2026-12-18 -->

Representative placement practice, not an authenticated past company question. The company grouping comes from the supplied outline; the implementation below is newly authored.

## Problem, input and constraints

Maximize profit from one buy followed by one sell; return zero if no profitable trade exists.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Compare every earlier buy with every later sell: O(n²).

**Chosen approach and correctness:** Maintain the lowest price seen before today and the best profit. For each price, either sell against that minimum or retain the previous answer, then update the minimum.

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

static int maxProfit(int[] prices){if(prices.length==0)return 0;int min=prices[0],best=0;for(int p:prices){best=Math.max(best,p-min);min=Math.min(min,p);}return best;}
public static void main(String[] args) {
System.out.println(maxProfit(new int[]{7,2,5,1,6}));
}
}
```

## Expected output

```text
5
```

## Code explanation and dry run

min7,best0 -> min2,best0 -> best3 -> min1 -> best5.

Maintain the lowest price seen before today and the best profit. For each price, either sell against that minimum or retain the previous answer, then update the minimum.

## Time and space complexity

O(n) time, O(1) space.

## Edge cases and common mistakes

Decreasing prices return0, and buying after selling is forbidden. Prices and differences must fit int.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
