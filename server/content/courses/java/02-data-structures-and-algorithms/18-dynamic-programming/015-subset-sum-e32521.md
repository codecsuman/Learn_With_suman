---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-subset-sum-e32521097f",
  "slug": "subset-sum",
  "title": "Subset Sum",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Subsequence and Knapsack DP",
  "sourceStartLine": 15305,
  "sourceEndLine": 15327,
  "sourceHeading": "Subset Sum"
}
---
### 18.14 Subset Sum

Determine whether some subset adds up to a target, assuming nonnegative numbers.

```java
static boolean subsetSum(int[] nums, int target) {

    boolean[] dp = new boolean[target + 1];

    dp[0] = true;

    for (int num : nums) {

        for (int s = target; s >= num; s--) {

            dp[s] = dp[s] || dp[s-num];
        }
    }

    return dp[target];
}
```

Descending iteration prevents reusing an element during the same iteration.

Time: O(n × target). Space: O(target).

This is pseudo-polynomial because the runtime depends on the numeric target value.
