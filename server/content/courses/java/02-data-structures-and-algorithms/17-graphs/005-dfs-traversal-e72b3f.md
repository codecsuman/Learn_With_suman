---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-dfs-traversal-e72b3fe73c",
  "slug": "dfs-traversal",
  "title": "DFS traversal",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14156,
  "sourceEndLine": 14183,
  "sourceHeading": "DFS Traversal"
}
---
### 17.3 DFS Traversal

Depth-first search explores a branch as far as possible before backtracking.
static void dfs(int u, List&lt;List&lt;Integer&gt;&gt; adj,

```java
                boolean[] visited) {

    visited[u] = true;

    System.out.print(u + " ");

    for (int v : adj.get(u)) {

        if (!visited[v]) {

            dfs(v, adj, visited);
        }
    }
}
```

To traverse a disconnected graph, start BFS or DFS from every unvisited vertex.

Time: O(V+E). Space: O(V).
BFS vs DFS
BFSDFS
Visited order: 0ResetVisit next

| BFS | DFS |
| --- | --- |
| Queue | Recursion or stack |
| Layer-wise | Depth-wise |
| Unweighted shortest path | Connectivity and dependency analysis |
| Useful for multi-source spreading | Useful for cycles, SCCs and backtracking |
