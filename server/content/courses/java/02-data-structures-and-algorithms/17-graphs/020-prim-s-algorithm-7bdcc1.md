---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-prim-s-algorithm-7bdcc12581",
  "slug": "prim-s-algorithm",
  "title": "Prim's algorithm",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14610,
  "sourceEndLine": 14650,
  "sourceHeading": "Prim's Algorithm"
}
---
### 17.18 Prim&#x27;s Algorithm

Grow the MST from one vertex using the minimum-weight edge reaching an unvisited vertex.

```java
static long prim(List<List<Edge>> adj) {

    if (adj.isEmpty()) return 0;

    boolean[] seen = new boolean[adj.size()];

    PriorityQueue<Edge> pq = new PriorityQueue<>(
        Comparator.comparingInt(Edge::weight)
    );

    pq.offer(new Edge(0, 0));

    long total = 0;
    int used = 0;

    while (!pq.isEmpty()) {

        Edge edge = pq.poll();

        int u = edge.to();

        if (seen[u]) continue;

        seen[u] = true;
        total += edge.weight();
        used++;

        for (Edge e : adj.get(u)) {

            if (!seen[e.to()]) pq.offer(e);
        }
    }

    if (used != adj.size())
        throw new IllegalStateException("Disconnected graph");

    return total;
}
```

Time: O(E log E) using this priority queue. Space: O(V+E).
