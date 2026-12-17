---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-5-two-sum-lc-1",
  "slug": "6-5-two-sum-lc-1",
  "title": "6.5 Two Sum — LC 1",
  "order": 19,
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
## 6.5 Two Sum — LC 1

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/two-sum/)

### Problem statement

Find the indices of two distinct elements whose sum equals the target.

```text
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
```

### Mathematical logic

\[
a+b=target
\]

Therefore,

\[
b=target-a
\]

The required second number is called the complement.

### Java solution

```java
import java.util.*;

class Solution {

    public int[] twoSum(int[] nums, int target) {

        HashMap<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {

            // Required second number
            int complement = target - nums[i];

            // Check previously visited numbers
            if (map.containsKey(complement)) {

                return new int[]{
                    map.get(complement), i
                };
            }

            // Store number and its index
            map.put(nums[i], i);
        }

        return new int[]{-1, -1};
    }
}
```

### Dry run

| Index | Number | Complement | HashMap before check | Action |
|---:|---:|---:|---|---|
| 0 | 2 | 7 | {} | Store 2 |
| 1 | 7 | 2 | {2=0} | Return [0,1] |

### Why check before inserting?

An element cannot be used twice in the same pair. Checking previous elements first guarantees distinct indices.

### Complexity

- Time — O(n)
- Space — O(n)
