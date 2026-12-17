---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-last-stone-weight-lc-1046-1d1251f54a",
  "slug": "last-stone-weight-lc-1046",
  "title": "Last Stone Weight — LC 1046",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 1046,
  "sourceStartLine": 13674,
  "sourceEndLine": 13693,
  "sourceHeading": "Last Stone Weight — LC 1046"
}
---
### 15.6 Last Stone Weight — LC 1046


```java
public int lastStoneWeight(int[] stones) {

    PriorityQueue<Integer> pq =
        new PriorityQueue<>(Comparator.reverseOrder());

    for (int stone : stones) pq.offer(stone);

    while (pq.size() > 1) {

        int a = pq.poll();

        int b = pq.poll();

        if (a != b) pq.offer(a - b);
    }

    return pq.isEmpty() ? 0 : pq.peek();
}
```

Time: O(n log n). Space: O(n).
