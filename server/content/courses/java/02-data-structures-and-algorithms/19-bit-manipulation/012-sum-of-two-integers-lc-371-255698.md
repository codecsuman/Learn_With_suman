---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-sum-of-two-integers-lc-371-255698ff3e",
  "slug": "sum-of-two-integers-lc-371",
  "title": "Sum of Two Integers — LC 371",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 371,
  "sourceStartLine": 16163,
  "sourceEndLine": 16178,
  "sourceHeading": "Sum of Two Integers — LC 371"
}
---
### 19.11 Sum of Two Integers — LC 371

Use XOR for addition without carry, and AND followed by shift for carry.

```java
public int getSum(int a, int b) {

    while (b != 0) {

        int carry = (a & b) << 1;

        a ^= b;

        b = carry;
    }

    return a;
}
```

Time: O(32) for Java int values. Space: O(1).
