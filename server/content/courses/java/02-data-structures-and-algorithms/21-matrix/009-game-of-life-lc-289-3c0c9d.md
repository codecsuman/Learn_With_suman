---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-game-of-life-lc-289-3c0c9d2f81",
  "slug": "game-of-life-lc-289",
  "title": "Game of Life — LC 289",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 289,
  "sourceStartLine": 16724,
  "sourceEndLine": 16763,
  "sourceHeading": "Game of Life — LC 289"
}
---
### 21.9 Game of Life — LC 289


### Use two bits per cell:

- Lowest bit: old state.
- Second bit: new state.

```java
public void gameOfLife(int[][] board) {

    int m = board.length, n = board[0].length;

    for (int i = 0; i < m; i++) {

        for (int j = 0; j < n; j++) {

            int live = 0;

            for (int x = -1; x <= 1; x++) {

                for (int y = -1; y <= 1; y++) {

                    if (x == 0 && y == 0) continue;

                    int r = i+x, c = j+y;

                    if (r >= 0 && c >= 0 && r < m && c < n)
                        live += board[r][c] & 1;
                }
            }

            if (live == 3 ||
                (live == 2 && (board[i][j] & 1) == 1)) {

                board[i][j] |= 2;
            }
        }
    }

    for (int[] row : board)
        for (int j = 0; j < n; j++)
            row[j] >>= 1;
}
```

Time: O(mn). Space: O(1).
