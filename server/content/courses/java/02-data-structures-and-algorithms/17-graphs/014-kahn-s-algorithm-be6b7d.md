---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-kahn-s-algorithm-be6b7d62a4",
  "slug": "kahn-s-algorithm",
  "title": "Kahn's algorithm",
  "order": 14,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14438,
  "sourceEndLine": 14472,
  "sourceHeading": "Kahn's Algorithm"
}
---
### 17.12 Kahn&#x27;s Algorithm

Kahn&#x27;s algorithm uses BFS and indegrees.

```java
static List<Integer> topoSort(List<List<Integer>> adj) {

    int n = adj.size();

    int[] indegree = new int[n];

    for (List<Integer> edges : adj)
        for (int v : edges)
            indegree[v]++;

    Queue<Integer> q = new ArrayDeque<>();

    for (int i = 0; i < n; i++)
        if (indegree[i] == 0) q.offer(i);

    List<Integer> order = new ArrayList<>();

    while (!q.isEmpty()) {

        int u = q.poll();

        order.add(u);

        for (int v : adj.get(u)) {

            if (--indegree[v] == 0)
                q.offer(v);
        }
    }

    return order;
}
```

If fewer than V vertices are returned, there is a cycle.
