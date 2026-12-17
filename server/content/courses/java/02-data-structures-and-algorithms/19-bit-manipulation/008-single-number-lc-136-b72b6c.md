---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-bit-manipulation-single-number-lc-136-b72b6c11f7",
  "slug": "single-number-lc-136",
  "title": "Single Number — LC 136",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 136,
  "sourceStartLine": 16089,
  "sourceEndLine": 16099,
  "sourceHeading": "Single Number — LC 136"
}
---
### 19.7 Single Number — LC 136

XOR every element. Duplicate pairs cancel.

```java
public int singleNumber(int[] nums) {

    int ans = 0;

    for (int n : nums) ans ^= n;

    return ans;
}
```

Time: O(n). Space: O(1).
