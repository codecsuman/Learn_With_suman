---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-graphs-cheapest-flights-within-k-stops-lc-787-5cecbff80e",
  "slug": "cheapest-flights-within-k-stops-lc-787",
  "title": "Cheapest Flights Within K Stops — LC 787",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 787,
  "sourceStartLine": 14744,
  "sourceEndLine": 14778,
  "sourceHeading": "Cheapest Flights Within K Stops — LC 787"
}
---
### 17.22 Cheapest Flights Within K Stops — LC 787

At most k intermediate stops means at most k+1 flight edges.

Use bounded Bellman-Ford relaxation. Every round must read distances from the previous round.
public int findCheapestPrice(int n, int[][] flights,

```java
                             int src, int dst, int k) {

    long inf = Long.MAX_VALUE / 4;

    long[] dist = new long[n];

    Arrays.fill(dist, inf);

    dist[src] = 0;

    for (int i = 0; i <= k; i++) {

        long[] next = dist.clone();

        for (int[] e : flights) {

            if (dist[e[0]] != inf) {

                next[e[1]] = Math.min(
                    next[e[1]], dist[e[0]] + e[2]
                );
            }
        }

        dist = next;
    }

    return dist[dst] == inf ? -1 : (int) dist[dst];
}
```

Time: O((k+1)(V+E)). Space: O(V).
