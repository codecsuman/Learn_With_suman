---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-greedy-algorithms-merge-intervals-lc-56-c7e7b15805",
  "slug": "merge-intervals-lc-56",
  "title": "Merge Intervals — LC 56",
  "order": 10,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 56,
  "sourceStartLine": 13982,
  "sourceEndLine": 14008,
  "sourceHeading": "Merge Intervals — LC 56"
}
---
### 16.10 Merge Intervals — LC 56

Sort by start time, then combine overlapping intervals.

```java
public int[][] merge(int[][] intervals) {

    Arrays.sort(intervals,
        Comparator.comparingInt(a -> a[0]));

    List<int[]> ans = new ArrayList<>();

    for (int[] current : intervals) {

        if (ans.isEmpty() ||
            ans.get(ans.size() - 1)[1] < current[0]) {

            ans.add(current.clone());

        } else {

            int[] last = ans.get(ans.size() - 1);

            last[1] = Math.max(last[1], current[1]);
        }
    }

    return ans.toArray(new int[0][]);
}
```

Time: O(n log n).
