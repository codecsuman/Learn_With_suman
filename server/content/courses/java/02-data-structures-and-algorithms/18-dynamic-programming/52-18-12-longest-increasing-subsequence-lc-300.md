---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-12-longest-increasing-subsequence-lc-300",
  "slug": "18-12-longest-increasing-subsequence-lc-300",
  "title": "18.12 Longest Increasing Subsequence — LC 300",
  "order": 52,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Dynamic Programming",
  "difficulty": "advanced",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 18.12 Longest Increasing Subsequence — LC 300

### Standard DP solution

```java
public int lengthOfLIS(int[] nums) {

    int n = nums.length;

    if (n == 0) return 0;

    int[] dp = new int[n];

    Arrays.fill(dp, 1);

    int answer = 1;

    for (int i = 0; i < n; i++) {

        for (int j = 0; j < i; j++) {

            if (nums[j] < nums[i]) {

                dp[i] = Math.max(
                    dp[i],
                    dp[j] + 1
                );
            }
        }

        answer = Math.max(answer, dp[i]);
    }

    return answer;
}
```

Time O(n²), space O(n).

Also learn the O(n log n) approach using binary search and a tails array.

### Advanced DP problems

| Problem | State or technique |
|---|---|
| LC 673 — Number of LIS | Track lengths and counts |
| LC 368 — Largest Divisible Subset | Sort, DP and parent reconstruction |
| Stock Buy and Sell | Day, holding state, transactions and restrictions |
| Matrix Chain Multiplication | Interval DP over possible split positions |
| LC 312 — Burst Balloons | Choose the last balloon burst in an interval |
| LC 132 — Palindrome Partitioning II | Palindrome preprocessing and minimum cuts |
| LC 887 — Egg Dropping | Track floors testable with eggs and moves |
| Bitmask DP | Represent chosen elements using bits |

### Stock Buy and Sell series

| LeetCode | Problem |
|---|---|
| LC 121 | One transaction |
| LC 122 | Unlimited transactions |
| LC 123 | At most two transactions |
| LC 188 | At most k transactions |
| LC 309 | Cooldown |
| LC 714 | Transaction fee |

### DP pattern recognition

| Question asks for | Possible DP operation |
|---|---|
| Number of ways | Addition |
| Minimum cost | Minimum |
| Maximum profit | Maximum |
| Whether possible | Boolean OR |
| Longest sequence | Maximum length |
| Partitioning | Interval or prefix DP |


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
