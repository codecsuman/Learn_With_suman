---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-17-10-disjoint-set-union",
  "slug": "17-10-disjoint-set-union",
  "title": "17.10 Disjoint Set Union",
  "order": 38,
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
## 17.10 Disjoint Set Union

DSU efficiently maintains connected components.

### Java implementation

```java
class DSU {

    private final int[] parent;
    private final int[] size;

    DSU(int n) {

        parent = new int[n];
        size = new int[n];

        for (int i = 0; i < n; i++) {

            parent[i] = i;

            size[i] = 1;
        }
    }

    public int find(int x) {

        if (parent[x] != x) {

            // Path compression
            parent[x] = find(parent[x]);
        }

        return parent[x];
    }

    public boolean union(int a, int b) {

        int rootA = find(a);

        int rootB = find(b);

        if (rootA == rootB) {

            return false;
        }

        // Union by size
        if (size[rootA] < size[rootB]) {

            int temp = rootA;
            rootA = rootB;
            rootB = temp;
        }

        parent[rootB] = rootA;

        size[rootA] += size[rootB];

        return true;
    }
}
```

Amortized complexity O(α(n)), which grows extremely slowly.
