---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-5-depth-first-search",
  "slug": "17-5-depth-first-search",
  "title": "17.5 Depth-First Search",
  "order": 33,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Graphs",
  "difficulty": "beginner"
}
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
