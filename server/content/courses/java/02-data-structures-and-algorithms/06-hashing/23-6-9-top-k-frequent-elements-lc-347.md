---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-9-top-k-frequent-elements-lc-347",
  "slug": "6-9-top-k-frequent-elements-lc-347",
  "title": "6.9 Top K Frequent Elements — LC 347",
  "order": 23,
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
## 6.9 Top K Frequent Elements — LC 347

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/top-k-frequent-elements/)

### Problem statement

Return the `k` most frequently occurring elements.

```text
Input: nums = [1,1,1,2,2,3]
k = 2

Output: [1,2]
```

### Approach comparison

| Approach | Time |
|---|---|
| Frequency map + sorting | O(n log n) |
| Frequency map + min heap | O(n log(k+1)) |
| Frequency map + bucket sort | O(n) |

### Optimal Java solution using bucket sort

```java
import java.util.*;

class Solution {

    public int[] topKFrequent(int[] nums, int k) {

        Map<Integer, Integer> map = new HashMap<>();

        // Step 1: Count frequencies
        for (int num : nums) {

            map.put(num, map.getOrDefault(num, 0) + 1);
        }

        // Step 2: Create frequency buckets
        List<List<Integer>> buckets = new ArrayList<>();

        for (int i = 0; i <= nums.length; i++) {
            buckets.add(new ArrayList<>());
        }

        // Step 3: Group numbers by frequency
        for (int num : map.keySet()) {

            int frequency = map.get(num);

            buckets.get(frequency).add(num);
        }

        int[] result = new int[k];
        int index = 0;

        // Step 4: Traverse highest frequencies first
        for (int i = nums.length; i >= 1; i--) {

            for (int num : buckets.get(i)) {

                result[index++] = num;

                if (index == k) {
                    return result;
                }
            }
        }

        return result;
    }
}
```

### Dry run

Frequency map,

```text
1 → 3
2 → 2
3 → 1
```

Frequency buckets,

| Bucket index | Elements |
|---:|---|
| 1 | [3] |
| 2 | [2] |
| 3 | [1] |
| 4 | [] |
| 5 | [] |
| 6 | [] |

Traverse from the highest frequency and collect two elements.

**Output:** `[1,2]`

### Complexity

- Time — O(n)
- Space — O(n)
