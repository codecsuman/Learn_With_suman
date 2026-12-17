---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-queue-15-4-kth-largest-element-lc-215",
  "slug": "15-4-kth-largest-element-lc-215",
  "title": "15.4 Kth Largest Element — LC 215",
  "order": 17,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Heap and Priority Queue",
  "difficulty": "intermediate"
}
---
## 15.4 Kth Largest Element — LC 215

Maintain a min heap containing the largest `k` elements encountered so far.

```java
class Solution {

    public int findKthLargest(int[] nums, int k) {

        PriorityQueue<Integer> heap =
            new PriorityQueue<>();

        for (int num : nums) {

            heap.offer(num);

            if (heap.size() > k) {

                heap.poll();
            }
        }

        return heap.peek();
    }
}
```

```text
Input: [3,2,1,5,6,4], k = 2
Output: 5
```

Time O(n log(k+1)), space O(k).
