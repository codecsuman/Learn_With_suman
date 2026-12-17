---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-egg-dropping-lc-887-c12337448c",
  "slug": "egg-dropping-lc-887",
  "title": "Egg Dropping — LC 887",
  "order": 37,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Advanced DP",
  "leetcode": 887,
  "sourceStartLine": 15914,
  "sourceEndLine": 15942,
  "sourceHeading": "Egg Dropping — LC 887"
}
---
### 18.36 Egg Dropping — LC 887

Instead of trying every floor, count how many floors can be covered with a given number of moves and eggs.

Let dp[e] represent the number of floors testable with the current move count and e eggs.

```text
\[
dp[e]_{\text{new}}=dp[e]_{\text{old}}+dp[e-1]_{\text{old}}+1
\]
```


```java
public int superEggDrop(int k, int n) {

    long[] dp = new long[k+1];

    int moves = 0;

    while (dp[k] < n) {

        moves++;

        for (int e = k; e >= 1; e--) {

            dp[e] = Math.min(
                (long) n,
                dp[e] + dp[e-1] + 1
            );
        }
    }

    return moves;
}
```

Time: O(k × answer). Space: O(k).
