---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-reverse-bits-lc-190-d79ba3742b",
  "slug": "reverse-bits-lc-190",
  "title": "Reverse Bits — LC 190",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 190,
  "sourceStartLine": 16148,
  "sourceEndLine": 16162,
  "sourceHeading": "Reverse Bits — LC 190"
}
---
### 19.10 Reverse Bits — LC 190


```java
public int reverseBits(int n) {

    int result = 0;

    for (int i = 0; i < 32; i++) {

        result = (result << 1) | (n & 1);

        n >>>= 1;
    }

    return result;
}
```

Time: O(32). Space: O(1).
