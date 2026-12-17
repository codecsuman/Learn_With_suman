---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-topological-sorting-b0994f5771",
  "slug": "topological-sorting",
  "title": "Topological sorting",
  "order": 13,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14429,
  "sourceEndLine": 14437,
  "sourceHeading": "Topological Sorting"
}
---
### 17.11 Topological Sorting

Topological sorting arranges vertices of a directed acyclic graph (DAG) so that every edge goes from an earlier vertex to a later vertex.


### Applications:

- Course prerequisites.
- Build dependencies.
- Package managers.
- Task scheduling.
DFS-based version: visit descendants first, then push each completed vertex into a result stack. Reverse finishing order after verifying that the graph is acyclic.
