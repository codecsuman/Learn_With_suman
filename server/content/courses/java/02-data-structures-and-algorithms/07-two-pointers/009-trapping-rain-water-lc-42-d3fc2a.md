---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-trapping-rain-water-lc-42-d3fc2ad199",
  "slug": "trapping-rain-water-lc-42",
  "title": "Trapping Rain Water — LC 42",
  "order": 9,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 42,
  "sourceStartLine": 8899,
  "sourceEndLine": 8934,
  "sourceHeading": "Trapping Rain Water — LC 42"
}
---
### 7.10 Trapping Rain Water — LC 42

Unlike Container With Most Water, this problem calculates water trapped across the entire elevation map.

```java
public int trap(int[] height) {

    int l = 0;
    int r = height.length - 1;

    int leftMax = 0;
    int rightMax = 0;

    int water = 0;

    while (l < r) {

        if (height[l] <= height[r]) {

            leftMax = Math.max(leftMax, height[l]);

            water += leftMax - height[l];

            l++;

        } else {

            rightMax = Math.max(rightMax, height[r]);

            water += rightMax - height[r];

            r--;
        }
    }

    return water;
}
```

Total trapped water = 6 units.
Time: O(n). Space: O(1).
