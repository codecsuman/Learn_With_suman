# MODULE 18 — Dynamic Programming

## 18.1 Introduction

Dynamic Programming solves problems by storing solutions to smaller subproblems and reusing them.

### Two important properties

1. Overlapping subproblems
2. Optimal substructure

### DP learning process

1. Understand the recursive solution.
2. Identify the changing variables.
3. Define the DP state.
4. Write the recurrence.
5. Identify base cases.
6. Apply memoization.
7. Convert to tabulation.
8. Optimize space when possible.

---

# 18A — One-Dimensional DP

## 18.2 Memoization

Top-down recursion with stored answers.

```java
class Solution {

    public int fib(int n) {

        int[] dp = new int[n + 1];

        Arrays.fill(dp, -1);

        return solve(n, dp);
    }

    private int solve(int n, int[] dp) {

        if (n <= 1) {
            return n;
        }

        if (dp[n] != -1) {

            return dp[n];
        }

        dp[n] = solve(n - 1, dp)
              + solve(n - 2, dp);

        return dp[n];
    }
}
```

Time O(n), space O(n).

---

## 18.3 Tabulation

Build answers from smaller states.

```java
public int fib(int n) {

    if (n <= 1) return n;

    int[] dp = new int[n + 1];

    dp[0] = 0;
    dp[1] = 1;

    for (int i = 2; i <= n; i++) {

        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}
```

---

## 18.4 Space Optimization

Only the previous two Fibonacci values are required.

```java
public int fib(int n) {

    if (n <= 1) return n;

    int prev2 = 0;
    int prev1 = 1;

    for (int i = 2; i <= n; i++) {

        int current = prev1 + prev2;

        prev2 = prev1;

        prev1 = current;
    }

    return prev1;
}
```

### Comparison

| Approach | Time | Space |
|---|---|---|
| Recursion | O(2ⁿ) upper bound | O(n) |
| Memoization | O(n) | O(n) |
| Tabulation | O(n) | O(n) |
| Space optimized | O(n) | O(1) |

---

## 18.5 Climbing Stairs — LC 70

You can climb one or two steps at a time.

\[
dp[i]=dp[i-1]+dp[i-2]
\]

```java
public int climbStairs(int n) {

    int prev2 = 1;
    int prev1 = 1;

    for (int i = 2; i <= n; i++) {

        int current = prev1 + prev2;

        prev2 = prev1;

        prev1 = current;
    }

    return prev1;
}
```

---

## 18.6 House Robber — LC 198

At every house, decide whether to rob it or skip it.

\[
dp[i]=\max(dp[i-1],nums[i]+dp[i-2])
\]

```java
public int rob(int[] nums) {

    int prev2 = 0;

    int prev1 = 0;

    for (int money : nums) {

        int take = money + prev2;

        int skip = prev1;

        int current = Math.max(take, skip);

        prev2 = prev1;

        prev1 = current;
    }

    return prev1;
}
```

### Dry run

Input: `[2,7,9,3,1]`

| Money | Take | Skip | Best |
|---:|---:|---:|---:|
| 2 | 2 | 0 | 2 |
| 7 | 7 | 2 | 7 |
| 9 | 11 | 7 | 11 |
| 3 | 10 | 11 | 11 |
| 1 | 12 | 11 | 12 |

Output: `12`

### Remaining 1D DP

| Problem | State or transition |
|---|---|
| LC 509 — Fibonacci | Previous two Fibonacci values |
| Frog Jump | Minimum energy from earlier reachable stones |
| LC 213 — House Robber II | Maximum of excluding first or last house, handling one house separately |
| LC 91 — Decode Ways | Count valid one-digit and two-digit decodings |

---

# 18B — 2D and Grid Dynamic Programming

## 18.7 Unique Paths — LC 62

A robot can move right or down.

\[
dp[i][j]=dp[i-1][j]+dp[i][j-1]
\]

```java
public int uniquePaths(int m, int n) {

    int[][] dp = new int[m][n];

    for (int i = 0; i < m; i++) {

        for (int j = 0; j < n; j++) {

            if (i == 0 || j == 0) {

                dp[i][j] = 1;

            } else {

                dp[i][j] =
                    dp[i - 1][j] + dp[i][j - 1];
            }
        }
    }

    return dp[m - 1][n - 1];
}
```

Time O(mn), space O(mn).

### Grid DP problems

| Problem | Core transition |
|---|---|
| LC 63 — Unique Paths II | Set obstacle states to zero |
| LC 64 — Minimum Path Sum | Current cost + minimum of top and left |
| LC 120 — Triangle | Current value + minimum of two reachable children |
| LC 931 — Minimum Falling Path Sum | Minimum of above-left, above and above-right |
| LC 1463 — Cherry Pickup II | Track row and both robots' columns |

Cherry Pickup II typically uses:

```java
dp[row][col1][col2]
```

If both robots occupy the same cell, count its cherries once.

---

# 18C — Subsequence and Knapsack DP

## 18.8 Subset Sum

Determine whether a subset exists whose sum equals the target.

For non-negative elements:

```java
static boolean subsetSum(int[] nums, int target) {

    boolean[] dp = new boolean[target + 1];

    dp[0] = true;

    for (int num : nums) {

        for (int sum = target; sum >= num; sum--) {

            dp[sum] = dp[sum] || dp[sum - num];
        }
    }

    return dp[target];
}
```

Time O(n × target), space O(target).

The reverse loop ensures each element is used at most once.

---

## 18.9 0/1 Knapsack

Each item can be selected at most once.

```java
static int knapsack(
    int[] weights,
    int[] values,
    int capacity
) {

    int[] dp = new int[capacity + 1];

    for (int i = 0; i < weights.length; i++) {

        for (int w = capacity; w >= weights[i]; w--) {

            dp[w] = Math.max(

                dp[w],

                values[i] + dp[w - weights[i]]
            );
        }
    }

    return dp[capacity];
}
```

### 0/1 versus Unbounded Knapsack

| Feature | 0/1 | Unbounded |
|---|---|---|
| Item reuse | Once | Unlimited |
| Capacity loop | Backward | Forward |
| Typical problem | Select items | Coin change |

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

---

# 18D — String Dynamic Programming

## 18.11 Longest Common Subsequence — LC 1143

Find the longest sequence appearing in both strings in the same relative order.

```text
text1 = "abcde"
text2 = "ace"

Output = 3
```

### Java solution

```java
public int longestCommonSubsequence(
    String text1, String text2
) {

    int m = text1.length();

    int n = text2.length();

    int[][] dp = new int[m + 1][n + 1];

    for (int i = 1; i <= m; i++) {

        for (int j = 1; j <= n; j++) {

            if (text1.charAt(i - 1)
                    == text2.charAt(j - 1)) {

                dp[i][j] = 1 + dp[i - 1][j - 1];

            } else {

                dp[i][j] = Math.max(

                    dp[i - 1][j],

                    dp[i][j - 1]
                );
            }
        }
    }

    return dp[m][n];
}
```

Time O(mn), space O(mn).

### String DP problems

| Problem | Main concept |
|---|---|
| Longest Common Substring | Reset matching length to zero on mismatch |
| LC 516 — Longest Palindromic Subsequence | Interval DP or LCS with reversed string |
| LC 72 — Edit Distance | Insert, delete and replace |
| LC 115 — Distinct Subsequences | Count matching and skipping possibilities |
| LC 44 — Wildcard Matching | Handle `?` and `*` transitions |
| LC 1092 — Shortest Common Supersequence | Reconstruct merged string using LCS |

---

# 18E — Advanced Dynamic Programming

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
