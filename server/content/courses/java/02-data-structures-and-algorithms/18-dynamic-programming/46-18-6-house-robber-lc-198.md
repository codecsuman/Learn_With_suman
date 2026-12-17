---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-6-house-robber-lc-198",
  "slug": "18-6-house-robber-lc-198",
  "title": "18.6 House Robber — LC 198",
  "order": 46,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Dynamic Programming",
  "difficulty": "beginner"
}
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
