---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-8-shortest-path-algorithms",
  "slug": "17-8-shortest-path-algorithms",
  "title": "17.8 Shortest Path Algorithms",
  "order": 36,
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
## 17.8 Shortest Path Algorithms

| Algorithm | Applicable graph | Time |
|---|---|---|
| BFS | Unweighted | O(V+E) |
| Dijkstra | Non-negative weights | O((V+E) log V) with standard binary-heap bounds |
| Bellman-Ford | Negative edges allowed | O(VE) |
| Floyd-Warshall | All-pairs shortest paths | O(V³) |

### Dijkstra's Algorithm

Maintain the shortest known distance to each vertex.

Use a min heap to process the nearest available vertex.

The main operation is relaxation.

```java
if (dist[u] + weight < dist[v]) {

    dist[v] = dist[u] + weight;
}
```

### Bellman-Ford Algorithm

Relax all edges up to `V - 1` times.

An additional successful relaxation indicates a reachable negative-weight cycle, assuming reachable-distance checks are performed.

### Floyd-Warshall Algorithm

Try each vertex as an intermediate vertex.

```java
for (int k = 0; k < n; k++) {

    for (int i = 0; i < n; i++) {

        for (int j = 0; j < n; j++) {

            if (dist[i][k] != INF && dist[k][j] != INF) {

                dist[i][j] = Math.min(
                    dist[i][j],
                    dist[i][k] + dist[k][j]
                );
            }
        }
    }
}
```

Use a suitable numeric type and infinity value to avoid overflow.
