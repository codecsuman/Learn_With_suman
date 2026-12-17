---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-house-robber-ii-lc-213-635942cd2f",
  "slug": "house-robber-ii-lc-213",
  "title": "House Robber II — LC 213",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "1D Dynamic Programming",
  "leetcode": 213,
  "sourceStartLine": 15070,
  "sourceEndLine": 15098,
  "sourceHeading": "House Robber II — LC 213"
}
---
### 18.6 House Robber II — LC 213

The houses form a circle, so the first and last houses cannot both be robbed.


### Solve two linear cases:


```java
public int rob(int[] nums) {

    if (nums.length == 1) return nums[0];

    return Math.max(
        robRange(nums, 0, nums.length - 2),
        robRange(nums, 1, nums.length - 1)
    );
}

int robRange(int[] a, int l, int r) {

    int prev = 0, prev2 = 0;

    for (int i = l; i <= r; i++) {

        int current = Math.max(prev, prev2 + a[i]);

        prev2 = prev;
        prev = current;
    }

    return prev;
}
```

Time: O(n). Space: O(1).
