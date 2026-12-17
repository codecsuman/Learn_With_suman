---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-trapping-rain-water-lc-42-481ec360a8",
  "slug": "trapping-rain-water-lc-42",
  "title": "Trapping Rain Water — LC 42",
  "order": 24,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "topicGroup": "Hard",
  "leetcode": 42,
  "difficulty": "hard",
  "sourceStartLine": 5845,
  "sourceEndLine": 5883,
  "sourceHeading": "Trapping Rain Water — LC 42"
}
---
### 2.24 Trapping Rain Water — LC 42

Water above each position depends on the shortest of its maximum left and right boundaries.

```text
\[
water_i=\min(leftMax_i,rightMax_i)-height_i
\]
```

HeightTrapped water: 6 units
Optimal two-pointer solution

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

Time: O(n). Space: O(1).
