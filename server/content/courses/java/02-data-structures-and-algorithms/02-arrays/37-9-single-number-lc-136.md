---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-9-single-number-lc-136",
  "slug": "9-single-number-lc-136",
  "title": "9. Single Number — LC 136",
  "order": 37,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Easy",
  "difficulty": "easy"
}
---
## 9. Single Number — LC 136

[Practice on LeetCode](https://leetcode.com/problems/single-number/)

```text
Input: [4, 1, 2, 1, 2]
Output: 4
```

Every number appears twice except one.

```java
public int singleNumber(int[] nums) {

    int result = 0;

    for (int num : nums) {

        // Duplicate numbers cancel each other
        result ^= num;
    }

    return result;
}
```

### Dry run

| Number | XOR result |
|---:|---:|
| 4 | 4 |
| 1 | 5 |
| 2 | 7 |
| 1 | 6 |
| 2 | 4 |

**Time:** O(n)

**Space:** O(1)
