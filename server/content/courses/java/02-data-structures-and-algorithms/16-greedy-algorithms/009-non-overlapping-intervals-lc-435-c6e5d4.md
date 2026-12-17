---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-non-overlapping-intervals-lc-435-c6e5d4ee03",
  "slug": "non-overlapping-intervals-lc-435",
  "title": "Non-overlapping Intervals — LC 435",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 435,
  "sourceStartLine": 13961,
  "sourceEndLine": 13981,
  "sourceHeading": "Non-overlapping Intervals — LC 435"
}
---
### 16.9 Non-overlapping Intervals — LC 435

Sort by ending time. Keep compatible intervals, remove intervals that overlap.

```java
public int eraseOverlapIntervals(int[][] intervals) {

    Arrays.sort(intervals,
        Comparator.comparingInt(a -> a[1]));

    int end = Integer.MIN_VALUE;
    int removed = 0;

    for (int[] interval : intervals) {

        if (interval[0] < end)
            removed++;

        else end = interval[1];
    }

    return removed;
}
```

Time: O(n log n).
