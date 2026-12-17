---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-power-of-two-lc-231-b912b830c2",
  "slug": "power-of-two-lc-231",
  "title": "Power of Two — LC 231",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 231,
  "sourceStartLine": 16053,
  "sourceEndLine": 16059,
  "sourceHeading": "Power of Two — LC 231"
}
---
### 19.4 Power of Two — LC 231

A positive power of two contains exactly one set bit.

```java
public boolean isPowerOfTwo(int n) {

    return n > 0 && (n & (n - 1)) == 0;
}
```

Time: O(1).
