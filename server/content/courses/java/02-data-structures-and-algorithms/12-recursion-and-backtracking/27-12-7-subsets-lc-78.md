---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-7-subsets-lc-78",
  "slug": "12-7-subsets-lc-78",
  "title": "12.7 Subsets — LC 78",
  "order": 27,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Recursion and Backtracking",
  "difficulty": "intermediate"
}
---
## 12.7 Subsets — LC 78

```java
import java.util.*;

class Solution {

    public List<List<Integer>> subsets(int[] nums) {

        List<List<Integer>> result = new ArrayList<>();

        backtrack(nums, 0, new ArrayList<>(), result);

        return result;
    }

    private void backtrack(
        int[] nums,
        int start,
        List<Integer> current,
        List<List<Integer>> result
    ) {

        // Save independent copy
        result.add(new ArrayList<>(current));

        for (int i = start; i < nums.length; i++) {

            // Choose
            current.add(nums[i]);

            // Explore
            backtrack(nums, i + 1, current, result);

            // Undo
            current.remove(current.size() - 1);
        }
    }
}
```

### Why create a new ArrayList?

```java
result.add(new ArrayList<>(current));
```

The current list changes continuously during backtracking. Creating a copy preserves each completed subset.

Time O(n × 2ⁿ), auxiliary space O(n), excluding output.
