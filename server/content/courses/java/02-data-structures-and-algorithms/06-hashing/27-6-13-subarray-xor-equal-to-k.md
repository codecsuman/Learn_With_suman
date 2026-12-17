---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-13-subarray-xor-equal-to-k",
  "slug": "6-13-subarray-xor-equal-to-k",
  "title": "6.13 Subarray XOR Equal to K",
  "order": 27,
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
## 6.13 Subarray XOR Equal to K

**Difficulty:** Medium

### Problem statement

Count the contiguous subarrays whose bitwise XOR equals `k`.

```text
Input: nums = [4,2,2,6,4]
k = 6

Output: 4
```

### Important XOR properties

```text
a ^ a = 0
a ^ 0 = a
a ^ b = b ^ a
```

### Mathematical logic

If the current prefix XOR is `xor`, the required previous prefix XOR is

\[
required=xor\oplus k
\]

### Java solution

```java
import java.util.*;

class Solution {

    public long subarrayXor(int[] nums, int k) {

        Map<Integer, Integer> map = new HashMap<>();

        map.put(0, 1);

        int xor = 0;
        long count = 0;

        for (int num : nums) {

            // Current prefix XOR
            xor ^= num;

            // Required previous XOR
            int required = xor ^ k;

            count += map.getOrDefault(required, 0);

            map.put(xor, map.getOrDefault(xor, 0) + 1);
        }

        return count;
    }
}
```

### Dry run

| Number | Prefix XOR | Required XOR | Total count |
|---:|---:|---:|---:|
| 4 | 4 | 2 | 0 |
| 2 | 6 | 0 | 1 |
| 2 | 4 | 2 | 1 |
| 6 | 2 | 4 | 3 |
| 4 | 6 | 0 | 4 |

### Complexity

- Time — O(n)
- Space — O(n)

### Important hashing patterns to remember

| Problem type | What to store |
|---|---|
| Duplicate detection | HashSet |
| Frequency counting | Value → Frequency |
| Two Sum | Value → Index |
| Group Anagrams | Character signature → Words |
| Count subarrays with sum K | Prefix sum → Frequency |
| Longest zero-sum subarray | Prefix sum → Earliest index |
| Count subarrays with XOR K | Prefix XOR → Frequency |
| Longest consecutive sequence | Unique elements |
