---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-heap-and-priority-q-sliding-window-median-lc-480-33daaa3ea0",
  "slug": "sliding-window-median-lc-480",
  "title": "Sliding Window Median — LC 480",
  "order": 12,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 480,
  "sourceStartLine": 13768,
  "sourceEndLine": 13784,
  "sourceHeading": "Sliding Window Median — LC 480"
}
---
### 15.10 Sliding Window Median — LC 480

Unlike data-stream median, elements must also be removed when they exit the window.


### A convenient Java approach uses two TreeMap&lt;Integer,Integer&gt; frequency multisets:

- low: smaller half, with lastKey() as maximum.
- high: larger half, with firstKey() as minimum.
- Maintain the current sizes, counting duplicates.
- Insert and remove in O(log k), then rebalance.

### For each full window:

double median = k % 2 == 1
    ? low.lastKey()
    : ((double) low.lastKey() + high.firstKey()) / 2;
Maintain low&#x27;s size as either equal to high&#x27;s size or one larger.

Time: O(n log(k+1)). Space: O(k).

A dual-heap implementation is also possible using lazy deletion, but stale elements require careful memory management.
