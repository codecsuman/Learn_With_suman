---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-9-minimum-spanning-tree",
  "slug": "17-9-minimum-spanning-tree",
  "title": "17.9 Minimum Spanning Tree",
  "order": 37,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Graphs",
  "difficulty": "intermediate"
}
---
## 17.9 Minimum Spanning Tree

An MST connects all vertices of a connected, weighted, undirected graph with minimum total edge weight.

It contains exactly `V - 1` edges.

### Prim's Algorithm

- Start from a vertex.
- Select the cheapest edge connecting a visited vertex to an unvisited vertex.
- Continue until all vertices are included.

### Kruskal's Algorithm

- Sort edges by weight.
- Choose the smallest available edge.
- Reject edges that create cycles.
- Use Disjoint Set Union.
