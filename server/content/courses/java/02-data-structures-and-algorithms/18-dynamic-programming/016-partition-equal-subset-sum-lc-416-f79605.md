---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-partition-equal-subset-sum-lc-416-f796059e83",
  "slug": "partition-equal-subset-sum-lc-416",
  "title": "Partition Equal Subset Sum — LC 416",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Subsequence and Knapsack DP",
  "leetcode": 416,
  "sourceStartLine": 15328,
  "sourceEndLine": 15338,
  "sourceHeading": "Partition Equal Subset Sum — LC 416"
}
---
### 18.15 Partition Equal Subset Sum — LC 416

For an equal partition, the total must be even and a subset must sum to half the total.

```java
public boolean canPartition(int[] nums) {

    int sum = Arrays.stream(nums).sum();

    if (sum % 2 != 0) return false;

    return subsetSum(nums, sum / 2);
}
```

Reuse the Subset Sum method.
