---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-kth-largest-element-in-an-array-lc-215-04a1888984",
  "slug": "kth-largest-element-in-an-array-lc-215",
  "title": "Kth Largest Element in an Array — LC 215",
  "order": 5,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 215,
  "sourceStartLine": 13626,
  "sourceEndLine": 13642,
  "sourceHeading": "Kth Largest Element — LC 215"
}
---
### 15.3 Kth Largest Element — LC 215

Maintain a min heap containing the k largest values seen so far.

```java
public int findKthLargest(int[] nums, int k) {

    PriorityQueue<Integer> pq = new PriorityQueue<>();

    for (int num : nums) {

        pq.offer(num);

        if (pq.size() > k)
            pq.poll();
    }

    return pq.peek();
}
```

Time: O(n log(k+1)). Space: O(k).
