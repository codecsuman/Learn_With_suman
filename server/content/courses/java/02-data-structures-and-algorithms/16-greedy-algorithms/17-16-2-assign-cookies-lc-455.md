---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-16-2-assign-cookies-lc-455",
  "slug": "16-2-assign-cookies-lc-455",
  "title": "16.2 Assign Cookies — LC 455",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Greedy Algorithms",
  "difficulty": "beginner"
}
---
## 16.2 Assign Cookies — LC 455

```java
class Solution {

    public int findContentChildren(int[] g, int[] s) {

        Arrays.sort(g);

        Arrays.sort(s);

        int child = 0;

        int cookie = 0;

        while (child < g.length && cookie < s.length) {

            if (s[cookie] >= g[child]) {

                child++;
            }

            cookie++;
        }

        return child;
    }
}
```

Give the smallest sufficient cookie to the least demanding remaining child.

Time O(n log n + m log m).
