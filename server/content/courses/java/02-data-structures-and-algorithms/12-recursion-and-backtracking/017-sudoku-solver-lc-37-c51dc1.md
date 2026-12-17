---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-sudoku-solver-lc-37-c51dc16331",
  "slug": "sudoku-solver-lc-37",
  "title": "Sudoku Solver — LC 37",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 37,
  "sourceStartLine": 12692,
  "sourceEndLine": 12733,
  "sourceHeading": "Sudoku Solver — LC 37"
}
---
### 12.15 Sudoku Solver — LC 37


```java
boolean solve(char[][] board) {

    for (int r = 0; r < 9; r++) {

        for (int c = 0; c < 9; c++) {

            if (board[r][c] != '.') continue;

            for (char d = '1'; d <= '9'; d++) {

                if (!valid(board, r, c, d)) continue;

                board[r][c] = d;

                if (solve(board)) return true;

                board[r][c] = '.';
            }

            return false;
        }
    }

    return true;
}

boolean valid(char[][] b, int r, int c, char d) {

    for (int i = 0; i < 9; i++) {

        if (b[r][i] == d || b[i][c] == d)
            return false;

        if (b[3 * (r / 3) + i / 3]
             [3 * (c / 3) + i % 3] == d)
            return false;
    }

    return true;
}
```

Worst-case upper bound: O(9ᴱ), where E is the number of empty cells.
