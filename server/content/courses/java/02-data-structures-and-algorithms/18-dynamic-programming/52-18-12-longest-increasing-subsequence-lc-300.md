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
  "difficulty": "advanced"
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
