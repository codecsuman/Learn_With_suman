---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-4-breadth-first-search",
  "slug": "17-4-breadth-first-search",
  "title": "17.4 Breadth-First Search",
  "order": 32,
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
