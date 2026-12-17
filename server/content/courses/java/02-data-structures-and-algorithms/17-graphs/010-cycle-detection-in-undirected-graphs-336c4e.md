---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-cycle-detection-in-undirected-graphs-336c4ec205",
  "slug": "cycle-detection-in-undirected-graphs",
  "title": "Cycle detection in undirected graphs",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14339,
  "sourceEndLine": 14362,
  "sourceHeading": "Cycle Detection in Undirected Graphs"
}
---
### 17.8 Cycle Detection in Undirected Graphs

DFS must ignore the edge returning to the parent.
boolean cycle(int u, int parent,

```java
              List<List<Integer>> adj, boolean[] seen) {

    seen[u] = true;

    for (int v : adj.get(u)) {

        if (!seen[v]) {

            if (cycle(v, u, adj, seen)) return true;

        } else if (v != parent) {

            return true;
        }
    }

    return false;
}
```

This assumes a simple graph without parallel edges. For a multigraph, track parent edge identity.

Time: O(V+E). Space: O(V).
