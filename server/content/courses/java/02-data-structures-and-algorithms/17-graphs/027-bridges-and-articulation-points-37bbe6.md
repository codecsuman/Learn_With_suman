---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-bridges-and-articulation-points-37bbe6b462",
  "slug": "bridges-and-articulation-points",
  "title": "Bridges and articulation points",
  "order": 27,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14848,
  "sourceEndLine": 14911,
  "sourceHeading": "Bridges and Articulation Points"
}
---
### 17.25 Bridges and Articulation Points

A bridge is an edge whose removal increases the number of connected components.

An articulation point is a vertex whose removal increases the number of connected components.

Use DFS discovery times tin[] and lowest reachable discovery times low[].

```java
void dfs(int u, int parent) {

    seen[u] = true;

    tin[u] = low[u] = timer++;

    int children = 0;

    for (int v : adj.get(u)) {

        if (v == parent) continue;

        if (seen[v]) {

            low[u] = Math.min(low[u], tin[v]);

        } else {

            dfs(v, u);

            low[u] = Math.min(low[u], low[v]);

            if (low[v] > tin[u]) {

                // Edge u-v is a bridge
                bridges.add(new int[]{u, v});
            }

            if (parent != -1 && low[v] >= tin[u]) {

                articulation[u] = true;
            }

            children++;
        }
    }

    if (parent == -1 && children > 1) {

        articulation[u] = true;
    }
}
```

Initialize the arrays and fields, call the helper from every unvisited node, and use edge identifiers rather than just the parent vertex if parallel edges are allowed.

Time: O(V+E).
Graph algorithm comparison

| Algorithm | Purpose | Complexity |
| --- | --- | --- |
| BFS | Unweighted shortest path | O(V+E) |
| DFS | Connectivity and exploration | O(V+E) |
| Kahn | DAG ordering | O(V+E) |
| Dijkstra | Nonnegative shortest paths | O((V+E) log(V+E)) |
| Bellman-Ford | Negative edges | O(VE) |
| Floyd-Warshall | All-pairs shortest path | O(V³) |
| Prim | Minimum spanning tree | O(E log E) |
| Kruskal | Minimum spanning tree | O(E log E) |
| DSU | Component management | O(α(V)) amortized |
| Kosaraju | Strongly connected components | O(V+E) |
| Low-link DFS | Bridges and articulation points | O(V+E) |
