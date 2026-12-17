---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-kosaraju-s-algorithm-703068f90e",
  "slug": "kosaraju-s-algorithm",
  "title": "Kosaraju's algorithm",
  "order": 26,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14837,
  "sourceEndLine": 14847,
  "sourceHeading": "Kosaraju's Algorithm"
}
---
### 17.24 Kosaraju&#x27;s Algorithm

Find strongly connected components (SCCs) in a directed graph.

A strongly connected component contains vertices mutually reachable from one another.
Three steps

### 1. DFS the original graph and record finishing order.


### 2. Reverse every edge to create the transpose graph.


### 3. Process vertices in reverse finishing order using DFS on the transpose.

Every new DFS in step 3 identifies one SCC.

Time: O(V+E). Space: O(V+E).
