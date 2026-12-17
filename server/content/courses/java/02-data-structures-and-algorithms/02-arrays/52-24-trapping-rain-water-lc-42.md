---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-arrays-24-trapping-rain-water-lc-42",
  "slug": "24-trapping-rain-water-lc-42",
  "title": "24. Trapping Rain Water — LC 42",
  "order": 52,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "topicGroup": "Hard",
  "difficulty": "hard"
}
---
## 24. Trapping Rain Water — LC 42

[Practice on LeetCode](https://leetcode.com/problems/trapping-rain-water/)

```text
Input: [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
```

### Formula

\[
water[i]=\min(leftMax,rightMax)-height[i]
\]

### Optimal approach — Two pointers

```java
public int trap(int[] height) {

    int left = 0;
    int right = height.length - 1;

    int leftMax = 0;
    int rightMax = 0;

    int water = 0;

    while (left < right) {

        if (height[left] <= height[right]) {

            leftMax = Math.max(leftMax, height[left]);

            water += leftMax - height[left];

            left++;

        } else {

            rightMax = Math.max(rightMax, height[right]);

            water += rightMax - height[right];

            right--;
        }
    }

    return water;
}
```

The smaller boundary determines which side can be processed safely.

**Time:** O(n)

**Space:** O(1)
