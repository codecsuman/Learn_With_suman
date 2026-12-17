---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-7-topological-sorting",
  "slug": "17-7-topological-sorting",
  "title": "17.7 Topological Sorting",
  "order": 35,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Graphs",
  "difficulty": "intermediate"
}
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
