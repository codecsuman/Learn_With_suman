---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-18-8-subset-sum",
  "slug": "18-8-subset-sum",
  "title": "18.8 Subset Sum",
  "order": 48,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Dynamic Programming",
  "difficulty": "intermediate"
}
---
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
