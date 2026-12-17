---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-assign-cookies-lc-455-fa924d3db1",
  "slug": "assign-cookies-lc-455",
  "title": "Assign Cookies — LC 455",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 455,
  "sourceStartLine": 13789,
  "sourceEndLine": 13806,
  "sourceHeading": "Assign Cookies — LC 455"
}
---
### 16.1 Assign Cookies — LC 455

Sort child requirements and cookie sizes, then use the smallest available sufficient cookie.

```java
public int findContentChildren(int[] g, int[] s) {

    Arrays.sort(g);
    Arrays.sort(s);

    int i = 0;

    for (int cookie : s) {

        if (i < g.length && cookie >= g[i])
            i++;
    }

    return i;
}
```

Time: O(n log n + m log m).
