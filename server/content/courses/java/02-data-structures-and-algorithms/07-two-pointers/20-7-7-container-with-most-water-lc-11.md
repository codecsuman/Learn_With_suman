---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-7-7-container-with-most-water-lc-11",
  "slug": "7-7-container-with-most-water-lc-11",
  "title": "7.7 Container With Most Water — LC 11",
  "order": 20,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Two Pointers",
  "difficulty": "intermediate"
}
---
## 7.7 Container With Most Water — LC 11

**Difficulty:** Medium

[Practice on LeetCode](https://leetcode.com/problems/container-with-most-water/)

### Problem statement

Given vertical lines of different heights, find two lines that can contain the maximum amount of water.

```text
Input: [1,8,6,2,5,4,8,3,7]
Output: 49
```

### Formula

\[
Area=\min(height[left],height[right])\times(right-left)
\]

### Approach

1. Start with the maximum possible width.
2. Calculate the current area.
3. Store the maximum area.
4. Move the pointer with the smaller height.

### Java solution

```java
class Solution {

    public int maxArea(int[] height) {

        int left = 0;
        int right = height.length - 1;

        int maxArea = 0;

        while (left < right) {

            int width = right - left;

            int minHeight = Math.min(
                height[left], height[right]
            );

            int area = width * minHeight;

            maxArea = Math.max(maxArea, area);

            // Move the shorter boundary
            if (height[left] < height[right]) {

                left++;

            } else {

                right--;
            }
        }

        return maxArea;
    }
}
```

### Dry run

| Left | Right | Width | Minimum height | Area | Maximum |
|---:|---:|---:|---:|---:|---:|
| 0 | 8 | 8 | 1 | 8 | 8 |
| 1 | 8 | 7 | 7 | 49 | 49 |
| 1 | 7 | 6 | 3 | 18 | 49 |
| 1 | 6 | 5 | 8 | 40 | 49 |
| 1 | 5 | 4 | 4 | 16 | 49 |

### Why move the smaller pointer?

The shorter line limits the water height. Keeping it and reducing the width cannot produce a larger area.

### Complexity

- Time — O(n)
- Space — O(1)
