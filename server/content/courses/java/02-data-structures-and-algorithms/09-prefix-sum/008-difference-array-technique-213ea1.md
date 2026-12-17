---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-prefix-sum-difference-array-technique-213ea15743",
  "slug": "difference-array-technique",
  "title": "Difference array technique",
  "order": 8,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 9771,
  "sourceEndLine": 9836,
  "sourceHeading": "Difference Array Technique"
}
---
### 9.8 Difference Array Technique

A difference array efficiently applies multiple range-update operations.

Suppose an array begins with five zeros.


### Updates:

Add 3 to indices [1,3]
Add 2 to indices [2,4]
Instead of updating every affected element immediately, mark only the start and end boundaries.
Formula for inclusive range update
diff[left] += value;

diff[right + 1] -= value;
Reconstruct the final result using prefix sum.

```java
static long[] rangeUpdates(int n, int[][] updates) {

    long[] diff = new long[n + 1];

    for (int[] update : updates) {

        int l = update[0];

        int r = update[1];

        int value = update[2];

        diff[l] += value;

        diff[r + 1] -= value;
    }

    long[] ans = new long[n];

    long current = 0;

    for (int i = 0; i < n; i++) {

        current += diff[i];

        ans[i] = current;
    }

    return ans;
}
```

Interactive range update
Apply inclusive range updates to an array of five zeros.Left1
Right3
Value
Apply range updateDifference array — includes sentinel index00
13
22
30
4-3
5-2
↓ Prefix accumulation
Final array00
13
25
35
42

### 2 range updates appliedClear


### For q updates on n elements:

- Brute force: O(nq).
- Difference array: O(n+q).
- Space: O(n).
Applications include range increments, overlapping bookings and interval coverage.
