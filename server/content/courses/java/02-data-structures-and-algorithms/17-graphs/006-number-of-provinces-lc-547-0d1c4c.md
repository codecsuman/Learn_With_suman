---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-number-of-provinces-lc-547-0d1c4cfa4c",
  "slug": "number-of-provinces-lc-547",
  "title": "Number of Provinces — LC 547",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 547,
  "sourceStartLine": 14184,
  "sourceEndLine": 14215,
  "sourceHeading": "Number of Provinces — LC 547"
}
---
### 17.4 Number of Provinces — LC 547

Find the number of connected components in an adjacency matrix.

```java
public int findCircleNum(int[][] connected) {

    boolean[] seen = new boolean[connected.length];

    int count = 0;

    for (int i = 0; i < connected.length; i++) {

        if (!seen[i]) {

            count++;

            visit(i, connected, seen);
        }
    }

    return count;
}

void visit(int u, int[][] a, boolean[] seen) {

    seen[u] = true;

    for (int v = 0; v < a.length; v++) {

        if (a[u][v] == 1 && !seen[v])
            visit(v, a, seen);
    }
}
```

Time: O(V²). Space: O(V).
