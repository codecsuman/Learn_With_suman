---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-split-array-largest-sum-lc-410-92ee2a815c",
  "slug": "split-array-largest-sum-lc-410",
  "title": "Split Array Largest Sum — LC 410",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 410,
  "sourceStartLine": 7695,
  "sourceEndLine": 7714,
  "sourceHeading": "Split Array Largest Sum — LC 410"
}
---
### 5.14 Split Array Largest Sum — LC 410

Split a nonnegative integer array into k nonempty contiguous groups while minimizing the largest group sum.

The solution is structurally identical to Allocate Minimum Pages.

```java
public int splitArray(int[] nums, int k) {

    return (int) allocatePages(nums, k);
}
```

Reuse the previous method inside the same class.

Input: [7,2,5,10,8], k = 2.


### Optimal split:

[7,2,5] → 14
[10,8]  → 18
Answer: 18.

Time: O(n log S). Space: O(1).

The greedy feasibility check depends on nonnegative input values.
