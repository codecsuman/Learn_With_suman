---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-two-sum-lc-1-7ffbebc044",
  "slug": "two-sum-lc-1",
  "title": "Two Sum — LC 1",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 1,
  "sourceStartLine": 7966,
  "sourceEndLine": 7980,
  "sourceHeading": "Two Sum — LC 1"
}
---
### 6.4 Two Sum — LC 1

Already solved in Module 1.


### Core hashing pattern:


```java
int required = target - nums[i];

if (map.containsKey(required)) {

    return new int[]{map.get(required), i};
}

map.put(nums[i], i);
```

This pattern converts the problem from searching every pair to searching for one complementary value.

Time: O(n) average. Space: O(n).
