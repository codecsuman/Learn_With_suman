---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-counting-bits-lc-338-5105f7d0ac",
  "slug": "counting-bits-lc-338",
  "title": "Counting Bits — LC 338",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 338,
  "sourceStartLine": 16076,
  "sourceEndLine": 16088,
  "sourceHeading": "Counting Bits — LC 338"
}
---
### 19.6 Counting Bits — LC 338


```java
public int[] countBits(int n) {

    int[] ans = new int[n+1];

    for (int i = 1; i <= n; i++) {

        ans[i] = ans[i >> 1] + (i & 1);
    }

    return ans;
}
```

Time: O(n). Auxiliary space: O(1), excluding output.
