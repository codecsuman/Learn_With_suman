---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-permutations-ii-lc-47-8aaaeb3084",
  "slug": "permutations-ii-lc-47",
  "title": "Permutations II — LC 47",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 47,
  "sourceStartLine": 12440,
  "sourceEndLine": 12451,
  "sourceHeading": "Permutations II — LC 47"
}
---
### 12.6 Permutations II — LC 47


### Sort and add this duplicate check to the preceding permutation template:


```java
if (used[i]) continue;

if (i > 0 && nums[i] == nums[i - 1] &&
    !used[i - 1]) {

    continue;
}
```

Why? Equal elements should be selected in a consistent relative index order within each branch, preventing duplicate permutations.

Worst-case time: O(n × n!).
