---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-kruskal-s-algorithm-1b9c71fc13",
  "slug": "kruskal-s-algorithm",
  "title": "Kruskal's algorithm",
  "order": 21,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14699,
  "sourceEndLine": 14726,
  "sourceHeading": "Kruskal's Algorithm"
}
---
### 17.20 Kruskal&#x27;s Algorithm

Sort all edges by weight and use DSU to avoid cycles.

```java
static long kruskal(int V, int[][] edges) {

    Arrays.sort(edges,
        Comparator.comparingInt(e -> e[2]));

    DSU dsu = new DSU(V);

    long total = 0;
    int used = 0;

    for (int[] e : edges) {

        if (dsu.union(e[0], e[1])) {

            total += e[2];

            if (++used == V - 1) break;
        }
    }

    if (V > 0 && used != V - 1)
        throw new IllegalStateException("Disconnected graph");

    return total;
}
```

Time: O(E log E).
