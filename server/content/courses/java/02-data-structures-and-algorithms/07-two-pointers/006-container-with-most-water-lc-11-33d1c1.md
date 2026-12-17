---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-two-pointers-container-with-most-water-lc-11-33d1c10a28",
  "slug": "container-with-most-water-lc-11",
  "title": "Container With Most Water — LC 11",
  "order": 6,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 11,
  "sourceStartLine": 8712,
  "sourceEndLine": 8755,
  "sourceHeading": "Container With Most Water — LC 11"
}
---
### 7.7 Container With Most Water — LC 11

Important two-pointer problem

### The area formed by two vertical lines is:


```text
\[
area=\min(height[left],height[right])\times(right-left)
\]
```

Left index1 (height 8)
Right index8 (height 7)
Area = shorter height × width7 × 7
49
Java solution

```java
public int maxArea(int[] height) {

    int left = 0;
    int right = height.length - 1;

    int max = 0;

    while (left < right) {

        int width = right - left;

        int h = Math.min(height[left], height[right]);

        max = Math.max(max, width * h);

        // Move the shorter boundary
        if (height[left] < height[right]) {

            left++;

        } else {

            right--;
        }
    }

    return max;
}
```

Why move the shorter boundary?

Moving the taller boundary inward reduces width without increasing the limiting height if the shorter boundary remains unchanged. Moving the shorter boundary offers a chance to increase the limiting height.

Time: O(n). Space: O(1).
