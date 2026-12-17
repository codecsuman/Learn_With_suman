---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-adjacency-list-and-matrix-1ed69b04fe",
  "slug": "adjacency-list-and-matrix",
  "title": "Adjacency list and matrix",
  "order": 2,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14093,
  "sourceEndLine": 14123,
  "sourceHeading": "Graph Representation, Adjacency List and Matrix"
}
---
### 17.1 Graph Representation, Adjacency List and Matrix


### A graph consists of:

- Vertices V.
- Edges E.
- Optional edge weights.
- Optional edge directions.
Undirected graph
Edges work both ways.
Directed graph
Edges follow a direction.
Adjacency list

```java
List<List<Integer>> adj = new ArrayList<>();

for (int i = 0; i < V; i++)
    adj.add(new ArrayList<>());

// Undirected edge: u -- v
adj.get(u).add(v);
adj.get(v).add(u);
```

For a directed edge, insert only u → v.
Adjacency matrix

```java
int[][] graph = new int[V][V];

```

graph[u][v] = 1;
graph[v][u] = 1;

| Feature | Adjacency list | Adjacency matrix |
| --- | --- | --- |
| Storage | O(V+E) | O(V²) |
| Test whether edge exists | O(degree), ordinarily | O(1) |
| Enumerate neighbors | O(degree) | O(V) |
| Recommended | Sparse graphs | Dense graphs / direct edge lookup |

For weighted graphs, store (destination, weight) pairs.
