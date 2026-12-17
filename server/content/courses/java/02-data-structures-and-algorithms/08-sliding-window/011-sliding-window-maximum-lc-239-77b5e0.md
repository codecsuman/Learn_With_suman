---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-sliding-window-maximum-lc-239-77b5e07faa",
  "slug": "sliding-window-maximum-lc-239",
  "title": "Sliding Window Maximum — LC 239",
  "order": 11,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 239,
  "sourceStartLine": 9362,
  "sourceEndLine": 9426,
  "sourceHeading": "Sliding Window Maximum — LC 239"
}
---
### 8.11 Sliding Window Maximum — LC 239

Hard — Monotonic Deque
Find the maximum value inside every contiguous subarray of size k.
Approaches

| Approach | Time complexity |
| --- | --- |
| Search maximum in every window | O(nk) |
| Indexed balanced tree / suitable heap | O(n log k) achievable |
| Monotonic deque | O(n) |

Optimal approach
Maintain a deque of indices whose values are in decreasing order.

```java
public int[] maxSlidingWindow(int[] nums, int k) {

    int n = nums.length;

    int[] ans = new int[n - k + 1];

    Deque<Integer> deque = new ArrayDeque<>();

    for (int i = 0; i < n; i++) {

        // Remove indices outside the current window
        while (!deque.isEmpty() &&
               deque.peekFirst() <= i - k) {

            deque.pollFirst();
        }

        // Remove smaller or equal values from the back
        while (!deque.isEmpty() &&
               nums[deque.peekLast()] <= nums[i]) {

            deque.pollLast();
        }

        // Insert current index
        deque.offerLast(i);

        // Record maximum when window is complete
        if (i >= k - 1) {

            ans[i - k + 1] = nums[deque.peekFirst()];
        }
    }

    return ans;
}
```

Interactive deque dry run
Monotonic deque — window size 3
01
13
2-1
3-3
45
53
66
77
Deque — indices stored, values shownFront3
i=1
-1
i=2
Output so far[3]
ResetPreviousNext
Time: O(n), because every index is inserted and removed at most once.

Space: O(k).
