---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-number-of-1-bits-lc-191-dfa79f5a32",
  "slug": "number-of-1-bits-lc-191",
  "title": "Number of 1 Bits — LC 191",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 191,
  "sourceStartLine": 16060,
  "sourceEndLine": 16075,
  "sourceHeading": "Number of 1 Bits — LC 191"
}
---
### 19.5 Number of 1 Bits — LC 191

Brian Kernighan&#x27;s algorithm removes the rightmost set bit.

```java
public int hammingWeight(int n) {

    int count = 0;

    while (n != 0) {

        n &= n - 1;

        count++;
    }

    return count;
}
```

Time: O(number of set bits), at most 32 for int. Space: O(1).
