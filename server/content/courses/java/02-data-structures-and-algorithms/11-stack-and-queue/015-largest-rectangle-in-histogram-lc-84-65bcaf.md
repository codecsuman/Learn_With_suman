---
{
  "schemaVersion": 1,
  "id": "java-data-structures-and-algorithms-stack-and-queue-largest-rectangle-in-histogram-lc-84-65bcaf4de7",
  "slug": "largest-rectangle-in-histogram-lc-84",
  "title": "Largest Rectangle in Histogram — LC 84",
  "order": 15,
  "contentStatus": "published",
  "published": true,
  "tags": [
    "Java",
    "DSA"
  ],
  "role": "lesson",
  "sourceId": "java-material-7cb2f75a8fe7",
  "leetcode": 84,
  "sourceStartLine": 12054,
  "sourceEndLine": 12084,
  "sourceHeading": "Largest Rectangle in Histogram — LC 84"
}
---
### 11.17 Largest Rectangle in Histogram — LC 84

For each bar, find the widest interval where every bar is at least as tall.

```java
public int largestRectangleArea(int[] heights) {

    Deque<Integer> stack = new ArrayDeque<>();

    int max = 0;

    for (int i = 0; i <= heights.length; i++) {

        int current = i == heights.length ? 0 : heights[i];

        while (!stack.isEmpty() &&
               heights[stack.peek()] > current) {

            int h = heights[stack.pop()];

            int left = stack.isEmpty() ? -1 : stack.peek();

            int width = i - left - 1;

            max = Math.max(max, h * width);
        }

        if (i < heights.length) stack.push(i);
    }

    return max;
}
```

Maximum rectangle: height 5 × width 2 = 10.
Time: O(n). Space: O(n).
