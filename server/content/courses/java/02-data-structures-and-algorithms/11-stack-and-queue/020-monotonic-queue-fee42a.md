---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-monotonic-queue-fee42a133b",
  "slug": "monotonic-queue",
  "title": "Monotonic queue",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 12249,
  "sourceEndLine": 12266,
  "sourceHeading": "Monotonic Queue"
}
---
### 11.21 Monotonic Queue

A monotonic queue uses a deque to maintain candidates in monotonic order.


### The main technique is:

while (!deque.isEmpty() &amp;&amp;
       nums[deque.peekLast()] &lt;= nums[i]) {


```java
    deque.pollLast();
}

deque.offerLast(i);
```

Remove indices that leave the window from the front.


### Applications:

- Sliding Window Maximum — LC 239.
- Sliding-window minimum.
- Shortest Subarray with Sum at Least K — LC 862, using prefix sums and a monotonic deque.
- Certain optimized dynamic programming transitions.
