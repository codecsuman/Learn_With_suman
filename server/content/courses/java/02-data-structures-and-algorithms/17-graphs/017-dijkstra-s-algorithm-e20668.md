---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-dijkstra-s-algorithm-e20668ffd0",
  "slug": "dijkstra-s-algorithm",
  "title": "Dijkstra's algorithm",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14487,
  "sourceEndLine": 14541,
  "sourceHeading": "Dijkstra's Algorithm"
}
---
### 17.15 Dijkstra&#x27;s Algorithm

Dijkstra finds shortest paths from one source in a graph with nonnegative edge weights.
record Edge(int to, int weight) {}

record State(int node, long distance) {}


```java
static long[] dijkstra(List<List<Edge>> adj, int source) {

    long[] dist = new long[adj.size()];

    Arrays.fill(dist, Long.MAX_VALUE);

    dist[source] = 0;

    PriorityQueue<State> pq = new PriorityQueue<>(
        Comparator.comparingLong(State::distance)
    );

    pq.offer(new State(source, 0));

    while (!pq.isEmpty()) {

        State s = pq.poll();

        int u = s.node();

        if (s.distance() != dist[u]) continue;

        for (Edge e : adj.get(u)) {

            long newDist = dist[u] + e.weight();

            if (newDist < dist[e.to()]) {

                dist[e.to()] = newDist;

                pq.offer(new State(e.to(), newDist));
            }
        }
    }

    return dist;
}
```

Time: O((V+E) log(V+E)) for this lazy-priority-queue implementation. Conventionally expressed as O(E log V) for connected simple graphs.
Relaxation formula

```text
\[
dist[v]=\min(dist[v],dist[u]+weight(u,v))
\]
```

Dijkstra dry run
Directed edges: 0→1, 0→2, 2→1, 1→3, 2→3. Source = 0.Node 00
Node 1∞
Node 2∞
Node 3∞
Initialize source distance to zero.
ResetNext relaxation
