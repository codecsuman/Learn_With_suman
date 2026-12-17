---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-bellman-ford-algorithm-6190b75094",
  "slug": "bellman-ford-algorithm",
  "title": "Bellman-Ford algorithm",
  "order": 18,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14542,
  "sourceEndLine": 14583,
  "sourceHeading": "Bellman-Ford Algorithm"
}
---
### 17.16 Bellman-Ford Algorithm

Supports negative edge weights and detects negative cycles reachable from the source.

```java
static long[] bellmanFord(int n, int[][] edges, int src) {

    long inf = Long.MAX_VALUE / 4;

    long[] dist = new long[n];

    Arrays.fill(dist, inf);

    dist[src] = 0;

    for (int i = 0; i < n - 1; i++) {

        boolean changed = false;

        for (int[] e : edges) {

            int u = e[0], v = e[1], w = e[2];

            if (dist[u] != inf &&
                dist[u] + w < dist[v]) {

                dist[v] = dist[u] + w;
                changed = true;
            }
        }

        if (!changed) break;
    }

    for (int[] e : edges) {

        if (dist[e[0]] != inf &&
            dist[e[0]] + e[2] < dist[e[1]])

            throw new IllegalStateException("Negative cycle");
    }

    return dist;
}
```

Time: O(VE). Space: O(V).
