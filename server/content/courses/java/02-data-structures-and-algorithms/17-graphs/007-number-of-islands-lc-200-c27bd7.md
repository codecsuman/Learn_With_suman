---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-number-of-islands-lc-200-c27bd7a2e0",
  "slug": "number-of-islands-lc-200",
  "title": "Number of Islands — LC 200",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 200,
  "sourceStartLine": 14216,
  "sourceEndLine": 14254,
  "sourceHeading": "Number of Islands — LC 200"
}
---
### 17.5 Number of Islands — LC 200

Treat every land cell as a vertex and every valid horizontal/vertical adjacency as an edge.

```java
public int numIslands(char[][] grid) {

    int count = 0;

    for (int r = 0; r < grid.length; r++) {

        for (int c = 0; c < grid[0].length; c++) {

            if (grid[r][c] == '1') {

                count++;

                sink(grid, r, c);
            }
        }
    }

    return count;
}

void sink(char[][] g, int r, int c) {

    if (r < 0 || c < 0 || r >= g.length ||
        c >= g[0].length || g[r][c] != '1')

        return;

    g[r][c] = '0';

    sink(g, r + 1, c);
    sink(g, r - 1, c);
    sink(g, r, c + 1);
    sink(g, r, c - 1);
}
```

Each new land cell starts one island traversal.

Time: O(rows × columns). Space: O(rows × columns) worst-case recursion. This version modifies the grid.
