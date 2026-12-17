---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-cycle-detection-in-directed-graphs-c67ef796be",
  "slug": "cycle-detection-in-directed-graphs",
  "title": "Cycle detection in directed graphs",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14363,
  "sourceEndLine": 14389,
  "sourceHeading": "Cycle Detection in Directed Graphs"
}
---
### 17.9 Cycle Detection in Directed Graphs


### Use three states:

- 0: unvisited.
- 1: currently in recursion stack.
- 2: fully processed.
boolean cycleDirected(int u, List&lt;List&lt;Integer&gt;&gt; adj,

```java
                      int[] state) {

    state[u] = 1;

    for (int v : adj.get(u)) {

        if (state[v] == 1) return true;

        if (state[v] == 0 &&
            cycleDirected(v, adj, state))

            return true;
    }

    state[u] = 2;

    return false;
}
```

An edge to a currently active vertex proves a directed cycle.

Time: O(V+E). Space: O(V).
