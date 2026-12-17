---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-distinct-subsequences-lc-115-f8ffd94d87",
  "slug": "distinct-subsequences-lc-115",
  "title": "Distinct Subsequences — LC 115",
  "order": 27,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "String DP",
  "leetcode": 115,
  "sourceStartLine": 15580,
  "sourceEndLine": 15603,
  "sourceHeading": "Distinct Subsequences — LC 115"
}
---
### 18.26 Distinct Subsequences — LC 115

Count how many subsequences of s equal t.

```java
public int numDistinct(String s, String t) {

    long[] dp = new long[t.length()+1];

    dp[0] = 1;

    for (int i = 0; i < s.length(); i++) {

        for (int j = t.length(); j >= 1; j--) {

            if (s.charAt(i) == t.charAt(j-1)) {

                dp[j] += dp[j-1];
            }
        }
    }

    return (int) dp[t.length()];
}
```

The problem bounds the answer to int. For unrestricted counting, use BigInteger or an appropriate modulus.

Time: O(mn). Space: O(n).
