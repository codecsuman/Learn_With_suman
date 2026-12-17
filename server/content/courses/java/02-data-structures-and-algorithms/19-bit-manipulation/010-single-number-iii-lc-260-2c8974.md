---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-single-number-iii-lc-260-2c8974c18a",
  "slug": "single-number-iii-lc-260",
  "title": "Single Number III — LC 260",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 260,
  "sourceStartLine": 16124,
  "sourceEndLine": 16147,
  "sourceHeading": "Single Number III — LC 260"
}
---
### 19.9 Single Number III — LC 260

Two numbers appear once; all others appear twice.

```java
public int[] singleNumber(int[] nums) {

    int xor = 0;

    for (int n : nums) xor ^= n;

    int bit = xor & -xor;

    int a = 0, b = 0;

    for (int n : nums) {

        if ((n & bit) != 0) a ^= n;

        else b ^= n;
    }

    return new int[]{a,b};
}
```

The rightmost differing bit separates the two unique numbers into different groups.

Time: O(n). Space: O(1).
