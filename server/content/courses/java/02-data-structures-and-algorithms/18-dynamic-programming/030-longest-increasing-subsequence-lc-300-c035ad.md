---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-longest-increasing-subsequence-lc-300-c035ad37a0",
  "slug": "longest-increasing-subsequence-lc-300",
  "title": "Longest Increasing Subsequence — LC 300",
  "order": 30,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "leetcode": 300,
  "sourceStartLine": 15671,
  "sourceEndLine": 15715,
  "sourceHeading": "Longest Increasing Subsequence — LC 300",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
### 18.29 Longest Increasing Subsequence — LC 300

Standard O(n²) recurrence

```java
Arrays.fill(dp, 1);

for (int i = 0; i < nums.length; i++) {

    for (int j = 0; j < i; j++) {

        if (nums[j] < nums[i]) {

            dp[i] = Math.max(dp[i], dp[j] + 1);
        }
    }
}
```

Optimized O(n log n) approach
Maintain the smallest known ending value for each increasing subsequence length.

```java
public int lengthOfLIS(int[] nums) {

    int[] tails = new int[nums.length];

    int size = 0;

    for (int x : nums) {

        int l = 0, r = size;

        while (l < r) {

            int mid = l + (r-l)/2;

            if (tails[mid] < x) l = mid+1;

            else r = mid;
        }

        tails[l] = x;

        if (l == size) size++;
    }

    return size;
}
```

The tails array does not necessarily represent an actual subsequence.

Time: O(n log n). Space: O(n).


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

Return the length of the longest strictly increasing subsequence.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** DP over all earlier smaller values takes O(n²) time and O(n) space.

**Chosen approach and correctness:** tails[len-1] is the smallest possible final value of an increasing subsequence of length len. Lower-bound replacement keeps future extension easiest; appending extends the longest known length.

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

static int lengthOfLIS(int[] a){int[] tails=new int[a.length];int size=0;for(int x:a){int low=0,high=size;while(low<high){int mid=(low+high)/2;if(tails[mid]<x)low=mid+1;else high=mid;}tails[low]=x;if(low==size)size++;}return size;}
public static void main(String[] args) {
System.out.println(lengthOfLIS(new int[]{3,1,2,5,4}));
}
}
```

## Expected output

```text
3
```

## Code explanation and dry run

tails: [3] -> [1] -> [1,2] -> [1,2,5] -> [1,2,4]; size3.

tails[len-1] is the smallest possible final value of an increasing subsequence of length len. Lower-bound replacement keeps future extension easiest; appending extends the longest known length.

## Time and space complexity

O(n log n) time and O(n) space.

## Edge cases and common mistakes

Equal values replace an existing tail rather than extending. tails itself is not necessarily an actual subsequence of the input.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
