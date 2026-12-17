---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-binary-search-5-6-sqrt-x-lc-69",
  "slug": "5-6-sqrt-x-lc-69",
  "title": "5.6 Sqrt(x) — LC 69",
  "order": 22,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Binary Search",
  "difficulty": "beginner"
}
---
## 5.6 Sqrt(x) — LC 69

**Difficulty:** Easy

[Practice on LeetCode](https://leetcode.com/problems/sqrtx/)

### Problem statement

Calculate the integer square root of a non-negative integer, rounded down.

```text
Input: x = 8
Output: 2

Input: x = 16
Output: 4
```

### Approach

Find the largest integer satisfying the condition

\[
mid^2 \leq x
\]

### Java solution

```java
class Solution {
    public int mySqrt(int x) {

        if (x < 2) {
            return x;
        }

        int left = 1;
        int right = x;
        int answer = 0;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            // Use long to prevent integer overflow
            long square = (long) mid * mid;

            if (square <= x) {

                answer = mid;

                // Try finding a larger valid answer
                left = mid + 1;

            } else {
                right = mid - 1;
            }
        }

        return answer;
    }
}
```

### Dry run

For `x = 8`,

| Mid | Square | Action | Answer |
|---:|---:|---|---:|
| 4 | 16 | Move left | 0 |
| 2 | 4 | Move right | 2 |
| 3 | 9 | Move left | 2 |

**Output:** `2`

### Complexity

- Time — O(log x)
- Space — O(1)
