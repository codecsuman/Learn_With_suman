---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-house-robber-lc-198-d61de53182",
  "slug": "house-robber-lc-198",
  "title": "House Robber — LC 198",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "1D Dynamic Programming",
  "leetcode": 198,
  "sourceStartLine": 15034,
  "sourceEndLine": 15069,
  "sourceHeading": "House Robber — LC 198"
}
---
### 18.5 House Robber — LC 198


### At every house:

- Rob it and skip the previous house.
- Skip it and retain the previous best result.

```text
\[
dp[i]=\max(dp[i-1],nums[i]+dp[i-2])
\]
```


```java
public int rob(int[] nums) {

    int prev2 = 0;
    int prev1 = 0;

    for (int money : nums) {

        int current = Math.max(prev1, money + prev2);

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}
```

House Robber dry run
2
7
9
3
1
Best profit after each house2
—
—
—
—
max(skip = 0, rob = 2) = 2
ResetNext house
Time: O(n). Space: O(1).
