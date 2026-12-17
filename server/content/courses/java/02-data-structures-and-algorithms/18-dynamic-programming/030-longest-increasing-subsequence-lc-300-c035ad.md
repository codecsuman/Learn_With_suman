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
  "sourceHeading": "Longest Increasing Subsequence — LC 300"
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
