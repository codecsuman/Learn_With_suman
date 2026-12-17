---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-12-largest-subarray-with-zero-sum",
  "slug": "6-12-largest-subarray-with-zero-sum",
  "title": "6.12 Largest Subarray With Zero Sum",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hashing",
  "difficulty": "intermediate"
}
---
## 6.12 Largest Subarray With Zero Sum

**Difficulty:** Medium

### Problem statement

Find the maximum length of a contiguous subarray whose sum equals zero.

```text
Input: [15,-2,2,-8,1,7,10,23]
Output: 5
```

### Explanation

```text
[-2,2,-8,1,7]

Sum = 0
Length = 5
```

### Key observation

If the same prefix sum occurs at two different indices, the subarray between them has a sum of zero.

### Java solution

```java
import java.util.*;

class Solution {

    public int maxLen(int[] nums) {

        Map<Long, Integer> map = new HashMap<>();

        // Prefix sum before index zero
        map.put(0L, -1);

        long sum = 0;
        int maxLength = 0;

        for (int i = 0; i < nums.length; i++) {

            sum += nums[i];

            if (map.containsKey(sum)) {

                int length = i - map.get(sum);

                maxLength = Math.max(maxLength, length);

            } else {

                // Store only the earliest occurrence
                map.put(sum, i);
            }
        }

        return maxLength;
    }
}
```

### Dry run

| Index | Number | Prefix sum | Maximum length |
|---:|---:|---:|---:|
| 0 | 15 | 15 | 0 |
| 1 | -2 | 13 | 0 |
| 2 | 2 | 15 | 2 |
| 3 | -8 | 7 | 2 |
| 4 | 1 | 8 | 2 |
| 5 | 7 | 15 | 5 |
| 6 | 10 | 25 | 5 |
| 7 | 23 | 48 | 5 |

### Why store the earliest index?

The earliest occurrence produces the longest possible distance when the prefix sum appears again.

### Complexity

- Time — O(n)
- Space — O(n)
