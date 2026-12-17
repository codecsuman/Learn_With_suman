---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-combination-sum-lc-39-67a33fef19",
  "slug": "combination-sum-lc-39",
  "title": "Combination Sum — LC 39",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 39,
  "sourceStartLine": 12452,
  "sourceEndLine": 12493,
  "sourceHeading": "Combination Sum — LC 39"
}
---
### 12.7 Combination Sum — LC 39

Candidates may be reused an unlimited number of times. The standard problem uses positive distinct candidates.

```java
public List<List<Integer>> combinationSum(
        int[] candidates, int target) {

    Arrays.sort(candidates);

    List<List<Integer>> ans = new ArrayList<>();

    dfs(candidates, target, 0, new ArrayList<>(), ans);

    return ans;
}

private void dfs(int[] a, int remaining, int start,
                 List<Integer> path,
                 List<List<Integer>> ans) {

    if (remaining == 0) {

        ans.add(new ArrayList<>(path));

        return;
    }

    for (int i = start; i < a.length; i++) {

        if (a[i] > remaining) break;

        path.add(a[i]);

        // i permits reuse of same candidate
        dfs(a, remaining - a[i], i, path, ans);

        path.remove(path.size() - 1);
    }
}
```

Input: [2,3,6,7], target = 7.

Output: [[2,2,3],[7]].

Time is exponential/output-dependent.
