---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-k-closest-points-to-origin-lc-973-f4e78b0b14",
  "slug": "k-closest-points-to-origin-lc-973",
  "title": "K Closest Points to Origin — LC 973",
  "order": 7,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 973,
  "sourceStartLine": 13652,
  "sourceEndLine": 13673,
  "sourceHeading": "K Closest Points to Origin — LC 973"
}
---
### 15.5 K Closest Points to Origin — LC 973

Distance comparison only needs squared distance, avoiding square roots.

```java
long dist(int[] p) {
    return (long) p[0] * p[0] + (long) p[1] * p[1];
}

public int[][] kClosest(int[][] points, int k) {

    PriorityQueue<int[]> pq =
        new PriorityQueue<>((a, b) -> Long.compare(dist(b), dist(a)));

    for (int[] p : points) {

        pq.offer(p);

        if (pq.size() > k)
            pq.poll();
    }

    return pq.toArray(new int[k][]);
}
```

Time: O(n log(k+1)). Space: O(k).
