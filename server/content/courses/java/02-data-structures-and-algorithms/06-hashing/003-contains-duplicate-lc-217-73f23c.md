---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-contains-duplicate-lc-217-73f23c6694",
  "slug": "contains-duplicate-lc-217",
  "title": "Contains Duplicate — LC 217",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 217,
  "sourceStartLine": 7948,
  "sourceEndLine": 7965,
  "sourceHeading": "Contains Duplicate — LC 217"
}
---
### 6.3 Contains Duplicate — LC 217


```java
public boolean containsDuplicate(int[] nums) {

    Set<Integer> set = new HashSet<>();

    for (int num : nums) {

        if (!set.add(num)) {

            return true;
        }
    }

    return false;
}
set.add() returns false if the element already exists.

```

Time: O(n) average. Space: O(n).
