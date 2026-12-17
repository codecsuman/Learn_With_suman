---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-19-3-power-of-two-lc-231",
  "slug": "19-3-power-of-two-lc-231",
  "title": "19.3 Power of Two — LC 231",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Bit Manipulation",
  "difficulty": "beginner"
}
---
## 19.3 Power of Two — LC 231

```java
public boolean isPowerOfTwo(int n) {

    return n > 0 && (n & (n - 1)) == 0;
}
```

A positive power of two contains exactly one set bit.
