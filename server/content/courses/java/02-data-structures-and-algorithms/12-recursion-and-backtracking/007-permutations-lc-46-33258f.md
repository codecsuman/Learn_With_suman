---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-permutations-lc-46-33258ffcde",
  "slug": "permutations-lc-46",
  "title": "Permutations — LC 46",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 46,
  "sourceStartLine": 12403,
  "sourceEndLine": 12439,
  "sourceHeading": "Permutations — LC 46"
}
---
### 12.5 Permutations — LC 46

A permutation uses every element exactly once in a different order.

```java
public List<List<Integer>> permute(int[] nums) {

    List<List<Integer>> ans = new ArrayList<>();

    backtrack(nums, new boolean[nums.length],
              new ArrayList<>(), ans);

    return ans;
}

private void backtrack(int[] nums, boolean[] used,
                       List<Integer> path,
                       List<List<Integer>> ans) {

    if (path.size() == nums.length) {

        ans.add(new ArrayList<>(path));

        return;
    }

    for (int i = 0; i < nums.length; i++) {

        if (used[i]) continue;

        used[i] = true;
        path.add(nums[i]);

        backtrack(nums, used, path, ans);

        path.remove(path.size() - 1);
        used[i] = false;
    }
}
```

Time: O(n × n!). Auxiliary space: O(n).
