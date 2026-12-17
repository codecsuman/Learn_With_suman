# MODULE 17 — Graphs

## 17.1 Introduction

A graph consists of vertices and edges.

\[
G=(V,E)
\]

- `V` represents vertices.
- `E` represents edges.

```mermaid
flowchart LR
    A["0"] --- B["1"]
    A --- C["2"]
    B --- D["3"]
    C --- D
    D --- E["4"]
```

### Types of graphs

- Directed
- Undirected
- Weighted
- Unweighted
- Connected
- Disconnected
- Cyclic
- Acyclic
- Directed Acyclic Graph
- Bipartite

---

## 17.2 Adjacency Matrix

```java
int n = 5;

int[][] graph = new int[n][n];

graph[0][1] = 1;

graph[1][0] = 1;
```

Space O(V²).

Edge lookup O(1).

---

## 17.3 Adjacency List

```java
int n = 5;

List<List<Integer>> graph = new ArrayList<>();

for (int i = 0; i < n; i++) {

    graph.add(new ArrayList<>());
}

// Undirected edge
graph.get(0).add(1);
graph.get(1).add(0);

graph.get(0).add(2);
graph.get(2).add(0);
```

For a directed edge `0 → 1`, add only:

```java
graph.get(0).add(1);
```

### Comparison

| Feature | Matrix | List |
|---|---|---|
| Space | O(V²) | O(V+E) |
| Edge checking | O(1) | O(degree) |
| Neighbor traversal | O(V) | O(degree) |
| Best suited for | Dense graphs | Sparse graphs |

---

## 17.4 Breadth-First Search

BFS explores vertices level by level using a queue.

```java
static void bfs(
    List<List<Integer>> graph,
    int start
) {

    boolean[] visited = new boolean[graph.size()];

    Queue<Integer> queue = new ArrayDeque<>();

    queue.offer(start);

    visited[start] = true;

    while (!queue.isEmpty()) {

        int node = queue.poll();

        System.out.print(node + " ");

        for (int neighbor : graph.get(node)) {

            if (!visited[neighbor]) {

                visited[neighbor] = true;

                queue.offer(neighbor);
            }
        }
    }
}
```

Time O(V+E), space O(V).

### Applications

- Shortest paths in unweighted graphs
- Level-order traversal
- Multi-source spreading
- Connected components

---

## 17.5 Depth-First Search

DFS explores deeply before returning to earlier choices.

```java
static void dfs(
    int node,
    List<List<Integer>> graph,
    boolean[] visited
) {

    visited[node] = true;

    System.out.print(node + " ");

    for (int neighbor : graph.get(node)) {

        if (!visited[neighbor]) {

            dfs(neighbor, graph, visited);
        }
    }
}
```

Time O(V+E), space O(V).

For disconnected graphs, start a traversal from every remaining unvisited vertex.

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

---

## 17.7 Topological Sorting

A linear ordering of vertices where every directed edge `u → v` places `u` before `v`.

Applicable to directed acyclic graphs.

### Kahn's Algorithm

1. Calculate indegree.
2. Insert all zero-indegree nodes into a queue.
3. Remove a node.
4. Reduce indegrees of its neighbors.
5. Add newly available zero-indegree nodes.
6. Check whether all vertices were processed.

```java
static List<Integer> topologicalSort(
    int n,
    List<List<Integer>> graph
) {

    int[] indegree = new int[n];

    for (int i = 0; i < n; i++) {

        for (int neighbor : graph.get(i)) {

            indegree[neighbor]++;
        }
    }

    Queue<Integer> queue = new ArrayDeque<>();

    for (int i = 0; i < n; i++) {

        if (indegree[i] == 0) {

            queue.offer(i);
        }
    }

    List<Integer> result = new ArrayList<>();

    while (!queue.isEmpty()) {

        int node = queue.poll();

        result.add(node);

        for (int neighbor : graph.get(node)) {

            if (--indegree[neighbor] == 0) {

                queue.offer(neighbor);
            }
        }
    }

    if (result.size() != n) {

        return Collections.emptyList();
    }

    return result;
}
```

Time O(V+E).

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

---

## 17.9 Minimum Spanning Tree

An MST connects all vertices of a connected, weighted, undirected graph with minimum total edge weight.

It contains exactly `V - 1` edges.

### Prim's Algorithm

- Start from a vertex.
- Select the cheapest edge connecting a visited vertex to an unvisited vertex.
- Continue until all vertices are included.

### Kruskal's Algorithm

- Sort edges by weight.
- Choose the smallest available edge.
- Reject edges that create cycles.
- Use Disjoint Set Union.

---

## 17.10 Disjoint Set Union

DSU efficiently maintains connected components.

### Java implementation

```java
class DSU {

    private final int[] parent;
    private final int[] size;

    DSU(int n) {

        parent = new int[n];
        size = new int[n];

        for (int i = 0; i < n; i++) {

            parent[i] = i;

            size[i] = 1;
        }
    }

    public int find(int x) {

        if (parent[x] != x) {

            // Path compression
            parent[x] = find(parent[x]);
        }

        return parent[x];
    }

    public boolean union(int a, int b) {

        int rootA = find(a);

        int rootB = find(b);

        if (rootA == rootB) {

            return false;
        }

        // Union by size
        if (size[rootA] < size[rootB]) {

            int temp = rootA;
            rootA = rootB;
            rootB = temp;
        }

        parent[rootB] = rootA;

        size[rootA] += size[rootB];

        return true;
    }
}
```

Amortized complexity O(α(n)), which grows extremely slowly.

---

## 17.11 Advanced Graph Algorithms

| Topic | Core concept |
|---|---|
| Kosaraju's Algorithm | Two DFS passes with a reversed graph to find strongly connected components |
| Bridges | Edges whose removal increases the number of connected components |
| Articulation Points | Vertices whose removal increases the number of connected components |
| Discovery time | Time when a vertex is first visited |
| Low-link value | Earliest discovery time reachable through the DFS subtree and eligible back edges |

---

## 17.12 Graph Practice Problems

| Problem | Approach |
|---|---|
| LC 547 — Number of Provinces | Connected components using DFS or DSU |
| LC 200 — Number of Islands | Grid BFS or DFS |
| LC 733 — Flood Fill | DFS or BFS over matching colors |
| LC 994 — Rotting Oranges | Multi-source BFS |
| LC 785 — Is Graph Bipartite? | Two-coloring using BFS or DFS |
| LC 207 — Course Schedule | Directed cycle detection |
| LC 210 — Course Schedule II | Topological ordering |
| LC 743 — Network Delay Time | Dijkstra |
| LC 787 — Cheapest Flights Within K Stops | Bounded Bellman-Ford or state-aware shortest path |
| LC 127 — Word Ladder | BFS over one-character transformations |

**Important:** For LC 787, at most `k` stops means at most `k + 1` flight edges.
