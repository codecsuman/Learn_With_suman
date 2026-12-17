---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-subarray-sum-equals-k-lc-560-e89e63d8aa",
  "slug": "subarray-sum-equals-k-lc-560",
  "title": "Subarray Sum Equals K — LC 560",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 560,
  "sourceStartLine": 8187,
  "sourceEndLine": 8212,
  "sourceHeading": "Subarray Sum Equals K — LC 560",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 6.10 Subarray Sum Equals K — LC 560

Already covered in Module 2.


### The essential pattern is:


```java
map.put(0, 1);

for (int num : nums) {

    sum += num;

    count += map.getOrDefault(sum - k, 0);

    map.put(sum, map.getOrDefault(sum, 0) + 1);
}
```

Important interview questions
Why insert (0,1)?

To count subarrays starting at index 0.

Why do we store frequencies rather than one index?

The same prefix sum can occur multiple times, and each occurrence may produce a valid subarray.

Why not ordinary sliding window?

Negative numbers can make the sum increase or decrease unpredictably as the window changes.


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Count nonempty contiguous subarrays whose sum is k; values may be negative.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Enumerate every start/end with incremental sums: O(n²) time.

**Chosen approach and correctness:** At prefix sum p, every earlier prefix p-k starts one qualifying subarray. Store frequencies rather than presence because equal prefixes may occur at different positions.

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

static int subarraySum(int[] a,int k) {
    Map<Long,Integer> counts=new HashMap<>(); counts.put(0L,1);
    long prefix=0; int answer=0;
    for(int x:a){prefix+=x;answer+=counts.getOrDefault(prefix-k,0);counts.merge(prefix,1,Integer::sum);}
    return answer;
}
public static void main(String[] args) {
System.out.println(subarraySum(new int[]{1,-1,1},1));
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

Initial {0:1}. Prefix1 finds0 once -> answer1. Prefix0 finds-1 zero times. Prefix1 finds0 twice -> answer3.

At prefix sum p, every earlier prefix p-k starts one qualifying subarray. Store frequencies rather than presence because equal prefixes may occur at different positions.

## Time and space complexity

Expected O(n) time and O(n) space.

## Edge cases and common mistakes

Insert after counting to avoid an empty subarray. Sliding window is not valid for arbitrary signed values. Use long answer if the count can exceed int.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
