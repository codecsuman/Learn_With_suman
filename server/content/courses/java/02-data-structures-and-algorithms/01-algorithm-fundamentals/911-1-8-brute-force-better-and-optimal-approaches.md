---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-algorithm-fundamentals-1-8-brute-force-better-and-optimal-approaches",
  "slug": "1-8-brute-force-better-and-optimal-approaches",
  "title": "1.8 Brute Force, Better and Optimal Approaches",
  "order": 911,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Algorithm Fundamentals",
  "difficulty": "intermediate"
}
---
## 1.8 Brute Force, Better and Optimal Approaches

Consider the Two Sum problem.

```text
Input: nums = [2, 7, 11, 15]
Target: 9

Output: [0, 1]
```

### Brute-force approach

Check every possible pair.

```java
public static int[] twoSum(int[] nums, int target) {

    for (int i = 0; i < nums.length; i++) {

        for (int j = i + 1; j < nums.length; j++) {

            if ((long) nums[i] + nums[j] == target) {
                return new int[]{i, j};
            }
        }
    }

    return new int[]{-1, -1};
}
```

- Time complexity — O(n²)
- Auxiliary space — O(1)

### Better approach

Sort elements along with their original indices and use two pointers.

- Time complexity — O(n log n)
- Auxiliary space — O(n) for index preservation

### Optimal expected-time approach

Use a HashMap to store previously visited numbers and their indices.

```java
import java.util.HashMap;

class Solution {

    public int[] twoSum(int[] nums, int target) {

        HashMap<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {

            // Calculate the required second number
            int required = target - nums[i];

            // Check whether it already exists
            if (map.containsKey(required)) {

                return new int[]{map.get(required), i};
            }

            // Store the current number and its index
            map.put(nums[i], i);
        }

        return new int[]{-1, -1};
    }
}
```

This implementation assumes the standard LC 1 numeric constraints.

### Dry run

| i | Current value | Required | Map before checking | Result |
|---:|---:|---:|---|---|
| 0 | 2 | 7 | `{}` | Store 2 |
| 1 | 7 | 2 | `{2=0}` | Return `[0,1]` |

### Comparison

| Approach | Time | Auxiliary space |
|---|---|---|
| Brute force | O(n²) | O(1) |
| Sorting | O(n log n) | O(n) |
| HashMap | O(n) expected | O(n) |
