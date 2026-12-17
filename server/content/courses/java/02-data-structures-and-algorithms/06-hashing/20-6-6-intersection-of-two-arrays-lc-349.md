---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-hashing-6-6-intersection-of-two-arrays-lc-349",
  "slug": "6-6-intersection-of-two-arrays-lc-349",
  "title": "6.6 Intersection of Two Arrays — LC 349",
  "order": 20,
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
## 6.6 Intersection of Two Arrays — LC 349

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/intersection-of-two-arrays/)

### Problem statement

Return unique elements that appear in both arrays.

```text
Input: nums1 = [1,2,2,1]
       nums2 = [2,2]

Output: [2]
```

### Java solution

```java
import java.util.*;

class Solution {

    public int[] intersection(int[] nums1, int[] nums2) {

        HashSet<Integer> set = new HashSet<>();
        HashSet<Integer> result = new HashSet<>();

        // Store first array
        for (int num : nums1) {
            set.add(num);
        }

        // Find common elements
        for (int num : nums2) {

            if (set.contains(num)) {
                result.add(num);
            }
        }

        int[] answer = new int[result.size()];

        int index = 0;

        for (int num : result) {
            answer[index++] = num;
        }

        return answer;
    }
}
```

### Complexity

- Time — O(n+m)
- Space — O(n), excluding the output array.
