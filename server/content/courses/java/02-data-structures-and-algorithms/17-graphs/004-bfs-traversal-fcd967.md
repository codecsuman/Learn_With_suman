---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-bfs-traversal-fcd9679d5e",
  "slug": "bfs-traversal",
  "title": "BFS traversal",
  "order": 4,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14124,
  "sourceEndLine": 14155,
  "sourceHeading": "BFS Traversal"
}
---
### 17.2 BFS Traversal

Breadth-first search visits vertices layer by layer.

```java
static void bfs(List<List<Integer>> adj, int start) {

    boolean[] visited = new boolean[adj.size()];

    Queue<Integer> q = new ArrayDeque<>();

    q.offer(start);

    visited[start] = true;

    while (!q.isEmpty()) {

        int u = q.poll();

        System.out.print(u + " ");

        for (int v : adj.get(u)) {

            if (!visited[v]) {

                visited[v] = true;

                q.offer(v);
            }
        }
    }
}
```

Mark visited when enqueuing, not only when dequeuing, to avoid repeated insertions.

Time: O(V+E). Space: O(V).
