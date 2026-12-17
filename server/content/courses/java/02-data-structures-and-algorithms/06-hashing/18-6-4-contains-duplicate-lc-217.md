---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-4-contains-duplicate-lc-217",
  "slug": "6-4-contains-duplicate-lc-217",
  "title": "6.4 Contains Duplicate — LC 217",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "beginner"
}
---
## 6.4 Contains Duplicate — LC 217

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/contains-duplicate/)

### Problem statement

Return `true` if any number appears more than once.

```text
Input: [1,2,3,1]
Output: true
```

### Approach comparison

| Approach | Time | Space |
|---|---|---|
| Nested loops | O(n²) | O(1) |
| Sorting | O(n log n) | Sorting overhead |
| HashSet | O(n) | O(n) |

### Java solution

```java
import java.util.*;

class Solution {

    public boolean containsDuplicate(int[] nums) {

        HashSet<Integer> set = new HashSet<>();

        for (int num : nums) {

            // add() returns false for duplicates
            if (!set.add(num)) {
                return true;
            }
        }

        return false;
    }
}
```

### Dry run

| Number | Set | Result |
|---:|---|---|
| 1 | {1} | Continue |
| 2 | {1,2} | Continue |
| 3 | {1,2,3} | Continue |
| 1 | {1,2,3} | Duplicate found |

### Complexity

- Time — O(n)
- Space — O(n)
