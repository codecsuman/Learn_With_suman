---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-find-median-from-data-stream-lc-295-08aa168fb4",
  "slug": "find-median-from-data-stream-lc-295",
  "title": "Find Median from Data Stream — LC 295",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 295,
  "sourceStartLine": 13722,
  "sourceEndLine": 13761,
  "sourceHeading": "Find Median from Data Stream — LC 295"
}
---
### 15.8 Find Median from Data Stream — LC 295

Use two heaps.
- Max heap stores the smaller half.
- Min heap stores the larger half.
- Their sizes differ by at most one.

```java
class MedianFinder {

    PriorityQueue<Integer> left =
        new PriorityQueue<>(Comparator.reverseOrder());

    PriorityQueue<Integer> right = new PriorityQueue<>();

    public void addNum(int num) {

        left.offer(num);

        right.offer(left.poll());

        if (right.size() > left.size())
            left.offer(right.poll());
    }

    public double findMedian() {

        if (left.size() > right.size())
            return left.peek();

        return ((double) left.peek() + right.peek()) / 2;
    }
}
```

Two-heap median simulation
Max heap — lower half4
Root4, 2
Min heap — upper half5
Root5, 10
Add numberReset
Current median
4.5
Values are displayed in sorted half order for clarity, rather than their actual heap-array arrangement.
Insertion: O(log n). Median query: O(1). Space: O(n).
