---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-subarray-sum-equals-k-lc-560-e89e63d8aa",
  "slug": "subarray-sum-equals-k-lc-560",
  "title": "Subarray Sum Equals K — LC 560",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 560,
  "sourceStartLine": 8187,
  "sourceEndLine": 8212,
  "sourceHeading": "Subarray Sum Equals K — LC 560"
}
---
### 6.10 Subarray Sum Equals K — LC 560

Already covered in Module 2.


### The essential pattern is:


```java
map.put(0, 1);

for (int num : nums) {

    sum += num;

    count += map.getOrDefault(sum - k, 0);

    map.put(sum, map.getOrDefault(sum, 0) + 1);
}
```

Important interview questions
Why insert (0,1)?

To count subarrays starting at index 0.

Why do we store frequencies rather than one index?

The same prefix sum can occur multiple times, and each occurrence may produce a valid subarray.

Why not ordinary sliding window?

Negative numbers can make the sum increase or decrease unpredictably as the window changes.
