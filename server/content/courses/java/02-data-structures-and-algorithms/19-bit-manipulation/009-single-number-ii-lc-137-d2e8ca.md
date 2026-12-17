---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-single-number-ii-lc-137-d2e8ca8373",
  "slug": "single-number-ii-lc-137",
  "title": "Single Number II — LC 137",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 137,
  "sourceStartLine": 16100,
  "sourceEndLine": 16123,
  "sourceHeading": "Single Number II — LC 137"
}
---
### 19.8 Single Number II — LC 137

Every value appears three times except one.

Count set bits at each position modulo three.

```java
public int singleNumber(int[] nums) {

    int ans = 0;

    for (int bit = 0; bit < 32; bit++) {

        int count = 0;

        for (int n : nums)

            count += (n >>> bit) & 1;

        if (count % 3 != 0)

            ans |= 1 << bit;
    }

    return ans;
}
```

Time: O(32n) = O(n). Space: O(1).
