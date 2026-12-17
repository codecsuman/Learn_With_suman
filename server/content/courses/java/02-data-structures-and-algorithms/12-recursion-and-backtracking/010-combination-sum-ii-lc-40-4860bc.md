---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-combination-sum-ii-lc-40-4860bcceec",
  "slug": "combination-sum-ii-lc-40",
  "title": "Combination Sum II — LC 40",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 40,
  "sourceStartLine": 12494,
  "sourceEndLine": 12503,
  "sourceHeading": "Combination Sum II — LC 40"
}
---
### 12.8 Combination Sum II — LC 40

Each candidate position may be used only once.


### Modify the preceding template:

if (i &gt; start &amp;&amp; a[i] == a[i - 1])
    continue;


```java
// Use i + 1 instead of i
```

dfs(a, remaining - a[i], i + 1, path, ans);
Sorting and skipping equal choices at each depth prevents duplicates.
