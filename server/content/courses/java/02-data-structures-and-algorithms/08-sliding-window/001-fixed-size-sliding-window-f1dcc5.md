---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-fixed-size-sliding-window-f1dcc54136",
  "slug": "fixed-size-sliding-window",
  "title": "Fixed-size sliding window",
  "order": 1,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "sourceStartLine": 8955,
  "sourceEndLine": 9003,
  "sourceHeading": "Fixed-Size Sliding Window"
}
---
### 8.1 Fixed-Size Sliding Window

A window of constant size k moves from left to right.

Instead of recalculating the sum of every window, remove the outgoing element and add the incoming element.
Example: Maximum sum of a subarray of size k

```java
static long maxWindowSum(int[] nums, int k) {

    if (k <= 0 || k > nums.length) {

        throw new IllegalArgumentException("Invalid k");
    }

    long sum = 0;

    // First window
    for (int i = 0; i < k; i++) {

        sum += nums[i];
    }

    long max = sum;

    // Slide window
    for (int i = k; i < nums.length; i++) {

        sum += nums[i];

        sum -= nums[i - k];

        max = Math.max(max, sum);
    }

    return max;
}
```

Interactive visualization
Window size (k)3
02
11
25
31
43
52
Current window sum8
Maximum so far8
Calculate the first window sum.ResetPreviousSlide window
Complexity
Brute force: O(n × k).

Sliding window: O(n) time and O(1) space.
