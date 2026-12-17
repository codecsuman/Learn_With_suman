---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-3-adjacency-list",
  "slug": "17-3-adjacency-list",
  "title": "17.3 Adjacency List",
  "order": 31,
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
