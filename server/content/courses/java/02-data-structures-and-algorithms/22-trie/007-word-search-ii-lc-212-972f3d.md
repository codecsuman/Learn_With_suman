---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-trie-word-search-ii-lc-212-972f3d5720",
  "slug": "word-search-ii-lc-212",
  "title": "Word Search II — LC 212",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 212,
  "sourceStartLine": 16994,
  "sourceEndLine": 17026,
  "sourceHeading": "Word Search II — LC 212"
}
---
### 22.7 Word Search II — LC 212

Combines trie and grid backtracking.
Approach

### 1. Build a trie from dictionary words.


### 2. Start DFS from each grid cell.


### 3. Move through trie children based on the character.


### 4. Stop immediately when no corresponding prefix exists.


### 5. On reaching a word-ending node, save the word.


### 6. Clear that terminal marker to prevent duplicate output.


### 7. Restore the visited grid cell after recursion.


### A useful node structure for this problem is:


```java
class WordNode {

    WordNode[] children = new WordNode[26];

    String word;
}
```


### During DFS:

WordNode next = node.children[board[r][c] - &#x27;a&#x27;];


```java
if (next == null) return;

if (next.word != null) {

    ans.add(next.word);

    next.word = null;
}
```

Then mark the board cell temporarily, recursively explore four directions with next, and restore the cell.

Trie pruning avoids running a full independent Word Search for every dictionary word.

Worst-case search remains exponential in maximum word length, with significant practical pruning.
