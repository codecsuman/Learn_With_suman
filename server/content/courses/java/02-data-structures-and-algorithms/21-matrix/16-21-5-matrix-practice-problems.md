---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-matrix-21-5-matrix-practice-problems",
  "slug": "21-5-matrix-practice-problems",
  "title": "21.5 Matrix Practice Problems",
  "order": 16,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Matrix",
  "difficulty": "intermediate"
}
---
## 21.5 Matrix Practice Problems

| Problem | Approach | Time |
|---|---|---|
| LC 54 — Spiral Matrix | Maintain top, bottom, left and right boundaries | O(mn) |
| LC 73 — Set Matrix Zeroes | Use first row and column as markers | O(mn) |
| LC 74 — Search a 2D Matrix | Binary search on flattened indices | O(log(mn)) |
| LC 240 — Search a 2D Matrix II | Start from top-right or bottom-left | O(m+n) |
| LC 289 — Game of Life | Encode old and new states separately | O(mn) |
| LC 85 — Maximal Rectangle | Convert each row into histogram heights | O(mn) |

### Important difference between LC 74 and LC 240

- LC 74 provides globally ordered rows that support flattened binary search.
- LC 240 sorts each row and column independently. Use staircase search.
