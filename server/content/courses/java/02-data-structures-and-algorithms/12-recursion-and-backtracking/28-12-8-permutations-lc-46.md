---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-8-permutations-lc-46",
  "slug": "12-8-permutations-lc-46",
  "title": "12.8 Permutations — LC 46",
  "order": 28,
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
## 12.8 Permutations — LC 46

Every possible ordering of the elements must be generated.

```text
Input: [1,2,3]
```

```text
[1,2,3]
[1,3,2]
[2,1,3]
[2,3,1]
[3,1,2]
[3,2,1]
```

### Java solution

```java
class Solution {

    public List<List<Integer>> permute(int[] nums) {

        List<List<Integer>> result = new ArrayList<>();

        boolean[] used = new boolean[nums.length];

        solve(nums, used, new ArrayList<>(), result);

        return result;
    }

    private void solve(
        int[] nums,
        boolean[] used,
        List<Integer> current,
        List<List<Integer>> result
    ) {

        if (current.size() == nums.length) {

            result.add(new ArrayList<>(current));

            return;
        }

        for (int i = 0; i < nums.length; i++) {

            if (used[i]) {
                continue;
            }

            used[i] = true;

            current.add(nums[i]);

            solve(nums, used, current, result);

            current.remove(current.size() - 1);

            used[i] = false;
        }
    }
}
```

Time O(n × n!), auxiliary space O(n).
