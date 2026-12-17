---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-recursion-and-backt-rat-in-a-maze-ca99010f49",
  "slug": "rat-in-a-maze",
  "title": "Rat in a Maze",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 12641,
  "sourceEndLine": 12649,
  "sourceHeading": "Rat in a Maze"
}
---
### 12.13 Rat in a Maze

Use the same four-direction backtracking approach.
- Start at (0,0).
- Only visit open cells.
- Mark visited cells.
- Append the selected direction D, L, R or U.
- Save the path when the destination is reached.
- Unmark the cell when backtracking.
A standard n × n implementation has exponential worst-case complexity, since it may enumerate many simple paths.
