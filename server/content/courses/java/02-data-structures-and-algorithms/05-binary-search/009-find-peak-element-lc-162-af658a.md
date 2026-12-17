---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-find-peak-element-lc-162-af658a7a04",
  "slug": "find-peak-element-lc-162",
  "title": "Find Peak Element — LC 162",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 162,
  "sourceStartLine": 7399,
  "sourceEndLine": 7481,
  "sourceHeading": "Find Peak Element — LC 162"
}
---
### 5.9 Find Peak Element — LC 162

A peak is an element greater than its immediate neighbors under the problem&#x27;s conditions.

```java
public int findPeakElement(int[] nums) {

    int l = 0;
    int r = nums.length - 1;

    while (l < r) {

        int m = l + (r - l) / 2;

        if (nums[m] < nums[m + 1]) {

            l = m + 1;

        } else {

            r = m;
        }
    }

    return l;
}
```

For [1,2,3,1], returns index 2.

If the slope goes upward, a peak exists on the right; otherwise search the left portion including mid.

Time: O(log n). Space: O(1).
Binary Search on Answer
This is an advanced and extremely important DSA technique.

Instead of searching for an existing element in an array, we search over possible answers.

It requires a monotonic feasibility condition.
Example: Finding the smallest feasible answer1

×
2

×
3

×
4

×
5

×
6

✓
7

✓
8

✓
9

✓
10

✓
Infeasible
Feasible
Answer = 6, the first possible value that satisfies the condition.
Minimum feasible answer template

```java
while (low < high) {

    int mid = low + (high - low) / 2;

    if (isPossible(mid)) {

        high = mid;

    } else {

        low = mid + 1;
    }
}

return low;
```
