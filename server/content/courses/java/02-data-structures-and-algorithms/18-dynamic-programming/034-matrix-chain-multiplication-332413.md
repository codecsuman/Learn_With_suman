---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-matrix-chain-multiplication-332413eeb8",
  "slug": "matrix-chain-multiplication",
  "title": "Matrix Chain Multiplication",
  "order": 34,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "sourceStartLine": 15811,
  "sourceEndLine": 15845,
  "sourceHeading": "Matrix Chain Multiplication"
}
---
### 18.33 Matrix Chain Multiplication

Choose how to parenthesize matrix multiplications to minimize scalar operations.


### If matrix Ai has dimensions p[i-1] × p[i]:


```text
\[
dp[i][j]=\min_{i\le k<j}
(dp[i][k]+dp[k+1][j]+p[i-1]p[k]p[j])
\]
```


```java
static long matrixChain(int[] p) {

    int n = p.length - 1;

    long[][] dp = new long[n+1][n+1];

    for (int len = 2; len <= n; len++) {

        for (int i = 1; i+len-1 <= n; i++) {

            int j = i+len-1;

            dp[i][j] = Long.MAX_VALUE;

            for (int k = i; k < j; k++) {

                long cost = dp[i][k] + dp[k+1][j]
                    + (long) p[i-1]*p[k]*p[j];

                dp[i][j] = Math.min(dp[i][j], cost);
            }
        }
    }

    return n == 0 ? 0 : dp[1][n];
}
```

Time: O(n³). Space: O(n²).
