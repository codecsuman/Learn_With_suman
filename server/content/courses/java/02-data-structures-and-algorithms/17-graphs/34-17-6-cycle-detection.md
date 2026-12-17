---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-6-cycle-detection",
  "slug": "17-6-cycle-detection",
  "title": "17.6 Cycle Detection",
  "order": 34,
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
## 17.6 Cycle Detection

### Undirected graph

Use DFS with a parent parameter.

A visited neighbor different from the parent indicates a cycle in a simple undirected graph.

### Directed graph

Maintain three states.

| State | Meaning |
|---|---|
| 0 | Unvisited |
| 1 | Currently being explored |
| 2 | Completely processed |

An edge reaching a node in state `1` indicates a cycle.
