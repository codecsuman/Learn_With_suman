---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-word-search-lc-79-bf756d6455",
  "slug": "word-search-lc-79",
  "title": "Word Search — LC 79",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 79,
  "sourceStartLine": 12610,
  "sourceEndLine": 12640,
  "sourceHeading": "Word Search — LC 79"
}
---
### 12.12 Word Search — LC 79

Search for a word by moving horizontally or vertically through a grid without reusing a cell.
boolean search(char[][] board, String word,

```java
               int r, int c, int i) {

    if (r < 0 || c < 0 ||
        r >= board.length || c >= board[0].length ||
        board[r][c] != word.charAt(i)) {

        return false;
    }

    if (i == word.length() - 1) return true;

    char old = board[r][c];

    board[r][c] = '#';

    boolean found =
        search(board, word, r + 1, c, i + 1) ||
        search(board, word, r - 1, c, i + 1) ||
        search(board, word, r, c + 1, i + 1) ||
        search(board, word, r, c - 1, i + 1);

    board[r][c] = old;

    return found;
}
```

Call this helper from every matrix cell. The # marker is safe under the problem&#x27;s letter-only constraints.

Time: O(rows × columns × 3ᴸ) upper-bound style, with four choices for the first move and at most three non-revisiting choices subsequently. Space: O(L).
