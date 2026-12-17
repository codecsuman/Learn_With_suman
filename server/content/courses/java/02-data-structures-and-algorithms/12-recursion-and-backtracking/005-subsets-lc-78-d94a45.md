---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-subsets-lc-78-d94a4505f1",
  "slug": "subsets-lc-78",
  "title": "Subsets — LC 78",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 78,
  "sourceStartLine": 12314,
  "sourceEndLine": 12342,
  "sourceHeading": "Subsequences"
}
---
### 12.2 Subsequences

A subsequence is obtained by either choosing or skipping every element while maintaining original relative order.

For [1,2,3], there are eight position-based subsequences.
General implementation
static void subsequences(int[] nums, int i,
                         List&lt;Integer&gt; path,

```java
                         List<List<Integer>> ans) {

    if (i == nums.length) {

        ans.add(new ArrayList<>(path));
        return;
    }

    // Choose
    path.add(nums[i]);

    subsequences(nums, i + 1, path, ans);

    // Undo choice
    path.remove(path.size() - 1);

    // Skip
    subsequences(nums, i + 1, path, ans);
}
```

This function is also a solution template for Subsets — LC 78.

Time including result creation: O(n × 2ⁿ). Recursion and path space: O(n).
