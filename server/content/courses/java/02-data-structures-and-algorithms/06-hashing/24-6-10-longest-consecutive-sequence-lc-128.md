---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-10-longest-consecutive-sequence-lc-128",
  "slug": "6-10-longest-consecutive-sequence-lc-128",
  "title": "6.10 Longest Consecutive Sequence — LC 128",
  "order": 24,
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
## 6.10 Longest Consecutive Sequence — LC 128

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/)

### Problem statement

Find the length of the longest sequence of consecutive integers in an unsorted array.

```text
Input: [100,4,200,1,3,2]
Output: 4
```

The longest sequence is `[1,2,3,4]`.

### Key observation

Start counting only when the previous number does not exist.

```java
!set.contains(num - 1)
```

This prevents recounting the same sequence many times.

### Java solution

```java
import java.util.*;

class Solution {

    public int longestConsecutive(int[] nums) {

        HashSet<Integer> set = new HashSet<>();

        for (int num : nums) {
            set.add(num);
        }

        int longest = 0;

        for (int num : set) {

            // Check whether this starts a sequence
            if (num == Integer.MIN_VALUE ||
                !set.contains(num - 1)) {

                int current = num;
                int count = 1;

                while (current != Integer.MAX_VALUE &&
                       set.contains(current + 1)) {

                    current++;
                    count++;
                }

                longest = Math.max(longest, count);
            }
        }

        return longest;
    }
}
```

### Dry run

| Number | Previous exists? | Action |
|---:|---|---|
| 100 | No | Length 1 |
| 4 | Yes | Skip |
| 200 | No | Length 1 |
| 1 | No | Count 1,2,3,4 |
| 3 | Yes | Skip |
| 2 | Yes | Skip |

### Why is the nested loop O(n)?

Each unique number belongs to one consecutive sequence, and each sequence is expanded once from its starting element.

### Complexity

- Time — O(n)
- Space — O(n)
