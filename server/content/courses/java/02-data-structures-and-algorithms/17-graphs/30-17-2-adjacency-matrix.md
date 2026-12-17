---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-2-adjacency-matrix",
  "slug": "17-2-adjacency-matrix",
  "title": "17.2 Adjacency Matrix",
  "order": 30,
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
## 17.2 Adjacency Matrix

```java
int n = 5;

int[][] graph = new int[n][n];

graph[0][1] = 1;

graph[1][0] = 1;
```

Space O(V²).

Edge lookup O(1).
