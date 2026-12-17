---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-10-coin-change-lc-322",
  "slug": "18-10-coin-change-lc-322",
  "title": "18.10 Coin Change — LC 322",
  "order": 50,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Dynamic Programming",
  "difficulty": "intermediate",
  "authoredSourceId": "java-authored-completion-2026-12-18",
  "answerOrigin": "owner-requested original answer; original imported text preserved"
}
---
## 18.10 Coin Change — LC 322

Find the minimum number of coins required.

```java
public int coinChange(int[] coins, int amount) {

    int[] dp = new int[amount + 1];

    Arrays.fill(dp, amount + 1);

    dp[0] = 0;

    for (int coin : coins) {

        for (int i = coin; i <= amount; i++) {

            dp[i] = Math.min(

                dp[i],

                1 + dp[i - coin]
            );
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}
```

### Remaining knapsack problems

| Problem | Approach |
|---|---|
| LC 416 — Partition Equal Subset Sum | Subset sum with target `total / 2` |
| Unbounded Knapsack | Forward capacity iteration |
| LC 518 — Coin Change II | Count combinations with coin loop outside |
| LC 494 — Target Sum | Signed-state DP or subset-sum transformation |
| Rod Cutting | Unbounded knapsack maximizing revenue |


<!-- owner-authorized-completion:2026-12-18 -->

## Problem, input and constraints

With unlimited positive coin denominations, find the fewest coins totaling amount, or -1.

The executable example below defines concrete input and expected output. Inputs must satisfy the stated contract; validate separately when accepting untrusted console input. Standard node/fixture helpers are included so this is a standalone Java 17 program, not an isolated transition fragment.

## Brute force and better/optimal approach

**Baseline:** Recursively try all sequences; memoization removes repeated amount states.

**Chosen approach and correctness:** dp[sum] is the minimum number of coins for that sum; initialize unreachable values to amount+1. For each sum try each coin and extend a reachable smaller amount.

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

static int coinChange(int[] coins,int amount){if(amount<0)throw new IllegalArgumentException();for(int c:coins)if(c<=0)throw new IllegalArgumentException();int[] dp=new int[amount+1];Arrays.fill(dp,amount+1);dp[0]=0;for(int sum=1;sum<=amount;sum++)for(int coin:coins)if(coin<=sum)dp[sum]=Math.min(dp[sum],dp[sum-coin]+1);return dp[amount]>amount?-1:dp[amount];}
public static void main(String[] args) {
System.out.println(coinChange(new int[]{1,3,4},6));
}
}
```

## Expected output

```text
2
```

## Code explanation and dry run

dp0=0; dp1=1,dp2=2,dp3=1,dp4=1,dp5=2,dp6=min(dp5,dp3,dp2)+1=2.

dp[sum] is the minimum number of coins for that sum; initialize unreachable values to amount+1. For each sum try each coin and extend a reachable smaller amount.

## Time and space complexity

O(amount*number of denominations) time, O(amount) space.

## Edge cases and common mistakes

Greedy fails for coins1,3,4 and amount6: 4+1+1 uses3, while3+3 uses2. amount0 returns0.

## Independent practice and interview explanation

Re-implement the method without viewing the solution. State its invariant, walk through the fixture, then add tests for the specific boundaries above. Explain the baseline cost and why the chosen data structure improves it. A passing example is evidence of execution, not a proof covering every possible input.
