---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-burst-balloons-lc-312-8f6ca3a401",
  "slug": "burst-balloons-lc-312",
  "title": "Burst Balloons — LC 312",
  "order": 35,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "leetcode": 312,
  "sourceStartLine": 15846,
  "sourceEndLine": 15879,
  "sourceHeading": "Burst Balloons — LC 312"
}
---
### 18.34 Burst Balloons — LC 312

Think about which balloon is burst last inside an interval.

```java
public int maxCoins(int[] nums) {

    int n = nums.length;

    int[] a = new int[n+2];

    a[0] = a[n+1] = 1;

    System.arraycopy(nums, 0, a, 1, n);

    int[][] dp = new int[n+2][n+2];

    for (int len = 1; len <= n; len++) {

        for (int l = 1; l+len-1 <= n; l++) {

            int r = l+len-1;

            for (int k = l; k <= r; k++) {

                dp[l][r] = Math.max(
                    dp[l][r],
                    dp[l][k-1] + dp[k+1][r]
                    + a[l-1]*a[k]*a[r+1]
                );
            }
        }
    }

    return dp[1][n];
}
```

Time: O(n³). Space: O(n²).
