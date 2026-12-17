---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-climbing-stairs-lc-70-ff5057ec55",
  "slug": "climbing-stairs-lc-70",
  "title": "Climbing Stairs — LC 70",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "1D Dynamic Programming",
  "leetcode": 70,
  "sourceStartLine": 14987,
  "sourceEndLine": 15006,
  "sourceHeading": "Climbing Stairs — LC 70"
}
---
### 18.3 Climbing Stairs — LC 70

At every step, climb either one stair or two stairs.

```text
\[
dp[i]=dp[i-1]+dp[i-2]
\]
```


```java
public int climbStairs(int n) {

    int a = 1, b = 1;

    for (int i = 2; i <= n; i++) {

        int current = a + b;

        a = b;
        b = current;
    }

    return b;
}
```

Time: O(n). Space: O(1).
