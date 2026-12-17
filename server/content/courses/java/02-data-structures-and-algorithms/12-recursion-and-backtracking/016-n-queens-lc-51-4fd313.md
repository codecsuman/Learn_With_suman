---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-n-queens-lc-51-4fd313f6f4",
  "slug": "n-queens-lc-51",
  "title": "N-Queens — LC 51",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 51,
  "sourceStartLine": 12650,
  "sourceEndLine": 12691,
  "sourceHeading": "N-Queens — LC 51"
}
---
### 12.14 N-Queens — LC 51

Place n queens where no two share a row, column or diagonal.
One valid solution for a 4 × 4 board.
void queens(int row, char[][] board,
            boolean[] cols, boolean[] d1,

```java
            boolean[] d2, List<List<String>> ans) {

    int n = board.length;

    if (row == n) {

        List<String> solution = new ArrayList<>();

        for (char[] line : board)
            solution.add(new String(line));

        ans.add(solution);

        return;
    }

    for (int col = 0; col < n; col++) {

        int a = row - col + n - 1;
        int b = row + col;

        if (cols[col] || d1[a] || d2[b]) continue;

        board[row][col] = 'Q';

        cols[col] = d1[a] = d2[b] = true;

        queens(row + 1, board, cols, d1, d2, ans);

        board[row][col] = '.';

        cols[col] = d1[a] = d2[b] = false;
    }
}
```

Initialize the board with dots, columns of length n and diagonal arrays of length 2*n-1.

The search has factorial-scale worst-case branching. Copying each solution takes O(n²).
