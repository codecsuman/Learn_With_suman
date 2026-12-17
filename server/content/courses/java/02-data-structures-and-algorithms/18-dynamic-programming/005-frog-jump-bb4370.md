---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-frog-jump-bb43708c2b",
  "slug": "frog-jump",
  "title": "Frog Jump",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "1D Dynamic Programming",
  "sourceStartLine": 15007,
  "sourceEndLine": 15033,
  "sourceHeading": "Frog Jump"
}
---
### 18.4 Frog Jump

For the standard minimum-energy frog jump problem, the frog can jump one or two positions.

```java
static long frogJump(int[] height) {

    if (height.length == 0) return 0;

    long[] dp = new long[height.length];

    for (int i = 1; i < height.length; i++) {

        long one = dp[i-1]
            + Math.abs((long) height[i] - height[i-1]);

        long two = Long.MAX_VALUE;

        if (i > 1) {

            two = dp[i-2]
                + Math.abs((long) height[i] - height[i-2]);
        }

        dp[i] = Math.min(one, two);
    }

    return dp[height.length - 1];
}
```

Time: O(n). Space: O(n), optimizable to O(1).
