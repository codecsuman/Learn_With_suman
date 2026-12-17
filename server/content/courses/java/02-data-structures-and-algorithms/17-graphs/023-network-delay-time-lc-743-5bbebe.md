---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-network-delay-time-lc-743-5bbebe544c",
  "slug": "network-delay-time-lc-743",
  "title": "Network Delay Time — LC 743",
  "order": 23,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 743,
  "sourceStartLine": 14727,
  "sourceEndLine": 14743,
  "sourceHeading": "Network Delay Time — LC 743"
}
---
### 17.21 Network Delay Time — LC 743

Apply Dijkstra to the directed weighted graph.

Vertices are numbered from 1 to n. Convert them into zero-based indices when constructing the adjacency list.


### After computing distances:


```java
long max = 0;

for (long d : dist) {

    if (d == Long.MAX_VALUE) return -1;

    max = Math.max(max, d);
}

return (int) max;
```

The answer is the maximum shortest-path distance from the starting node.
