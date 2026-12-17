---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backtracking-12-9-recursion-and-backtracking-problems",
  "slug": "12-9-recursion-and-backtracking-problems",
  "title": "12.9 Recursion and Backtracking Problems",
  "order": 29,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Recursion and Backtracking",
  "difficulty": "intermediate"
}
---
## 12.9 Recursion and Backtracking Problems

| Problem | Core logic |
|---|---|
| LC 90 — Subsets II | Sort and skip duplicate choices at the same depth |
| LC 47 — Permutations II | Sort, use visited array and duplicate rule |
| LC 39 — Combination Sum | Reuse current candidate |
| LC 40 — Combination Sum II | Move to next index and skip duplicates |
| LC 22 — Generate Parentheses | Track opening and closing counts |
| LC 17 — Phone Letter Combinations | Map digits to letters and explore |
| LC 131 — Palindrome Partitioning | Choose only palindrome substrings |
| LC 79 — Word Search | DFS with temporary visited marking |
| Rat in a Maze | Explore valid directions and restore visited cells |
| LC 51 — N-Queens | Track occupied columns and diagonals |
| LC 37 — Sudoku Solver | Try valid digits and undo incorrect choices |
| LC 140 — Word Break II | Dictionary matching, recursion and memoization |

### Important differences

| Problem | Next recursive index |
|---|---|
| Subsets | `i + 1` |
| Combination Sum | `i` |
| Combination Sum II | `i + 1` |
| Permutations | Explore all unused indices |

### Duplicate skipping

```java
if (i > start && nums[i] == nums[i - 1]) {
    continue;
}
```

Use this pattern after sorting for problems such as Subsets II and Combination Sum II.
