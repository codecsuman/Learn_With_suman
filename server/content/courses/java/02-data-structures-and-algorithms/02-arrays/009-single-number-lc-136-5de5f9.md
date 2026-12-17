---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-single-number-lc-136-5de5f952da",
  "slug": "single-number-lc-136",
  "title": "Single Number — LC 136",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Easy",
  "leetcode": 136,
  "difficulty": "easy",
  "sourceStartLine": 5370,
  "sourceEndLine": 5385,
  "sourceHeading": "Single Number — LC 136"
}
---
### 2.9 Single Number — LC 136

Every number appears twice except one.

```java
public int singleNumber(int[] nums) {

    int ans = 0;

    for (int num : nums) {

        ans ^= num;
    }

    return ans;
}
```

For [4,1,2,1,2], equal numbers cancel, leaving 4.

Time: O(n). Space: O(1).
