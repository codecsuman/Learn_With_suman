---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-dynamic-programming-decode-ways-lc-91-876cb99c29",
  "slug": "decode-ways-lc-91",
  "title": "Decode Ways — LC 91",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "1D Dynamic Programming",
  "leetcode": 91,
  "sourceStartLine": 15099,
  "sourceEndLine": 15128,
  "sourceHeading": "Decode Ways — LC 91"
}
---
### 18.7 Decode Ways — LC 91

Digits can represent letters from 1 through 26.

```java
public int numDecodings(String s) {

    if (s.isEmpty() || s.charAt(0) == '0') return 0;

    int prev2 = 1;
    int prev1 = 1;

    for (int i = 1; i < s.length(); i++) {

        int current = 0;

        if (s.charAt(i) != '0')
            current += prev1;

        int two = (s.charAt(i-1)-'0') * 10
                + s.charAt(i)-'0';

        if (two >= 10 && two <= 26)
            current += prev2;

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}
```

Time: O(n). Space: O(1).
2D and Grid Dynamic Programming
