---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-subsets-ii-lc-90-60aa3b93ad",
  "slug": "subsets-ii-lc-90",
  "title": "Subsets II — LC 90",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 90,
  "sourceStartLine": 12369,
  "sourceEndLine": 12402,
  "sourceHeading": "Subsets II — LC 90"
}
---
### 12.4 Subsets II — LC 90

When duplicates are present, sort the array and skip duplicate choices at the same recursion level.

```java
public List<List<Integer>> subsetsWithDup(int[] nums) {

    Arrays.sort(nums);

    List<List<Integer>> ans = new ArrayList<>();

    dfs(nums, 0, new ArrayList<>(), ans);

    return ans;
}

private void dfs(int[] nums, int start,
                 List<Integer> path,
                 List<List<Integer>> ans) {

    ans.add(new ArrayList<>(path));

    for (int i = start; i < nums.length; i++) {

        if (i > start && nums[i] == nums[i - 1])
            continue;

        path.add(nums[i]);

        dfs(nums, i + 1, path, ans);

        path.remove(path.size() - 1);
    }
}
```

For [1,2,2], the unique subsets are [], [1], [2], [1,2], [2,2], [1,2,2].

Worst-case time: O(n × 2ⁿ).
