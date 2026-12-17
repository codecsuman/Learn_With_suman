---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-floyd-warshall-algorithm-62e9d8787d",
  "slug": "floyd-warshall-algorithm",
  "title": "Floyd-Warshall algorithm",
  "order": 19,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14584,
  "sourceEndLine": 14609,
  "sourceHeading": "Floyd-Warshall Algorithm"
}
---
### 17.17 Floyd-Warshall Algorithm

All-pairs shortest paths.

```java
for (int k = 0; k < n; k++) {

    for (int i = 0; i < n; i++) {

        for (int j = 0; j < n; j++) {

            if (dist[i][k] != INF &&
                dist[k][j] != INF) {

                dist[i][j] = Math.min(
                    dist[i][j],
                    dist[i][k] + dist[k][j]
                );
            }
        }
    }
}
```

Initialize diagonal distances to 0, absent edges to a safe long INF sentinel, and parallel edges to their minimum weight.

A negative diagonal after processing indicates a negative cycle.

Time: O(V³). Space: O(V²).
Minimum Spanning Trees
An MST connects all vertices of a connected, undirected, weighted graph using the minimum total edge weight without cycles.
