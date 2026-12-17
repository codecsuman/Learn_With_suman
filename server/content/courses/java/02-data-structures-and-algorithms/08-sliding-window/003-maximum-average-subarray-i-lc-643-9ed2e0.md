---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-maximum-average-subarray-i-lc-643-9ed2e07416",
  "slug": "maximum-average-subarray-i-lc-643",
  "title": "Maximum Average Subarray I — LC 643",
  "order": 3,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 643,
  "sourceStartLine": 9030,
  "sourceEndLine": 9061,
  "sourceHeading": "Maximum Average Subarray I — LC 643"
}
---
### 8.3 Maximum Average Subarray I — LC 643

Find the maximum average of any contiguous subarray of size k.

```java
public double findMaxAverage(int[] nums, int k) {

    long sum = 0;

    for (int i = 0; i < k; i++) {

        sum += nums[i];
    }

    long max = sum;

    for (int i = k; i < nums.length; i++) {

        sum += nums[i];

        sum -= nums[i - k];

        max = Math.max(max, sum);
    }

    return (double) max / k;
}
```

Input: [1,12,-5,-6,50,3], k = 4.

| Window | Sum | Average |
| --- | --- | --- |
| 1, 12, -5, -6 | 2 | 0.5 |
| 12, -5, -6, 50 | 51 | 12.75 |
| -5, -6, 50, 3 | 42 | 10.5 |

Answer: 12.75.

Time: O(n). Space: O(1).
