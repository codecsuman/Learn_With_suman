---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-is-graph-bipartite-lc-785-27c71ed1c1",
  "slug": "is-graph-bipartite-lc-785",
  "title": "Is Graph Bipartite? — LC 785",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 785,
  "sourceStartLine": 14390,
  "sourceEndLine": 14428,
  "sourceHeading": "Is Graph Bipartite? — LC 785"
}
---
### 17.10 Is Graph Bipartite? — LC 785

A graph is bipartite if its vertices can be assigned two colors such that adjacent vertices always have different colors.

```java
public boolean isBipartite(int[][] graph) {

    int[] color = new int[graph.length];

    for (int i = 0; i < graph.length; i++) {

        if (color[i] != 0) continue;

        Queue<Integer> q = new ArrayDeque<>();

        q.offer(i);
        color[i] = 1;

        while (!q.isEmpty()) {

            int u = q.poll();

            for (int v : graph[u]) {

                if (color[v] == color[u])
                    return false;

                if (color[v] == 0) {

                    color[v] = -color[u];

                    q.offer(v);
                }
            }
        }
    }

    return true;
}
```

An undirected graph is bipartite exactly when it contains no odd-length cycle.

Time: O(V+E). Space: O(V).
