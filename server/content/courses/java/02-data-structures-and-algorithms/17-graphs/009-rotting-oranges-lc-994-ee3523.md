---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-rotting-oranges-lc-994-ee3523fe42",
  "slug": "rotting-oranges-lc-994",
  "title": "Rotting Oranges — LC 994",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 994,
  "sourceStartLine": 14283,
  "sourceEndLine": 14338,
  "sourceHeading": "Rotting Oranges — LC 994"
}
---
### 17.7 Rotting Oranges — LC 994

Use multi-source BFS. All initially rotten oranges enter the queue together.

```java
public int orangesRotting(int[][] grid) {

    Queue<int[]> q = new ArrayDeque<>();

    int fresh = 0;
    int minutes = 0;

    for (int r = 0; r < grid.length; r++) {

        for (int c = 0; c < grid[0].length; c++) {

            if (grid[r][c] == 2)
                q.offer(new int[]{r,c});

            else if (grid[r][c] == 1)
                fresh++;
        }
    }

    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};

    while (!q.isEmpty() && fresh > 0) {

        int size = q.size();

        while (size-- > 0) {

            int[] cell = q.poll();

            for (int[] d : dirs) {

                int r = cell[0] + d[0];
                int c = cell[1] + d[1];

                if (r >= 0 && c >= 0 &&
                    r < grid.length && c < grid[0].length &&
                    grid[r][c] == 1) {

                    grid[r][c] = 2;
                    fresh--;

                    q.offer(new int[]{r,c});
                }
            }
        }

        minutes++;
    }

    return fresh == 0 ? minutes : -1;
}
```

Each BFS layer represents one minute.

Time and space: O(rows × columns).
