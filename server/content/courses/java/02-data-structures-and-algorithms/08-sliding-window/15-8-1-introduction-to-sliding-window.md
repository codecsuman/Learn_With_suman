---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-sliding-window-8-1-introduction-to-sliding-window",
  "slug": "8-1-introduction-to-sliding-window",
  "title": "8.1 Introduction to Sliding Window",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Sliding Window",
  "difficulty": "beginner"
}
---
## 8.1 Introduction to Sliding Window

Sliding Window is an algorithmic technique used to process a continuous portion of an array or string efficiently.

Instead of calculating the same information repeatedly, we maintain a window and update it whenever an element enters or leaves.

### Example

```java
int[] nums = {2, 1, 5, 1, 3, 2};
int k = 3;
```

Find the maximum sum of three consecutive elements.

| Window | Sum |
|---|---:|
| [2, 1, 5] | 8 |
| [1, 5, 1] | 7 |
| [5, 1, 3] | 9 |
| [1, 3, 2] | 6 |

**Output:** `9`

### Why use Sliding Window?

| Approach | Time complexity |
|---|---|
| Brute force | O(n × k) |
| Sliding window with constant-time updates | O(n) |

### When to identify Sliding Window

Look for these keywords:

- Maximum consecutive elements
- Minimum-length subarray
- Longest substring
- Contiguous elements
- Fixed-length subarray
- At most K distinct elements
- Smallest substring satisfying a condition

There are two major types.

1. Fixed-size sliding window
2. Variable-size sliding window
