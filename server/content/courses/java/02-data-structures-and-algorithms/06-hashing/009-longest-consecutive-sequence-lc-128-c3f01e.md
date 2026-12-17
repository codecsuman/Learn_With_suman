---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-longest-consecutive-sequence-lc-128-c3f01ebc01",
  "slug": "longest-consecutive-sequence-lc-128",
  "title": "Longest Consecutive Sequence — LC 128",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 128,
  "sourceStartLine": 8174,
  "sourceEndLine": 8186,
  "sourceHeading": "Longest Consecutive Sequence — LC 128"
}
---
### 6.9 Longest Consecutive Sequence — LC 128

Already covered in Module 2.


### Important optimization:


```java
if (!set.contains(num - 1)) {

    // Start counting from beginning of a sequence
}
```

Only begin counting when there is no predecessor, with appropriate overflow protection.

If you start counting from every number, the solution may become quadratic.

Expected time: O(n). Space: O(n).
