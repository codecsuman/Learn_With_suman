---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-disjoint-set-union-1cb85b53a7",
  "slug": "disjoint-set-union",
  "title": "Disjoint Set Union",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 14651,
  "sourceEndLine": 14698,
  "sourceHeading": "Disjoint Set Union"
}
---
### 17.19 Disjoint Set Union

DSU (Union-Find) efficiently determines whether two vertices belong to the same connected component.

```java
class DSU {

    int[] parent, size;

    DSU(int n) {

        parent = new int[n];
        size = new int[n];

        for (int i = 0; i < n; i++) {

            parent[i] = i;
            size[i] = 1;
        }
    }

    int find(int x) {

        if (parent[x] != x)
            parent[x] = find(parent[x]);

        return parent[x];
    }

    boolean union(int a, int b) {

        a = find(a);
        b = find(b);

        if (a == b) return false;

        if (size[a] < size[b]) {

            int temp = a;
            a = b;
            b = temp;
        }

        parent[b] = a;

        size[a] += size[b];

        return true;
    }
}
```

Path compression and union by size give amortized O(α(V)) operations, which is extremely close to constant time for practical inputs.
